

import React, { useState, useEffect, useRef } from 'react';
import { Language, Page } from '../types';

interface AboutPravinTidmeProps {
  language: Language;
  navigate: (page: Page) => void;
}

const VideoModal: React.FC<{ onClose: () => void, language: Language }> = ({ onClose, language }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-black rounded-lg shadow-xl w-full max-w-lg aspect-video flex flex-col items-center justify-center text-white relative animate-slide-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-2 right-2 p-1 bg-white/20 rounded-full text-white hover:bg-white/40 z-10"
          aria-label={language === 'en' ? 'Close video' : 'व्हिडिओ बंद करा'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        
        <div className="flex flex-col items-center justify-center cursor-pointer group">
            <div className="relative flex items-center justify-center w-24 h-24">
              <div className="absolute inset-0 bg-orange-600 rounded-full animate-pulse-glow group-hover:animate-none"></div>
              <svg xmlns="http://www.w3.org/2000/svg" className="relative h-20 w-20 text-white z-10 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8.118v3.764a1 1 0 001.555.832l3.197-1.882a1 1 0 000-1.664l-3.197-1.882z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="mt-6 text-gray-300 font-semibold tracking-wide">{language === 'en' ? 'Video Coming Soon' : 'व्हिडिओ लवकरच येत आहे'}</p>
        </div>
      </div>
    </div>
  );
};

interface GalleryModalProps {
  images: { src: string; caption: { en: string; mr: string; } }[];
  startIndex: number;
  onClose: () => void;
  language: Language;
}

