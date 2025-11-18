import React, { useState, useEffect } from 'react';
import { Page, Language } from '../types';

interface WelcomeScreenProps {
  navigate: (page: Page) => void;
  language: Language;
}

const content = {
  title: { en: "Public Service Portal", mr: "जनसेवा पोर्टल" },
  subtitle: { en: "Dedicated to the public service of Pravin Tidme", mr: "प्रवीण तिडमे यांच्या जनसेवेसाठी समर्पित" },
  button: { en: "Enter the App", mr: "अॅपमध्ये प्रवेश करा" },
  slogans: {
    en: [
      "For the people, with the people — a new direction for development!",
      "Forward with trust, towards development!",
      "At your service, at every stage of development!",
      "Working for the public — ready 24 hours!"
    ],
    mr: [
      "लोकांसाठी, लोकांसोबत — विकासाची नवी दिशा!",
      "विश्वासाने पुढे, विकासाच्या दिशेने!",
      "आपल्या सेवेत, विकासाच्या प्रत्येक टप्प्यावर!",
      "जनतेसाठी कार्य — २४ तास तत्पर!"
    ]
  }
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigate, language }) => {
  const [sloganIndex, setSloganIndex] = useState(0);

  const currentSlogans = content.slogans[language];

  useEffect(() => {
    const interval = setInterval(() => {
      setSloganIndex(prev => (prev + 1) % currentSlogans.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [currentSlogans.length]);

  const handleEnter = () => {
    navigate('signin');
  };

  return (
    <div className="relative h-screen w-full flex flex-col justify-between bg-black text-white text-center overflow-hidden font-mr">
      {/* Background Image */}
      <img 
        src="https://picsum.photos/seed/pravin-standing/600/1000" 
        alt="Pravin Tidme" 
        className="absolute inset-0 w-full h-full object-cover object-top animate-soft-glow"
      />
      {/* Orange Overlay */}
      <div className="absolute inset-0 bg-orange-600/30"></div>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>

      <div className="relative z-10 flex flex-col flex-grow p-6">
        {/* Top Title */}
        <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-3xl font-bold text-white drop-shadow-md">{content.title[language]}</h1>
          <p className="text-sm text-orange-200 drop-shadow-sm">{content.subtitle[language]}</p>
        </div>

        {/* Center Slogan */}
        <div className="flex-grow flex items-center justify-center">
          <div className="relative h-24 w-full flex items-center justify-center">
            {currentSlogans.map((slogan, index) => (
                <h2 
                  key={index}
                  className={`absolute text-4xl font-extrabold leading-tight drop-shadow-lg transition-opacity duration-1000 ${index === sloganIndex ? 'opacity-100' : 'opacity-0'}`}
                >
                  {slogan}
                </h2>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="relative z-10 p-6 pb-12 animate-slide-in-up" style={{ animationDelay: '0.5s' }}>
        <button
          onClick={handleEnter}
          className="w-full bg-gradient-to-b from-orange-500 to-orange-600 text-white font-bold py-4 px-6 rounded-xl text-xl shadow-lg hover:from-orange-400 hover:to-orange-500 transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          {content.button[language]}
        </button>
        <p className="text-xs text-gray-400 mt-3">Powered by Pravin Tidme Foundation</p>
      </div>
    </div>
  );
};

export default WelcomeScreen;