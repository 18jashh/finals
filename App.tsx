import React, { useState, useCallback, useEffect } from 'react';
import { Language, Page, User, Complaint, ComplaintStatus, FeedbackEntry, Testimonial, EligibilityCheckSubmission } from './types';
import HomeScreen from './components/HomeScreen';
import Header from './components/Header';
import ComplaintScreen from './components/ComplaintScreen';
import DevelopmentScreen from './components/DevelopmentScreen';
import SchemesScreen from './components/SchemesScreen';
import VoterGuideBot from './components/VoterGuideBot';
import AskPravinTidmeScreen from './components/AskSumanataiScreen';
import GenericInfoScreen from './components/GenericInfoScreen';
import { LANG_RESOURCES, FEATURES, MOCK_COMPLAINTS, MOCK_FEEDBACK, MOCK_TESTIMONIALS, MOCK_USERS, ChatBubbleLeftEllipsisIcon } from './constants';
import BottomNavBar from './components/BottomNavBar';
import SignInScreen from './components/SignInScreen';
import WelcomeScreen from './components/WelcomeScreen';
import IntroShowcaseScreen from './components/IntroShowcaseScreen';
import FeedbackScreen from './components/FeedbackScreen';
import AboutPravinTidmeScreen from './components/AboutSumanataiScreen';
import ProfileScreen from './components/ProfileScreen';
import TestimonialsScreen from './components/TestimonialsScreen';
import AdminLoginScreen from './components/AdminLoginScreen';
import AdminDashboard from './components/AdminDashboard';
import FacilitiesScreen from './components/FacilitiesScreen';