const GalleryModal: React.FC<GalleryModalProps> = ({ images, startIndex, onClose, language }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const minSwipeDistance = 50;

  const goToNext = React.useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % images.length);
  }, [images.length]);

  const goToPrev = React.useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
  }, [images.length]);
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goToNext();
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev, onClose]);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };
  
  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) goToNext();
    if (isRightSwipe) goToPrev();
    
    setTouchStart(0);
    setTouchEnd(0);
  };

  const currentImage = images[currentIndex];

  return (
    <div 
      className="fixed inset-0 bg-black/90 z-50 flex flex-col items-center justify-center p-2 animate-fade-in"
      onClick={onClose}
    >
      <div className="w-full max-w-4xl flex justify-between items-center text-white p-2 absolute top-0 left-1/2 -translate-x-1/2 z-10">
        <span className="font-semibold bg-black/30 px-2 py-1 rounded-md">{currentIndex + 1} / {images.length}</span>
        <button 
          onClick={onClose} 
          className="p-2 bg-black/30 rounded-full hover:bg-black/50"
          aria-label={language === 'en' ? 'Close gallery' : 'गॅलरी बंद करा'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <button 
          onClick={goToPrev} 
          className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/30 rounded-full hover:bg-black/50 text-white"
          aria-label={language === 'en' ? 'Previous image' : 'मागील चित्र'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>

        <div 
            className="flex items-center justify-center h-full w-full"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
          <img 
            key={currentIndex}
            src={currentImage.src} 
            alt={currentImage.caption[language]} 
            className="max-w-[95vw] max-h-[75vh] object-contain rounded-lg shadow-2xl animate-fade-scale-in"
            style={{ animationDuration: '0.3s' }}
          />
        </div>

        <button 
          onClick={goToNext} 
          className="absolute right-1 md:right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/30 rounded-full hover:bg-black/50 text-white"
          aria-label={language === 'en' ? 'Next image' : 'पुढील चित्र'}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <p className="text-white text-center text-sm bg-black/50 p-2 rounded-md absolute bottom-4 left-1/2 -translate-x-1/2 max-w-[90%] truncate">{currentImage.caption[language]}</p>
    </div>
  );
};


const AboutPravinTidmeScreen: React.FC<AboutPravinTidmeProps> = ({ language }) => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const animatedSectionsRef = useRef<HTMLElement[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const GALLERY_IMAGES = [
    { src: 'https://picsum.photos/seed/work1/400/250', caption: { en: 'Inaugurating new water pipeline', mr: 'नवीन पाणीपुरवठा पाइपलाइनचे उद्घाटन' } },
    { src: 'https://picsum.photos/seed/work2/400/250', caption: { en: 'Meeting with local residents', mr: 'स्थानिक रहिवाशांसोबत बैठक' } },
    { src: 'https://picsum.photos/seed/work3/400/250', caption: { en: 'Reviewing road repair work', mr: 'रस्ता दुरुस्तीच्या कामाचा आढावा' } },
    { src: 'https://picsum.photos/seed/work4/400/250', caption: { en: 'Tree plantation drive', mr: 'वृक्षारोपण मोहीम' } },
    { src: 'https://picsum.photos/seed/work5/400/250', caption: { en: 'Sanitation campaign awareness', mr: 'स्वच्छता मोहिमेची जनजागृती' } },
  ];
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % GALLERY_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [GALLERY_IMAGES.length]);


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0');
            entry.target.classList.add('animate-fade-scale-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animatedSectionsRef.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      animatedSectionsRef.current.forEach((section) => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  const addToRefs = (el: HTMLElement) => {
    if (el && !animatedSectionsRef.current.includes(el)) {
      animatedSectionsRef.current.push(el);
    }
  };

  const content = {
    biography: {
      title: { en: 'Biography', mr: 'जीवन परिचय' },
      text: { 
        en: 'Shri. Pravin Tidme is a dedicated public servant committed to the development of Nashik. Born and raised in the city, he has a deep understanding of its culture and challenges. With a background in social work, he has always been passionate about community welfare and empowerment.',
        mr: 'श्री. प्रवीण तिडमे नाशिकच्या विकासासाठी कटिबद्ध असलेले एक समर्पित लोकसेवक आहेत. शहरातच जन्मलेल्या आणि वाढलेल्या, त्यांना येथील संस्कृती आणि आव्हानांची खोलवर जाण आहे. समाजकार्याची पार्श्वभूमी असलेल्या, त्यांना नेहमीच सामाजिक कल्याण आणि सक्षमीकरणात आवड राहिली आहे.' 
      }
    },
    journey: {
      title: { en: 'Political Journey', mr: 'राजकीय प्रवास' },
      text: { 
        en: 'His political journey began with a focus on grassroots activism. He has held various positions within the party, consistently working for the betterment of his constituents. As a corporator, his focus has been on improving infrastructure, sanitation, and public services in his ward.',
        mr: 'त्यांचा राजकीय प्रवास तळागाळातील कार्यापासून सुरू झाला. त्यांनी पक्षात विविध पदे भूषवली आहेत, आणि सातत्याने आपल्या मतदारसंघाच्या भल्यासाठी काम केले आहे. नगरसेवक म्हणून, त्यांनी आपल्या प्रभागातील पायाभूत सुविधा, स्वच्छता आणि सार्वजनिक सेवा सुधारण्यावर लक्ष केंद्रित केले आहे.'
      }
    },
    vision: {
      title: { en: 'Vision for Nashik', mr: 'नाशिकसाठी दूरदृष्टी' },
      goals: [
        { icon: '🛣️', text: { en: 'World-class road infrastructure.', mr: 'जागतिक दर्जाच्या रस्त्यांची पायाभूत सुविधा.' } },
        { icon: '🌳', text: { en: 'Development of clean and green public spaces.', mr: 'स्वच्छ आणि हरित सार्वजनिक जागांचा विकास.' } },
        { icon: '💼', text: { en: 'Creating employment opportunities for youth.', mr: 'तरुणांसाठी रोजगाराच्या संधी निर्माण करणे.' } },
        { icon: '👩‍👧‍👦', text: { en: 'Ensuring women\'s safety and empowerment.', mr: 'महिला सुरक्षा आणि सक्षमीकरण सुनिश्चित करणे.' } },
        { icon: '🤝', text: { en: 'Transparent governance with citizen participation.', mr: 'नागरिकांच्या सहभागाने पारदर्शक कारभार.' } },
      ]
    },
    gallery: {
        title: { en: 'Glimpses of Work', mr: 'कार्याची झलक' }
    },
    watchButton: {
      en: 'Watch Pravin Tidme in Action',
      mr: 'प्रवीण तिडमेंना कृतीत पहा'
    }
  };

  return (
    <>
      <div className="p-4 bg-gray-50">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="relative">
            <img src="https://picsum.photos/seed/pravin/600/300" alt="Shri. Pravin Tidme" className="w-full h-48 object-cover" />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
              <h2 className="text-2xl font-bold text-white">श्री. प्रवीण तिडमे</h2>
              <p className="text-sm text-orange-200">(शिवसेना - एकनाथ शिंदे गट)</p>
            </div>
          </div>
          <div className="p-6 space-y-8">
            <section ref={addToRefs} className="opacity-0">
              <h3 className="text-xl font-bold text-orange-600 border-b-2 border-orange-200 pb-2 mb-3">{content.biography.title[language]}</h3>
              <p className="text-gray-700 leading-relaxed">{content.biography.text[language]}</p>
            </section>
            
            <section ref={addToRefs} className="opacity-0">
              <h3 className="text-xl font-bold text-orange-600 border-b-2 border-orange-200 pb-2 mb-3">{content.journey.title[language]}</h3>
              <p className="text-gray-700 leading-relaxed">{content.journey.text[language]}</p>
            </section>
            
            <section ref={addToRefs} className="opacity-0">
              <h3 className="text-xl font-bold text-orange-600 border-b-2 border-orange-200 pb-2 mb-3">{content.vision.title[language]}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {content.vision.goals.map((goal, index) => (
                      <div key={index} className="bg-orange-50/50 p-4 rounded-lg flex items-start space-x-3">
                          <div className="text-2xl">{goal.icon}</div>
                          <p className="text-gray-700">{goal.text[language]}</p>
                      </div>
                  ))}
              </div>
            </section>
            
            <section ref={addToRefs} className="opacity-0">
              <h3 className="text-xl font-bold text-orange-600 border-b-2 border-orange-200 pb-2 mb-4">{content.gallery.title[language]}</h3>
              <div className="relative w-full aspect-[16/10] rounded-lg shadow-lg overflow-hidden cursor-pointer" onClick={() => setSelectedImageIndex(currentSlide)}>
                {GALLERY_IMAGES.map((img, index) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.caption[language]}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                  />
                ))}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                    <p className="text-white text-sm font-semibold truncate">{GALLERY_IMAGES[currentSlide].caption[language]}</p>
                </div>
              </div>
              <div className="flex justify-center space-x-2 mt-4">
                {GALLERY_IMAGES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${index === currentSlide ? 'bg-orange-600' : 'bg-gray-300'}`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </section>

          </div>
          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <button
              onClick={() => setIsVideoModalOpen(true)}
              className="w-full flex items-center justify-center text-center bg-orange-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-700 transition-all duration-200 shadow-sm hover:shadow-md transform hover:-translate-y-px"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
              {content.watchButton[language]}
            </button>
          </div>
        </div>
      </div>
      {isVideoModalOpen && <VideoModal onClose={() => setIsVideoModalOpen(false)} language={language} />}
      {selectedImageIndex !== null && <GalleryModal images={GALLERY_IMAGES} startIndex={selectedImageIndex} onClose={() => setSelectedImageIndex(null)} language={language} />}
    </>
  );
};

export default AboutPravinTidmeScreen;