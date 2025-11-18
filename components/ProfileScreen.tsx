import React, { useState, useEffect } from 'react';
import { Language, User } from '../types';

interface ProfileScreenProps {
  language: Language;
  user: User | null;
  onUpdateUser: (updatedUser: User) => void;
  onLogout: () => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ language, user, onUpdateUser, onLogout }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [ward, setWard] = useState(user?.ward.en || ''); // Default to english ward, will be updated by useEffect
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setWard(user.ward[language]);
    }
  }, [user, language]);

  const handleSave = () => {
    if (!name.trim() || !ward.trim()) {
      setError(language === 'en' ? 'Fields cannot be empty.' : 'फील्ड रिक्त असू शकत नाहीत.');
      return;
    }
    if (user) {
      // In a real app, you might want to handle bilingual fields more gracefully.
      // For this mock, we'll just overwrite both with the currently edited language's input.
      const updatedUser: User = {
        ...user,
        name: name,
        ward: {
          en: ward,
          mr: ward
        }
      };
      
      onUpdateUser(updatedUser);
      setIsEditing(false);
      setError('');
    }
  };
  
  const handleCancel = () => {
      setIsEditing(false);
      setError('');
      if (user) {
          setName(user.name);
          setWard(user.ward[language]);
      }
  }

  const text = {
    nameLabel: { en: 'Full Name', mr: 'पूर्ण नाव' },
    mobileLabel: { en: 'Mobile Number', mr: 'मोबाइल नंबर' },
    wardLabel: { en: 'Area / Ward', mr: 'इलाखा / वार्ड' },
    edit: { en: 'Edit Profile', mr: 'प्रोफाइल संपादित करा' },
    save: { en: 'Save Changes', mr: 'बदल जतन करा' },
    cancel: { en: 'Cancel', mr: 'रद्द करा' },
    logout: { en: 'Logout', mr: 'लॉगआउट' }
  };

  return (
    <div className="p-4 animate-fade-in min-h-[calc(100vh-8rem)]">
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <div className="flex flex-col items-center mb-6">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          {!isEditing ? (
            <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
          ) : (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="text-2xl font-bold text-gray-800 text-center bg-gray-100 border-b-2 border-orange-500 focus:outline-none w-full"
            />
          )}
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-500">{text.mobileLabel[language]}</label>
            <p className="text-gray-800 text-lg">{user?.mobile}</p>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-500">{text.wardLabel[language]}</label>
            {!isEditing ? (
              <p className="text-gray-800 text-lg">{user?.ward[language]}</p>
            ) : (
              <input
                type="text"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="text-lg bg-gray-100 border-b-2 border-orange-500 focus:outline-none w-full p-1"
              />
            )}
          </div>
        </div>

        {error && <p className="text-red-500 text-xs text-center mt-4">{error}</p>}

        <div className="mt-8 space-y-2">
          {isEditing ? (
            <div className="flex space-x-2">
              <button onClick={handleCancel} className="flex-1 bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                {text.cancel[language]}
              </button>
              <button onClick={handleSave} className="flex-1 bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-colors">
                {text.save[language]}
              </button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="w-full bg-orange-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors">
              {text.edit[language]}
            </button>
          )}
          <button
            onClick={onLogout}
            className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center space-x-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            <span>{text.logout[language]}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
