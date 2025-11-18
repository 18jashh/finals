import React, { useState } from 'react';
import { Language, User, Page } from '../types';

interface SignInScreenProps {
  language: Language;
  onLogin: (user: User) => void;
  toggleLanguage: () => void;
  onNavigateToAdminLogin: () => void;
}

const SignInScreen: React.FC<SignInScreenProps> = ({ language, onLogin, toggleLanguage, onNavigateToAdminLogin }) => {
  // Common state
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Sign-in specific state
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  
  // Registration specific state
  const [isRegistering, setIsRegistering] = useState(false);
  const [regName, setRegName] = useState('');
  const [regWard, setRegWard] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const text = {
    title: { en: 'Sign In', mr: 'साइन इन करा' },
    subtitle: { en: 'Enter your mobile number to get an OTP', mr: 'आपला मोबाईल नंबर टाका आणि OTP मिळवा' },
    mobileLabel: { en: 'Enter mobile number', mr: 'मोबाईल नंबर टाका' },
    otpLabel: { en: 'Enter OTP', mr: 'OTP टाका' },
    getOtp: { en: 'Get OTP', mr: 'ओटीपी मिळवा' },
    verify: { en: 'Verify & Sign In', mr: 'सत्यापित करा' },
    newUser: { en: 'New User?', mr: 'नवीन वापरकर्ता?' },
    registerHere: { en: 'Register here', mr: 'नोंदणी करा' },
    haveAccount: { en: 'Already have an account?', mr: 'तुमचे खाते आहे का?' },
    signInHere: { en: 'Sign In here', mr: 'इथे साइन इन करा' },
    registerTitle: { en: 'Create Account', mr: 'नवीन खाते तयार करा' },
    registerSubtitle: { en: 'Please fill in your details', mr: 'कृपया आपले तपशील भरा' },
    nameLabel: { en: 'Full Name', mr: 'पूर्ण नाव' },
    wardLabel: { en: 'Area / Ward', mr: 'इलाखा / वार्ड' },
    registerBtn: { en: 'Register', mr: 'नोंदणी करा' },
    registerSuccess: { en: 'Registration successful! You can now log in.', mr: 'नोंदणी यशस्वी! आपण आता लॉगिन करू शकता.'},
    sending: { en: 'Sending...', mr: 'पाठवत आहे...' },
    verifying: { en: 'Verifying...', mr: 'तपासत आहे...' },
    registering: { en: 'Registering...', mr: 'नोंदणी करत आहे...' },
    adminLogin: { en: 'Admin Login', mr: 'प्रशासक लॉगिन' },
  };

  const handleGetOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length !== 10 || !/^\d{10}$/.test(mobile)) {
      setError(language === 'en' ? 'Please enter a valid 10-digit mobile number.' : 'कृपया वैध १०-अंकी मोबाइल नंबर प्रविष्ट करा.');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length < 4) {
      setError(language === 'en' ? 'Please enter a valid OTP.' : 'कृपया वैध ओटीपी प्रविष्ट करा.');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
        const mockUser: User = {
            name: 'Sachin Tendulkar',
            mobile: `+91 ${mobile}`,
            ward: { en: 'Indira Nagar (Ward 15B)', mr: 'इंदिरा नगर (प्रभाग १५ब)' }
        };
        setIsLoading(false);
        onLogin(mockUser);
    }, 1000);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regWard.trim() || !/^\d{10}$/.test(mobile)) {
      setError(language === 'en' ? 'Please fill all fields correctly.' : 'कृपया सर्व फील्ड योग्यरित्या भरा.');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setToastMessage(text.registerSuccess[language]);
      setIsRegistering(false);
      setStep('mobile'); // Go back to login after registration
      setTimeout(() => setToastMessage(''), 3000);
    }, 1500);
  }

  const inputClasses = (isError: boolean) => 
    `block w-full px-3 py-3 bg-white border rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-orange-500 focus:border-orange-500 text-gray-900 text-lg caret-orange-600 ${isError ? 'border-red-500' : 'border-gray-300'}`;

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/d6/93/36/d693367c4e0d9d194ab37c2e41ed5e05.jpg')" }}>

      {toastMessage && (
        <div className="absolute top-5 z-20 bg-green-500 text-white text-sm py-2 px-4 rounded-md animate-fade-in">
          {toastMessage}
        </div>
      )}

      <div className="relative z-10 w-11/12 max-w-sm p-6 space-y-4 bg-white rounded-2xl shadow-xl animate-slide-in-up">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Bow_and_Arrow_Shivsena.svg/1200px-Bow_and_Arrow_Shivsena.svg.png" 
          alt="Shivsena Logo" 
          className="w-12 h-12 mx-auto" 
        />

        <div className="absolute top-4 right-4 bg-gray-200 p-1 rounded-full">
          <button onClick={() => language !== 'mr' && toggleLanguage()} className={`px-3 py-1 text-xs rounded-full transition-colors ${language === 'mr' ? 'bg-white text-orange-600 shadow' : 'text-gray-600'}`}>मराठी</button>
          <button onClick={() => language !== 'en' && toggleLanguage()} className={`px-3 py-1 text-xs rounded-full transition-colors ${language === 'en' ? 'bg-white text-orange-600 shadow' : 'text-gray-600'}`}>EN</button>
        </div>
        
        <div className="text-center">
            <h1 className="text-2xl font-bold text-orange-600">{isRegistering ? text.registerTitle[language] : text.title[language]}</h1>
            <p className="text-gray-600 text-sm mt-1">{isRegistering ? text.registerSubtitle[language] : text.subtitle[language]}</p>
        </div>

        {/* Sign In Form */}
        {!isRegistering && (
             <form onSubmit={step === 'mobile' ? handleGetOtp : handleVerifyOtp} className="space-y-6">
                {step === 'mobile' && (
                     <div>
                        <label htmlFor="mobile" className="sr-only">{text.mobileLabel[language]}</label>
                        <div className="relative">
                           <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>
                            </div>
                            <input type="tel" id="mobile" value={mobile} onChange={e => setMobile(e.target.value)} className={`${inputClasses(!!error && step === 'mobile')} pl-10`} placeholder={text.mobileLabel[language]} />
                        </div>
                    </div>
                )}
                 {step === 'otp' && (
                    <div>
                        <label htmlFor="otp" className="sr-only">{text.otpLabel[language]}</label>
                        <input type="tel" id="otp" value={otp} onChange={e => setOtp(e.target.value)} className={`${inputClasses(!!error && step === 'otp')} font-semibold tracking-widest text-center`} placeholder={text.otpLabel[language]} />
                    </div>
                )}
                {error && <p className="text-red-500 text-xs text-center">{error}</p>}
                <button type="submit" disabled={isLoading} className="w-full flex justify-center bg-orange-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-500/30 disabled:bg-gray-400">
                  {isLoading ? (step === 'mobile' ? text.sending[language] : text.verifying[language]) : (step === 'mobile' ? text.getOtp[language] : text.verify[language])}
                </button>
             </form>
        )}
        
        {/* Registration Form */}
        {isRegistering && (
            <form onSubmit={handleRegister} className="space-y-4">
                <div>
                    <label htmlFor="reg-mobile" className="sr-only">{text.mobileLabel[language]}</label>
                    <input type="tel" id="reg-mobile" value={mobile} onChange={e => setMobile(e.target.value)} className={inputClasses(!!error)} placeholder={text.mobileLabel[language]} required />
                </div>
                <div>
                    <label htmlFor="reg-name" className="sr-only">{text.nameLabel[language]}</label>
                    <input type="text" id="reg-name" value={regName} onChange={e => setRegName(e.target.value)} className={inputClasses(!!error)} placeholder={text.nameLabel[language]} required />
                </div>
                <div>
                    <label htmlFor="reg-ward" className="sr-only">{text.wardLabel[language]}</label>
                    <input type="text" id="reg-ward" value={regWard} onChange={e => setRegWard(e.target.value)} className={inputClasses(!!error)} placeholder={text.wardLabel[language]} required />
                </div>
                 {error && <p className="text-red-500 text-xs text-center">{error}</p>}
                <button type="submit" disabled={isLoading} className="w-full flex justify-center bg-orange-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-orange-700 transition-colors shadow-lg shadow-orange-500/30 disabled:bg-gray-400">
                    {isLoading ? text.registering[language] : text.registerBtn[language]}
                </button>
            </form>
        )}
        
        <div className="text-center text-sm pt-2 border-t mt-6">
            <span className="text-gray-600">{isRegistering ? text.haveAccount[language] : text.newUser[language]}</span>
            <button onClick={() => { setIsRegistering(!isRegistering); setError(''); setStep('mobile'); }} className="font-semibold text-orange-600 hover:underline ml-1">
                 {isRegistering ? text.signInHere[language] : text.registerHere[language]}
            </button>
        </div>
        
        <div className="text-center text-sm">
             <button onClick={onNavigateToAdminLogin} className="text-gray-500 hover:text-orange-600 hover:underline">
                 {text.adminLogin[language]}
            </button>
        </div>
      </div>
    </div>
  );
};

export default SignInScreen;