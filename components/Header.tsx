import React from 'react';
import SparklesIcon from './icons/SparklesIcon';

interface HeaderProps {
    title: string;
    subtitle: string;
    onLanguageToggle: () => void;
    languageSwitchText: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, onLanguageToggle, languageSwitchText }) => {
  return (
    <header className="w-full max-w-4xl mx-auto px-4 pt-2 pb-4 relative">
        <div className="absolute top-5 right-5">
            <button 
                onClick={onLanguageToggle}
                className="text-sm font-medium text-cyan-400 hover:text-cyan-300 hover:underline transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 rounded-sm p-1"
                aria-label="Toggle language"
            >
                {languageSwitchText}
            </button>
        </div>
      <div className="flex items-center justify-center space-x-3 pt-8">
        <SparklesIcon className="w-8 h-8 text-cyan-400" />
        <h1 className="text-3xl md:text-4xl font-bold text-slate-100 tracking-tight">
          {title}
        </h1>
      </div>
      <p className="text-center text-slate-400 mt-2">
        {subtitle}
      </p>
    </header>
  );
};

export default Header;