const App: React.FC = () => {
  // User Authentication & State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => !!localStorage.getItem('isAuthenticated'));
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => !!sessionStorage.getItem('isAdminAuthenticated'));
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  // App State
  const [language, setLanguage] = useState<Language>(() => {
    // Priority: 1. User's manual selection, 2. Browser language, 3. Default
    const savedLanguage = localStorage.getItem('appLanguage');
    if (savedLanguage === 'en' || savedLanguage === 'mr') {
      return savedLanguage;
    }

    const browserLanguage = navigator.language.toLowerCase();
    if (browserLanguage.startsWith('mr')) {
      return 'mr';
    }

    return 'en'; // Default to English if Marathi is not detected
  });
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    if (isAdminAuthenticated) return 'admin_dashboard';
    if (isAuthenticated) return 'home';
    return 'welcome';
  });
  const [toast, setToast] = useState<string | null>(null);

  // Data State (lifted from constants for admin management)
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS);
  const [feedback, setFeedback] = useState<FeedbackEntry[]>(MOCK_FEEDBACK);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(MOCK_TESTIMONIALS);
  const [eligibilitySubmissions, setEligibilitySubmissions] = useState<EligibilityCheckSubmission[]>([]);

  useEffect(() => {
    const savedSubmissions = localStorage.getItem('eligibilitySubmissions');
    if (savedSubmissions) {
      setEligibilitySubmissions(JSON.parse(savedSubmissions));
    }
  }, []);


  useEffect(() => {
    // Persist manual language selection
    localStorage.setItem('appLanguage', language);
  }, [language]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const navigate = useCallback((page: Page) => {
    // Prevent non-admins from accessing admin dashboard
    if (page === 'admin_dashboard' && !isAdminAuthenticated) {
        setCurrentPage('admin_login');
        return;
    }
    setCurrentPage(page);
  }, [isAdminAuthenticated]);

  // User Auth Handlers
  const handleLogin = (userData: User) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
    
    const hasSeenShowcase = sessionStorage.getItem('introShowcaseSeen');
    if (hasSeenShowcase) {
      navigate('home');
    } else {
      navigate('intro_showcase');
    }
  };

  const handleLogout = useCallback(() => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('introShowcaseSeen');
    setIsAuthenticated(false);
    setUser(null);
    navigate('welcome');
    const logoutMessage = language === 'mr' ? 'आपण लॉगआउट झाला आहात.' : 'You have been logged out.';
    setToast(logoutMessage);
  }, [language, navigate]);
  
  // Admin Auth Handlers
  const handleAdminLogin = () => {
      sessionStorage.setItem('isAdminAuthenticated', 'true');
      setIsAdminAuthenticated(true);
      navigate('admin_dashboard');
  };

  const handleAdminLogout = () => {
      sessionStorage.removeItem('isAdminAuthenticated');
      setIsAdminAuthenticated(false);
      navigate('admin_login');
      const logoutMessage = language === 'mr' ? 'प्रशासक लॉगआउट झाला.' : 'Admin logged out.';
      setToast(logoutMessage);
  };
  
  // Data Manipulation Handlers (from Admin)
  const handleUpdateComplaintStatus = (complaintId: string, newStatus: ComplaintStatus) => {
      setComplaints(prev => prev.map(c => c.id === complaintId ? {
          ...c,
          statusHistory: [{
              status: newStatus,
              date: new Date().toISOString().split('T')[0],
              details: { en: `Status updated to ${newStatus} by admin.`, mr: `स्थिती प्रशासकाद्वारे ${newStatus} मध्ये अद्यतनित केली गेली.`}
          }, ...c.statusHistory]
      } : c));
      setToast("Complaint status updated!");
  };

  const handlePublishFeedback = (feedbackId: number) => {
      const feedbackToPublish = feedback.find(f => f.id === feedbackId);
      if (feedbackToPublish && !feedbackToPublish.published) {
          const newTestimonial: Testimonial = {
              id: Date.now(),
              name: feedbackToPublish.name,
              photo: `https://picsum.photos/seed/${feedbackToPublish.name.split(' ')[0]}/100`,
              quote: feedbackToPublish.comment,
              ward: { en: 'Nashik Citizen', mr: 'नाशिक नागरिक' }
          };
          setTestimonials(prev => [newTestimonial, ...prev]);
          setFeedback(prev => prev.map(f => f.id === feedbackId ? {...f, published: true} : f));
          setToast("Feedback published as testimonial!");
      }
  };
  
  const handleUpdateUser = (updatedUser: User) => {
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setUser(updatedUser);
      const updateMessage = language === 'mr' ? 'प्रोफाइल यशस्वीरित्या अपडेट केले.' : 'Profile updated successfully.';
      setToast(updateMessage);
      navigate('home');
  };
  
  const handleNewEligibilitySubmission = (submission: Omit<EligibilityCheckSubmission, 'id' | 'checkedAt'>) => {
    const newSubmission: EligibilityCheckSubmission = {
        ...submission,
        id: Date.now(),
        checkedAt: new Date().toISOString(),
    };
    setEligibilitySubmissions(prev => {
        const updatedSubmissions = [newSubmission, ...prev];
        localStorage.setItem('eligibilitySubmissions', JSON.stringify(updatedSubmissions));
        return updatedSubmissions;
    });
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'mr' : 'en');
  };

  const renderPage = () => {
    const pageProps = { language, navigate };
    
    let title: string;
    if (currentPage === 'home') {
      title = LANG_RESOURCES.home[language];
    } else if (currentPage === 'profile') {
      title = language === 'en' ? 'My Profile' : 'माझे प्रोफाइल';
    } else {
      const pageDetails = FEATURES.find(f => f.id === currentPage);
      title = pageDetails ? pageDetails.title[language] : '';
    }

    switch (currentPage) {
      case 'welcome':
        return <WelcomeScreen navigate={navigate} language={language} />;
      case 'signin':
        return <SignInScreen language={language} onLogin={handleLogin} toggleLanguage={toggleLanguage} onNavigateToAdminLogin={() => navigate('admin_login')} />;
      case 'admin_login':
        return <AdminLoginScreen onAdminLogin={handleAdminLogin} language={language} />;
      case 'admin_dashboard':
        return <AdminDashboard 
            users={users} 
            complaints={complaints}
            feedback={feedback}
            testimonials={testimonials}
            eligibilitySubmissions={eligibilitySubmissions}
            onUpdateComplaintStatus={handleUpdateComplaintStatus}
            onPublishFeedback={handlePublishFeedback}
            onLogout={handleAdminLogout}
            language={language}
            setTestimonials={setTestimonials}
            setFeedback={setFeedback}
        />;
      case 'intro_showcase':
        return <IntroShowcaseScreen {...pageProps} />;
      case 'home':
        return <HomeScreen {...pageProps} />;
      case 'complaint':
        return <ComplaintScreen {...pageProps} complaints={complaints} />;
      case 'development':
        return <DevelopmentScreen {...pageProps} />;
      case 'schemes':
        return <SchemesScreen {...pageProps} onNewSubmission={handleNewEligibilitySubmission} />;
      case 'voter_guide':
        return <VoterGuideBot {...pageProps} user={user} />;
      case 'ask_pravin_tidme':
        return <AskPravinTidmeScreen {...pageProps} />;
      case 'about_pravin_tidme':
        return <AboutPravinTidmeScreen {...pageProps} />;
      case 'profile':
         return <ProfileScreen 
                    language={language} 
                    user={user} 
                    onUpdateUser={handleUpdateUser} 
                    onLogout={handleLogout} 
                 />;
      case 'booth':
        return <GenericInfoScreen title={title} message={{en: "Booth finder coming soon!", mr: "मतदान केंद्र शोधक लवकरच येत आहे!"}} {...pageProps} />;
      case 'facilities':
         return <FacilitiesScreen {...pageProps} />;
      case 'news':
         return <GenericInfoScreen title={title} message={{en: "News & Announcements coming soon!", mr: "बातम्या आणि घोषणा लवकरच येत आहेत!"}} {...pageProps} />;
      case 'events':
         return <GenericInfoScreen title={title} message={{en: "Events & Campaigns coming soon!", mr: "कार्यक्रम आणि मोहिम लवकरच येत आहेत!"}} {...pageProps} />;
      case 'contact':
         return <GenericInfoScreen title={title} message={{en: "Contact information coming soon!", mr: "संपर्क माहिती लवकरच येत आहे!"}} {...pageProps} />;
      case 'feedback':
         return <FeedbackScreen {...pageProps} />;
      case 'testimonials':
         return <TestimonialsScreen {...pageProps} testimonials={testimonials} />;
      default:
        return <HomeScreen {...pageProps} />;
    }
  };

  const isFullScreenPage = ['signin', 'welcome', 'intro_showcase', 'admin_login', 'admin_dashboard'].includes(currentPage);

  return (
    <div className={`min-h-screen ${currentPage === 'admin_dashboard' ? 'bg-gray-100' : 'bg-orange-50'} ${language === 'mr' ? 'font-mr' : 'font-en'}`}>
        <div className={currentPage !== 'admin_dashboard' ? "max-w-md mx-auto bg-white shadow-lg min-h-screen relative" : ""}>
            {toast && (
              <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 bg-green-500 text-white text-sm py-2 px-4 rounded-md animate-fade-in shadow-lg">
                {toast}
              </div>
            )}
            {!isFullScreenPage && (
                <Header 
                    currentPage={currentPage}
                    language={language} 
                    toggleLanguage={toggleLanguage}
                    navigate={navigate}
                    onProfileClick={() => navigate('profile')}
                />
            )}
            <main className={!isFullScreenPage ? 'pt-16 pb-16' : ''}>
                {renderPage()}
            </main>
            {!isFullScreenPage && (
                <BottomNavBar
                    currentPage={currentPage}
                    language={language}
                    navigate={navigate}
                />
            )}
            
            {currentPage === 'home' && (
              <button
                onClick={() => navigate('ask_pravin_tidme')}
                className="fixed bottom-20 right-4 z-10 bg-orange-600 text-white rounded-full p-3 shadow-lg hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 animate-pulse-slow"
                title={language === 'en' ? 'Ask Pravin Tidme 💬' : 'प्रवीण तिडमेंना विचारा 💬'}
                aria-label={language === 'en' ? 'Ask Pravin Tidme Chatbot' : 'प्रवीण तिडमेंना विचारा चॅटबॉट'}
              >
                <ChatBubbleLeftEllipsisIcon className="h-8 w-8" />
              </button>
            )}
        </div>
    </div>
  );
};

export default App;
