import React from 'react';
import { Language, Page } from '../types';
import { LANG_RESOURCES, FEATURES, UserCircleIcon } from '../constants';

interface HeaderProps {
  currentPage: Page;
  language: Language;
  toggleLanguage: () => void;
  navigate: (page: Page) => void;
  onProfileClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, language, toggleLanguage, navigate, onProfileClick }) => {
  let title: string;
  if (currentPage === 'home') {
    title = LANG_RESOURCES.home[language];
  } else if (currentPage === 'profile') {
    title = language === 'en' ? 'My Profile' : 'माझे प्रोफाइल';
  } else {
    const pageDetails = FEATURES.find(f => f.id === currentPage);
    title = pageDetails ? pageDetails.title[language] : '';
  }

  const BackButton = () => (
    <button onClick={() => navigate('home')} className="p-2 rounded-full hover:bg-white/20 transition-colors">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    </button>
  );

  const LanguageToggleButton = () => (
    <button 
      onClick={toggleLanguage} 
      className="px-3 py-1 text-xs font-bold rounded-full border border-white/70 hover:bg-white/20 transition-colors whitespace-nowrap"
    >
      {language === 'en' ? 'मराठी' : 'English'} 
    </button>
  );

  return (
    <header className="fixed top-0 left-0 right-0 max-w-md mx-auto bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-md z-20 h-16 p-2 flex items-center justify-between">
      {/* Left side: Back button & Language Toggle */}
      <div className="flex-1 flex justify-start items-center space-x-1">
        {currentPage !== 'home' && <BackButton />}
        <LanguageToggleButton />
      </div>
      
      {/* Center: Title */}
      <h1 className="flex-grow-0 text-xl font-bold text-center truncate px-2">{title}</h1>
      
      {/* Right side: Profile Icon */}
      <div className="flex-1 flex items-center justify-end">
        <button onClick={onProfileClick} className="p-2 rounded-full hover:bg-white/20 transition-colors">
            <UserCircleIcon className="h-7 w-7" />
        </button>
      </div>
    </header>
  );
};

export default Header;