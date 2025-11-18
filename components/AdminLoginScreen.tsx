import React, { useState } from 'react';
import { Language } from '../types';

interface AdminLoginScreenProps {
  onAdminLogin: () => void;
  language: Language;
}

const AdminLoginScreen: React.FC<AdminLoginScreenProps> = ({ onAdminLogin, language }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const text = {
    title: { en: 'Admin Access', mr: 'प्रशासक प्रवेश' },
    subtitle: { en: 'Please enter your credentials.', mr: 'कृपया आपली क्रेडेन्शियल्स प्रविष्ट करा.' },
    emailLabel: { en: 'Email', mr: 'ईमेल' },
    passwordLabel: { en: 'Password', mr: 'पासवर्ड' },
    login: { en: 'Login', mr: 'लॉगिन करा' },
    loggingIn: { en: 'Logging in...', mr: 'लॉगिन करत आहे...' },
    error: { en: 'Invalid credentials. Please try again.', mr: 'अवैध क्रेडेन्शियल्स. कृपया पुन्हा प्रयत्न करा.' },
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simple email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setTimeout(() => {
      if (emailRegex.test(email) && password.length > 0) {
        onAdminLogin();
      } else {
        setError(text.error[language]);
      }
      setIsLoading(false);
    }, 1000);
  };

  const inputClasses = (isError: boolean) => 
    `block w-full px-3 py-3 bg-white border rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 text-gray-900 text-lg ${isError ? 'border-red-500' : 'border-gray-300'}`;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-11/12 max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-xl animate-slide-in-up">
        <div className="text-center">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Bow_and_Arrow_Shivsena.svg/1200px-Bow_and_Arrow_Shivsena.svg.png" 
              alt="Shivsena Logo" 
              className="w-12 h-12 mx-auto mb-4" 
            />
            <h1 className="text-2xl font-bold text-orange-600">{text.title[language]}</h1>
            <p className="text-gray-600 text-sm mt-1">{text.subtitle[language]}</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="sr-only">{text.emailLabel[language]}</label>
            <input 
              type="email" 
              id="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className={inputClasses(!!error)} 
              placeholder={text.emailLabel[language]} 
              required 
            />
          </div>
          <div>
            <label htmlFor="password" className="sr-only">{text.passwordLabel[language]}</label>
            <input 
              type="password" 
              id="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className={inputClasses(!!error)} 
              placeholder={text.passwordLabel[language]} 
              required 
            />
          </div>

          {error && <p className="text-red-500 text-xs text-center">{error}</p>}
          
          <button 
            type="submit" 
            disabled={isLoading} 
            className="w-full flex justify-center bg-orange-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-500/30 disabled:bg-gray-400"
          >
            {isLoading ? text.loggingIn[language] : text.login[language]}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLoginScreen;