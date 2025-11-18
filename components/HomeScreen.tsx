import React, { useState, useEffect } from 'react';
import { Language, Page } from '../types';
import FeatureCard from './FeatureCard';
import { FEATURES } from '../constants';

interface HomeProps {
  language: Language;
  navigate: (page: Page) => void;
}

const HomeScreen: React.FC<HomeProps> = ({ language, navigate }) => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('welcomePopupSeen');
    if (!hasSeenPopup) {
      setShowPopup(true);
      sessionStorage.setItem('welcomePopupSeen', 'true');

      const timer = setTimeout(() => {
        setShowPopup(false);
      }, 3500); // Popup disappears after 3.5 seconds

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="p-4 bg-gradient-to-b from-orange-50 to-gray-50 relative min-h-[calc(100vh-8rem)]">
      {/* Welcome Popup */}
      <div
        onClick={handleClosePopup}
        className={`fixed top-0 left-1/2 -translate-x-1/2 w-11/12 max-w-sm z-50 p-4 mt-4 bg-orange-500 text-white rounded-xl shadow-2xl transition-transform duration-500 ease-in-out cursor-pointer ${showPopup ? 'translate-y-0' : '-translate-y-[150%]'}`}
      >
        <div className="text-center font-mr">
          <p className="font-semibold text-lg">स्वागत आहे! आपल्या सेवेसाठी आम्ही सदैव तत्पर आहोत 🇮🇳</p>
          <p className="text-sm mt-2 opacity-90">२४ तासांत जनतेची समस्या सोडवण्याचा आमचा संकल्प 💪</p>
        </div>
      </div>

       <div 
        className="absolute inset-0 bg-center bg-no-repeat opacity-5 pointer-events-none"
        style={{
          backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Bow_and_Arrow_Shivsena.svg/1200px-Bow_and_Arrow_Shivsena.svg.png')",
          backgroundSize: '80%',
          top: '5rem'
        }}
      />
      <div className="relative grid grid-cols-2 gap-4">
        {FEATURES.map(feature => (
          <FeatureCard key={feature.id} feature={feature} language={language} navigate={navigate} />
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
