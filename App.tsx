import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoPlayer from './components/VideoPlayer';
import AiChat from './components/AiChat';
import { useAuth } from './hooks/useAuth';
import { fetchPlaylist } from './services/youtubeService';
import type { Video } from './types';

export default function App(): React.ReactElement {
  const { user, loading: authLoading } = useAuth();
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [isLoadingPlaylist, setIsLoadingPlaylist] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLoadPlaylist = useCallback(async (playlistId: string, apiKey: string) => {
    if (!playlistId || !apiKey) return;

    setIsLoadingPlaylist(true);
    setError(null);
    setVideos([]); // Clear previous playlist
    setSelectedVideo(null);

    // Basic regex for YouTube playlist ID extraction from URL
    const playlistIdMatch = playlistId.match(/[&?]list=([^&]+)/);
    const extractedPlaylistId = playlistIdMatch ? playlistIdMatch[1] : playlistId;


    try {
      const playlistVideos = await fetchPlaylist(extractedPlaylistId, apiKey);
      setVideos(playlistVideos);
      if (playlistVideos.length > 0) {
        setSelectedVideo(playlistVideos[0]);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to load playlist: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoadingPlaylist(false);
    }
  }, []);

  const handleSelectVideo = useCallback((video: Video) => {
    setSelectedVideo(video);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-white text-black font-sans">
      <Header user={user} authLoading={authLoading} />
      <div className="flex flex-1 min-h-0">
        <Sidebar
          videos={videos}
          selectedVideo={selectedVideo}
          onLoadPlaylist={handleLoadPlaylist}
          onSelectVideo={handleSelectVideo}
          loading={isLoadingPlaylist}
          error={error}
        />
        <main className="flex-1 flex flex-col min-w-0">
          <VideoPlayer video={selectedVideo} />
          <AiChat video={selectedVideo} user={user} />
        </main>
      </div>
    </div>
  );
}
