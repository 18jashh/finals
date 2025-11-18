import React from 'react';
import { Language, User } from '../types';

interface ProfileModalProps {
  language: Language;
  user: User | null;
  onLogout: () => void;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ language, user, onLogout, onClose }) => {
  const isGuest = user === null;

  const text = {
    title: { en: 'My Profile', mr: 'माझे प्रोफाइल' },
    name: { en: 'Name', mr: 'नाव' },
    mobile: { en: 'Mobile Number', mr: 'मोबाइल नंबर' },
    ward: { en: 'Ward', mr: 'प्रभाग' },
    language: { en: 'Language', mr: 'भाषा' },
    guestUser: { en: 'Guest User', mr: 'अतिथी वापरकर्ता' },
    guestMobile: { en: 'Not Logged In', mr: 'लॉग इन केलेले नाही' },
    guestWard: { en: 'N/A', mr: 'लागू नाही' },
    logout: { en: 'Logout', mr: 'लॉगआउट' }
  };
  
  const handleLogout = () => {
    onLogout();
  }
  
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if(e.target === e.currentTarget) {
          onClose();
      }
  }

  return (
    <div 
        className="fixed inset-0 bg-black/50 z-30 flex justify-center p-4 animate-fade-in"
        onClick={handleBackdropClick}
    >
        <div className="bg-white rounded-lg shadow-xl w-full max-w-sm h-fit mt-20 p-6 animate-slide-down">
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-xl font-bold text-gray-800">{text.title[language]}</h2>
                 <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                 </button>
            </div>

            <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-orange-500" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-gray-800">{isGuest ? text.guestUser[language] : user.name}</h3>
                    <p className="text-sm text-gray-500">{isGuest ? text.guestMobile[language] : user.mobile}</p>
                </div>
            </div>

            <div className="space-y-4 text-sm border-t pt-4">
                <div>
                    <label className="font-semibold text-gray-600">{text.ward[language]}</label>
                    <p className="text-gray-800">{isGuest ? text.guestWard[language] : user.ward[language]}</p>
                </div>
                <div>
                    <label className="font-semibold text-gray-600">{text.language[language]}</label>
                    <p className="text-gray-800">{language === 'en' ? 'English' : 'मराठी'}</p>
                </div>
            </div>
            
            {!isGuest && (
                 <button 
                    onClick={handleLogout}
                    className="w-full mt-8 bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center space-x-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    <span>{text.logout[language]}</span>
                </button>
            )}
        </div>
    </div>
  );
};

export default ProfileModal;
