
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, Symbiont } from '../types';
import { UserIcon, SendIcon } from './icons';

interface ChatWindowProps {
  messages: ChatMessage[];
  activeSymbiont: Symbiont;
  isLoading: boolean;
  onSendMessage: (message: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, activeSymbiont, isLoading, onSendMessage }) => {
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isLoading) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  const SymbiontAvatar: React.FC<{ symbiont: Symbiont }> = ({ symbiont }) => (
    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold ${symbiont.avatarColor}`}>
      {symbiont.name.charAt(0)}
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-slate-800/50 rounded-lg overflow-hidden">
      <div className="flex-1 p-4 sm:p-6 space-y-6 overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {message.role === 'bot' && <SymbiontAvatar symbiont={activeSymbiont} />}
            <div
              className={`max-w-md p-3 rounded-2xl shadow ${
                message.role === 'user' ? 'bg-sky-600 text-white rounded-br-none' : 'bg-slate-700 text-slate-200 rounded-bl-none'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
            </div>
            {message.role === 'user' && <UserIcon className="w-8 h-8 p-1.5 bg-slate-600 text-slate-300 rounded-full flex-shrink-0" />}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-3 justify-start">
            <SymbiontAvatar symbiont={activeSymbiont} />
            <div className="max-w-md p-3 rounded-2xl shadow bg-slate-700 text-slate-200 rounded-bl-none">
              <div className="flex items-center justify-center space-x-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-700/50">
        <form onSubmit={handleSubmit} className="flex items-center gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`与 ${activeSymbiont.name} 对话...`}
            className="w-full bg-slate-700 border border-slate-600 rounded-full py-2 px-4 text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="flex-shrink-0 w-10 h-10 bg-sky-600 rounded-full flex items-center justify-center text-white hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500"
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
