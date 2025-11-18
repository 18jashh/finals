
import React from 'react';
import { Language, Page } from '../types';
import { LANG_RESOURCES } from '../constants';

interface SplashProps {
  language: Language;
  navigate: (page: Page) => void;
}

const SplashScreen: React.FC<SplashProps> = ({ language, navigate }) => {
  const handleEnter = () => {
    const hasSeenShowcase = sessionStorage.getItem('introShowcaseSeen');
    if (hasSeenShowcase) {
      navigate('home');
    } else {
      navigate('intro_showcase');
    }
  };

  return (
    <div className="h-screen w-full flex flex-col justify-between bg-gradient-to-br from-orange-500 to-red-600 text-white p-8">
      <div className="flex-grow flex flex-col items-center justify-center text-center">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Bow_and_Arrow_Shivsena.svg/1200px-Bow_and_Arrow_Shivsena.svg.png" alt="Shivsena Logo" className="w-24 h-24 mb-6 drop-shadow-lg" />
        <h1 className="text-4xl font-extrabold mb-2 tracking-wide">{LANG_RESOURCES.appTitle[language]}</h1>
        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white my-6 shadow-2xl">
            <img src="https://picsum.photos/seed/pravin/200" alt="Pravin Tidme" className="w-full h-full object-cover" />
        </div>
        <p className="text-2xl font-semibold">{LANG_RESOURCES.pravinTidme[language]}</p>
        <p className="text-lg font-light text-orange-200">(शिवसेना - एकनाथ शिंदे गट)</p>
      </div>
      <button
        onClick={handleEnter}
        className="w-full bg-white text-orange-600 font-bold py-4 px-6 rounded-lg text-xl shadow-lg hover:bg-orange-100 transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        {LANG_RESOURCES.enter[language]}
      </button>
    </div>
  );
};

export default SplashScreen;