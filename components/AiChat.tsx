
import React, { useState, useRef, useEffect } from 'react';
import { useAnnotations } from '../hooks/useAnnotations';
import { askGeminiAboutVideo } from '../services/geminiService';
import type { Video, User } from '../types';
import Spinner from './Spinner';

interface AiChatProps {
  video: Video | null;
  user: User | null;
}

const AiChat: React.FC<AiChatProps> = ({ video, user }) => {
  const [prompt, setPrompt] = useState('');
  const [isAsking, setIsAsking] = useState(false);
  const { messages, loading, error, addMessage } = useAnnotations(user, video?.id ?? null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAskGemini = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || !video || isAsking) return;

    setIsAsking(true);
    const userPrompt = prompt;
    setPrompt('');
    
    await addMessage('user', userPrompt);
    
    const geminiResponse = await askGeminiAboutVideo(userPrompt, video.title);
    
    await addMessage('model', geminiResponse);
    
    setIsAsking(false);
  };
  
  const isChatDisabled = !video || !user;

  return (
    <section className="flex-1 flex flex-col min-h-0 p-5">
      <h3 className="text-lg font-semibold mb-2">Annotations & AI Chat</h3>
      <div className="flex-1 overflow-y-auto border-2 border-black p-4 mb-5 bg-gray-50 min-h-[100px]">
        {loading && <p className="text-gray-500 italic">Loading annotations...</p>}
        {!loading && error && <p className="text-red-500 italic">{error}</p>}
        {!loading && !error && messages.length === 0 && (
          <p className="text-gray-500 italic">
            {isChatDisabled ? 'Select a video to see your notes.' : 'No annotations for this video yet. Ask a question to start!'}
          </p>
        )}
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3 rounded-lg max-w-[80%] ${
                msg.role === 'user' ? 'bg-black text-white' : 'bg-gray-200 text-black'
              }`}>
                <strong className="block mb-1 font-semibold text-sm">{msg.role === 'user' ? 'You' : 'Gemini'}</strong>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleAskGemini} className="flex gap-2.5 relative items-center">
        <input
          type="text"
          id="gemini-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={isChatDisabled ? "Select a video to chat" : "Ask Gemini about this video..."}
          disabled={isChatDisabled || isAsking}
          className="flex-1 p-3 border-2 border-black text-base w-full disabled:bg-gray-200"
        />
        {isAsking && (
            <div className="absolute right-[110px] md:right-[130px]">
                 <Spinner />
            </div>
        )}
        <button
          id="gemini-btn"
          type="submit"
          disabled={isChatDisabled || isAsking || !prompt.trim()}
          className="h-full px-8 font-semibold border-2 border-black bg-black text-white cursor-pointer transition-colors duration-200 hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Ask
        </button>
      </form>
    </section>
  );
};

export default AiChat;
