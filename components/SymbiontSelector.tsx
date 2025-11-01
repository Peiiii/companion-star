
import React from 'react';
import { Symbiont } from '../types';
import { SYMBIONTS } from '../constants';
import { SparklesIcon } from './icons';

interface SymbiontSelectorProps {
  activeSymbiontId: string;
  onSelect: (symbiontId: string) => void;
}

const SymbiontSelector: React.FC<SymbiontSelectorProps> = ({ activeSymbiontId, onSelect }) => {
  return (
    <aside className="h-full w-full md:w-80 bg-slate-950/70 backdrop-blur-sm p-4 flex flex-col border-r border-slate-800">
      <div className="flex items-center gap-3 mb-6">
        <SparklesIcon className="w-8 h-8 text-sky-400" />
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">伴星</h1>
        <span className="text-xs font-semibold text-sky-400 bg-sky-900/50 px-2 py-0.5 rounded-full">World View</span>
      </div>
      <nav className="flex-1 space-y-2 overflow-y-auto pr-2 -mr-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 pb-2">Symbiont Entourage</p>
        {SYMBIONTS.map((symbiont) => (
          <button
            key={symbiont.id}
            onClick={() => onSelect(symbiont.id)}
            className={`w-full flex items-center gap-4 p-3 rounded-lg text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-sky-500 ${
              activeSymbiontId === symbiont.id
                ? 'bg-sky-500/10 text-white shadow-sm'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-lg ${symbiont.avatarColor}`}>
              {symbiont.name.charAt(0)}
            </div>
            <div>
              <p className="font-semibold">{symbiont.name}</p>
              <p className="text-xs text-slate-500">{symbiont.personality}</p>
            </div>
             {activeSymbiontId === symbiont.id && (
              <div className="w-2 h-2 ml-auto rounded-full bg-sky-400 animate-pulse"></div>
            )}
          </button>
        ))}
      </nav>
      <div className="mt-4 text-xs text-slate-600 p-2">
        <p>"静土生慧，伴星启明"</p>
        <p>"Quiet soil gives birth to wisdom, companion star brings enlightenment."</p>
      </div>
    </aside>
  );
};

export default SymbiontSelector;
