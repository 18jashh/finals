import React, { useState, useEffect, useRef } from 'react';
import { Language, Page } from '../types';
import { SHOWCASE_SLIDES } from '../constants';

interface IntroShowcaseProps {
  language: Language;
  navigate: (page: Page) => void;
}

const IntroShowcaseScreen: React.FC<IntroShowcaseProps> = ({ language, navigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    if (currentSlide < SHOWCASE_SLIDES.length - 1) {
      timeoutRef.current = setTimeout(
        () => setCurrentSlide(prev => prev + 1),
        4000
      );
    }
    return () => {
      resetTimeout();
    };
  }, [currentSlide]);

  const handleContinue = () => {
    sessionStorage.setItem('introShowcaseSeen', 'true');
    navigate('home');
  };
  
  // Swipe handling
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };
  
  const onTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);
  
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      setCurrentSlide(prev => Math.min(prev + 1, SHOWCASE_SLIDES.length - 1));
    }
    if (isRightSwipe) {
      setCurrentSlide(prev => Math.max(prev - 1, 0));
    }
    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <div 
      className="relative h-screen w-full overflow-hidden bg-black"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {SHOWCASE_SLIDES.map((slide, index) => (
        <div
          key={index}
          className="absolute inset-0 w-full h-full transition-opacity duration-1000"
          style={{ opacity: index === currentSlide ? 1 : 0, zIndex: index === currentSlide ? 10 : 1 }}
        >
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center animate-kenburns"
            style={{ backgroundImage: `url(${slide.background})` }}
          />
        </div>
      ))}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 flex flex-col h-full text-white p-6 justify-between">
        {/* Top part for watermark */}
        <div>
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Bow_and_Arrow_Shivsena.svg/1200px-Bow_and_Arrow_Shivsena.svg.png" alt="Logo" className="w-12 h-12 opacity-50"/>
        </div>

        {/* Bottom part for text and controls */}
        <div className="mb-8">
          <div className="h-32"> {/* Fixed height for text to prevent layout shift */}
            {SHOWCASE_SLIDES.map((slide, index) => (
              <div key={index} className={`absolute bottom-32 left-6 right-6 transition-all duration-700 ${index === currentSlide ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <h1 className="text-3xl font-extrabold mb-2 leading-tight drop-shadow-lg">{slide.headline[language]}</h1>
                {index < SHOWCASE_SLIDES.length - 1 && (
                  <p className="text-lg text-gray-200 drop-shadow-md">{slide.tagline[language]}</p>
                )}
              </div>
            ))}
          </div>
          
          {currentSlide === SHOWCASE_SLIDES.length - 1 ? (
             <button
              onClick={handleContinue}
              className="w-full bg-orange-600 text-white font-bold py-4 px-6 rounded-lg text-xl shadow-lg hover:bg-orange-700 transition-all duration-300 ease-in-out transform hover:scale-105 animate-fade-in"
            >
              {language === 'mr' ? 'पुढे जा' : 'Continue'}
            </button>
          ) : (
            <div className="flex justify-center items-center space-x-2">
              {SHOWCASE_SLIDES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${index === currentSlide ? 'w-6 bg-orange-500' : 'w-2 bg-white/50'}`}
                ></button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IntroShowcaseScreen;