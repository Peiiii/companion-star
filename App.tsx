
import React, { useState, useEffect } from 'react';
import SymbiontSelector from './components/SymbiontSelector';
import CompanionSpace from './components/CompanionSpace';
import { SYMBIONTS } from './constants';
import { Symbiont, ChatMessage } from './types';
import { getSymbiontResponse } from './services/geminiService';

const App: React.FC = () => {
  const [activeSymbiontId, setActiveSymbiontId] = useState<string>(SYMBIONTS[0].id);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);

  const activeSymbiont = SYMBIONTS.find(s => s.id === activeSymbiontId) || SYMBIONTS[0];

  useEffect(() => {
    // Set initial welcome message from the active symbiont
    const welcomeMessage: ChatMessage = {
      id: `welcome-${activeSymbiont.id}`,
      role: 'bot',
      content: activeSymbiont.catchphrase,
      symbiontId: activeSymbiont.id,
    };
    setMessages([welcomeMessage]);
    setShowMobileMenu(false);
  }, [activeSymbiont]);

  const handleSendMessage = async (messageContent: string) => {
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: messageContent,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const responseContent = await getSymbiontResponse(messageContent, activeSymbiont);
      const botMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'bot',
        content: responseContent,
        symbiontId: activeSymbiont.id,
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Failed to get response:", error);
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'bot',
        content: "I'm having trouble connecting right now. Please try again in a moment.",
        symbiontId: activeSymbiont.id,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const MobileHeader: React.FC<{onMenuClick: () => void; symbiont: Symbiont}> = ({onMenuClick, symbiont}) => (
     <div className="md:hidden flex items-center justify-between p-2 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2">
            <SparklesIcon className="w-6 h-6 text-sky-400" />
            <h1 className="text-lg font-bold text-slate-100">伴星</h1>
        </div>
        <div className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-xs ${symbiont.avatarColor}`}>
              {symbiont.name.charAt(0)}
            </div>
            <p className="font-semibold text-sm">{symbiont.name}</p>
        </div>
        <button onClick={onMenuClick} className="p-2 rounded-md hover:bg-slate-800">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
        </button>
    </div>
  )

  const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}>
      <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.75.75V9h3.75a.75.75 0 010 1.5H9.75V15a.75.75 0 01-1.5 0v-4.25H4.5a.75.75 0 010-1.5H8.25V5.25A.75.75 0 019 4.5zM12.97 3.97a.75.75 0 011.06 0l2.25 2.25a.75.75 0 010 1.06l-2.25 2.25a.75.75 0 01-1.06-1.06l1.72-1.72-1.72-1.72a.75.75 0 010-1.06zM15 12.75a.75.75 0 01.75-.75h3.75a.75.75 0 010 1.5H15.75a.75.75 0 01-.75-.75zM12.97 15.97a.75.75 0 011.06 0l2.25 2.25a.75.75 0 010 1.06l-2.25 2.25a.75.75 0 01-1.06-1.06l1.72-1.72-1.72-1.72a.75.75 0 010-1.06z" clipRule="evenodd" />
    </svg>
  );

  return (
    <div className="h-screen w-screen bg-slate-900 flex flex-col md:flex-row overflow-hidden">
      <MobileHeader onMenuClick={() => setShowMobileMenu(!showMobileMenu)} symbiont={activeSymbiont} />
      <div className={`
        md:flex
        ${showMobileMenu ? 'absolute top-0 left-0 w-full h-full z-10' : 'hidden'} 
        md:relative md:w-80 md:h-auto md:z-auto
      `}>
          <SymbiontSelector
            activeSymbiontId={activeSymbiontId}
            onSelect={setActiveSymbiontId}
          />
      </div>
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
          <CompanionSpace
            activeSymbiont={activeSymbiont}
            messages={messages.filter(m => m.symbiontId === activeSymbiont.id || m.role === 'user')}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
          />
      </div>
    </div>
  );
};

export default App;
