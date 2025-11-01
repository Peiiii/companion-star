
import React from 'react';
import { Symbiont, ChatMessage } from '../types';
import ChatWindow from './ChatWindow';

interface CompanionSpaceProps {
  activeSymbiont: Symbiont;
  messages: ChatMessage[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
}

const CompanionSpace: React.FC<CompanionSpaceProps> = ({ activeSymbiont, messages, isLoading, onSendMessage }) => {
  return (
    <main className="flex-1 flex flex-col p-4 md:p-6 h-full">
      <div className="mb-4">
        <div className="flex items-center gap-4">
           <div className={`w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-2xl ${activeSymbiont.avatarColor}`}>
              {activeSymbiont.name.charAt(0)}
            </div>
            <div>
                <h2 className="text-2xl font-bold text-white">{activeSymbiont.name}</h2>
                <p className="text-sm text-slate-400">{activeSymbiont.description}</p>
            </div>
        </div>
        <div className="mt-4 p-3 bg-slate-800/60 rounded-lg border border-slate-700/50">
            <p className="text-sm italic text-sky-300">"{activeSymbiont.catchphrase}"</p>
        </div>
      </div>
      <div className="flex-1 min-h-0">
         <ChatWindow 
            messages={messages} 
            activeSymbiont={activeSymbiont}
            isLoading={isLoading}
            onSendMessage={onSendMessage}
         />
      </div>
    </main>
  );
};

export default CompanionSpace;
