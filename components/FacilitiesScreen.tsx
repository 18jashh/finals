import React, { useState, useEffect } from 'react';
import { Language, Page } from '../types';

// Icons for facility types
const HospitalIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
  </svg>
);

const SchoolIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l15.482 0m0 0a50.57 50.57 0 012.658-.813m-15.482 0a50.57 50.57 0 002.658.813m0 0l10.173 0m0 0l-10.173 0" />
  </svg>
);

const PoliceIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286zm0 13.036h.008v.008h-.008v-.008z" />
  </svg>
);

const OfficeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 11.25h6M9 15.75h6M9 20.25h6" />
  </svg>
);

interface FacilitiesProps {
  language: Language;
  navigate: (page: Page) => void;
}

type FacilityType = 'hospitals' | 'schools' | 'police stations' | 'government offices';

const FacilitiesScreen: React.FC<FacilitiesProps> = ({ language }) => {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFacility, setSelectedFacility] = useState<FacilityType>('hospitals');

  useEffect(() => {
    if (!navigator.geolocation) {
      setError(language === 'en' ? 'Geolocation is not supported by your browser.' : 'तुमच्या ब्राउझरद्वारे भौगोलिक स्थान समर्थित नाही.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLoading(false);
      },
      () => {
        setError(language === 'en' ? 'Unable to retrieve your location. Please enable location services.' : 'तुमचे स्थान मिळवता आले नाही. कृपया स्थान सेवा सक्षम करा.');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, [language]);

  const facilityTypes: { type: FacilityType; label: { en: string; mr: string }; icon: React.ReactElement }[] = [
    { type: 'hospitals', label: { en: 'Hospitals', mr: 'रुग्णालये' }, icon: <HospitalIcon className="w-7 h-7" /> },
    { type: 'schools', label: { en: 'Schools', mr: 'शाळा' }, icon: <SchoolIcon className="w-7 h-7" /> },
    { type: 'police stations', label: { en: 'Police', mr: 'पोलीस' }, icon: <PoliceIcon className="w-7 h-7" /> },
    { type: 'government offices', label: { en: 'Offices', mr: 'कार्यालये' }, icon: <OfficeIcon className="w-7 h-7" /> },
  ];

  const mapUrl = location
    ? `https://maps.google.com/maps?q=${encodeURIComponent(selectedFacility)}&ll=${location.lat},${location.lng}&t=&z=14&ie=UTF8&iwloc=&output=embed`
    : '';

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
          <p className="mt-4 text-gray-600">{language === 'en' ? 'Fetching your location...' : 'तुमचे स्थान मिळवत आहे...'}</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <p className="mt-4 text-red-600 font-semibold">{error}</p>
        </div>
      );
    }

    if (location) {
      return (
        <div className="flex flex-col h-full">
          <div className="flex-grow">
            <iframe
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Nearby Facilities Map"
            ></iframe>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="p-3 bg-white border-b sticky top-16 z-10">
        <div className="grid grid-cols-4 gap-2">
            {facilityTypes.map(facility => (
                <button 
                    key={facility.type} 
                    onClick={() => setSelectedFacility(facility.type)}
                    className={`flex flex-col items-center justify-center p-2 rounded-lg transition-colors duration-200 ${selectedFacility === facility.type ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                    <div className="w-10 h-10 flex items-center justify-center">{facility.icon}</div>
                    <span className="text-xs font-semibold mt-1">{facility.label[language]}</span>
                </button>
            ))}
        </div>
      </div>
      <div className="flex-grow relative">
        {renderContent()}
      </div>
    </div>
  );
};

export default FacilitiesScreen;
