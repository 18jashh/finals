import React from 'react';
import { Language, Page } from '../types';

interface GenericInfoScreenProps {
  title: string;
  message: { en: string; mr: string };
  language: Language;
  navigate: (page: Page) => void;
}

const GenericInfoScreen: React.FC<GenericInfoScreenProps> = ({ title, message, language, navigate }) => {
  return (
    <div className="p-8 text-center flex flex-col items-center justify-center h-[calc(100vh-8rem)]">
        <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-600">{message[language]}</p>
    </div>
  );
};

export default GenericInfoScreen;