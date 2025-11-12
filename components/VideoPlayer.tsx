import React from 'react';
import type { Video } from '../types';

interface VideoPlayerProps {
  video: Video | null;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ video }) => {
  return (
    <section className="flex-shrink-0 p-5 border-b-2 border-black">
      <div className="w-full bg-black mb-4 aspect-video relative">
        {video ? (
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube.com/embed/${video.id}`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <div className="flex flex-col justify-center items-center w-full h-full text-white text-lg p-4">
            <p>Load a playlist to begin.</p>
          </div>
        )}
      </div>
      <h2 className="text-xl font-semibold">{video?.title || 'No video selected'}</h2>
    </section>
  );
};

export default VideoPlayer;
