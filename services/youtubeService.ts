import type { Video } from '../types';

const YOUTUBE_API_BASE_URL = 'https://www.googleapis.com/youtube/v3/playlistItems';

interface YouTubeApiResponse {
  items: {
    snippet: {
      title: string;
      resourceId: {
        videoId: string;
      };
    };
  }[];
  error?: {
    message: string;
  };
}

/**
 * Fetches playlist data from the YouTube Data API v3.
 * @param playlistId The ID of the playlist to fetch.
 * @param apiKey The YouTube Data API v3 key.
 * @returns A promise that resolves to an array of videos.
 */
export const fetchPlaylist = async (playlistId: string, apiKey: string): Promise<Video[]> => {
  if (!apiKey) {
    throw new Error('YouTube API key is required.');
  }

  const url = `${YOUTUBE_API_BASE_URL}?part=snippet&maxResults=50&playlistId=${playlistId}&key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data: YouTubeApiResponse = await response.json();

    if (!response.ok) {
      const errorMessage = data.error?.message || `An API error occurred (Status: ${response.status})`;
      throw new Error(errorMessage);
    }

    if (!data.items) {
        throw new Error('Playlist not found or it is empty.');
    }

    return data.items.map(item => ({
      id: item.snippet.resourceId.videoId,
      title: item.snippet.title,
    }));
  } catch (err) {
    console.error('Failed to fetch from YouTube API:', err);
    // Re-throw the error so it can be caught by the UI component
    throw err;
  }
};
