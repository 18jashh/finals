import React from 'react';
import { Language, Page } from '../types';
import { BOTTOM_NAV_ITEMS } from '../constants';

interface BottomNavBarProps {
  currentPage: Page;
  language: Language;
  navigate: (page: Page) => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentPage, language, navigate }) => {
  const activeColor = '#FF6A00';

  return (
    <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white shadow-[0_-2px_5px_rgba(0,0,0,0.1)] z-10">
      <div className="flex justify-around items-center h-16">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const isActive = currentPage === item.id;
          const { Icon } = { Icon: item.icon };
          const style = isActive ? { color: activeColor } : {};

          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className="flex flex-col items-center justify-center w-full h-full transition-colors duration-300 pt-1"
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon 
                className={`w-6 h-6 mb-1 transition-colors ${!isActive ? 'text-gray-500' : ''}`} 
                style={style}
              />
              <span 
                className={`text-xs text-center font-semibold transition-colors leading-tight ${!isActive ? 'text-gray-600' : ''}`}
                style={style}
              >
                {item.label[language]}
              </span>
            </button>
          );
        })}
      </div>
    </footer>
  );
};

export default BottomNavBar;