import React, { useState } from 'react';
import type { Video } from '../types';
import Spinner from './Spinner';

interface SidebarProps {
  videos: Video[];
  selectedVideo: Video | null;
  onLoadPlaylist: (playlistId: string, apiKey: string) => void;
  onSelectVideo: (video: Video) => void;
  loading: boolean;
  error: string | null;
}

const Sidebar: React.FC<SidebarProps> = ({ videos, selectedVideo, onLoadPlaylist, onSelectVideo, loading, error }) => {
  const [playlistInput, setPlaylistInput] = useState('https://www.youtube.com/playlist?list=PL_2_cK4Mv3-Vex30d_s_a_p-4_md7qgO');
  const [apiKeyInput, setApiKeyInput] = useState('');

  const handleLoadClick = () => {
    onLoadPlaylist(playlistInput, apiKeyInput);
  };

  return (
    <aside className="w-full md:w-80 lg:w-96 border-r-2 border-black p-5 box-border flex flex-col bg-gray-50 flex-shrink-0">
       <div className="flex flex-col gap-2.5 mb-5">
         <div>
            <label htmlFor="api-key-input" className="text-sm font-semibold mb-1 block">YouTube API Key</label>
            <input
              id="api-key-input"
              type="password"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="Paste your API Key here"
              className="p-2.5 border-2 border-black text-sm w-full"
            />
         </div>
          <div>
              <label htmlFor="playlist-input" className="text-sm font-semibold mb-1 block">YouTube Playlist URL or ID</label>
              <input
                id="playlist-input"
                type="text"
                value={playlistInput}
                onChange={(e) => setPlaylistInput(e.target.value)}
                placeholder="Enter Playlist URL or ID"
                className="p-2.5 border-2 border-black text-sm w-full"
              />
          </div>
        <button
          onClick={handleLoadClick}
          disabled={loading || !apiKeyInput.trim() || !playlistInput.trim()}
          className="w-full py-2.5 mt-2 font-semibold border-2 border-black bg-black text-white cursor-pointer transition-colors duration-200 hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed flex justify-center items-center"
        >
          {loading ? <Spinner /> : 'Load Playlist'}
        </button>
      </div>
       {error && <p className="text-red-500 text-sm mb-4 bg-red-100 p-2 border border-red-500 rounded">{error}</p>}
      <div className="flex-1 overflow-y-auto">
        {videos.map(video => (
          <div
            key={video.id}
            onClick={() => onSelectVideo(video)}
            className={`p-3 border-b-2 border-black cursor-pointer transition-all duration-200 ${
              selectedVideo?.id === video.id
                ? 'bg-white border-2 border-black font-semibold'
                : 'font-light hover:bg-gray-200'
            }`}
          >
            {video.title}
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
