import React, { useState, useEffect, useMemo } from 'react';
import { Language, Page, SchemeData, EligibilityCheckSubmission } from '../types';
import EligibilityChecker from './EligibilityChecker';
import { loadSchemes } from '../services/schemeService';

interface SchemesProps {
  language: Language;
  navigate: (page: Page) => void;
  onNewSubmission: (submission: Omit<EligibilityCheckSubmission, 'id' | 'checkedAt'>) => void;
}

const SchemesScreen: React.FC<SchemesProps> = ({ language, navigate, onNewSubmission }) => {
  const [view, setView] = useState<'list' | 'checker'>('list');
  const [allSchemes, setAllSchemes] = useState<SchemeData[]>([]);
  const [filteredSchemes, setFilteredSchemes] = useState<SchemeData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSchemes = async () => {
      setIsLoading(true);
      const schemes = await loadSchemes();
      setAllSchemes(schemes);
      setFilteredSchemes(schemes);
      setIsLoading(false);
    };
    fetchSchemes();
  }, []);
  
  const categories = useMemo(() => {
    const cats = new Set(allSchemes.map(s => s[language === 'en' ? 'category_en' : 'category_mr']));
    return ['All', ...Array.from(cats)];
  }, [allSchemes, language]);

  useEffect(() => {
    let result = allSchemes;
    
    if (selectedCategory !== 'All') {
        const key = language === 'en' ? 'category_en' : 'category_mr';
        result = result.filter(s => s[key] === selectedCategory);
    }

    if (searchTerm) {
        const lowerSearchTerm = searchTerm.toLowerCase();
        result = result.filter(s => 
            s.name_en.toLowerCase().includes(lowerSearchTerm) ||
            s.name_mr.toLowerCase().includes(lowerSearchTerm)
        );
    }
    
    setFilteredSchemes(result);
  }, [searchTerm, selectedCategory, allSchemes, language]);


  if (view === 'checker') {
    return <EligibilityChecker language={language} allSchemes={allSchemes} onBack={() => setView('list')} onNewSubmission={onNewSubmission} />;
  }
  
  const text = {
    checkEligibilityTitle: { en: 'Check Your Scheme Eligibility', mr: 'तुमची योजना पात्रता तपासा' },
    checkEligibilityDesc: { en: 'Answer questions to find schemes you qualify for.', mr: 'तुम्ही पात्र असलेल्या योजना शोधण्यासाठी प्रश्नांची उत्तरे द्या.' },
    browseSchemes: { en: 'Browse All Schemes', mr: 'सर्व योजना ब्राउझ करा' },
    searchPlaceholder: { en: 'Search for schemes...', mr: 'योजना शोधा...' },
    noSchemesFound: { en: 'No schemes found.', mr: 'कोणत्याही योजना आढळल्या नाहीत.' },
    loading: { en: 'Loading Schemes...', mr: 'योजना लोड होत आहेत...' },
    categoryAll: { en: 'All', mr: 'सर्व' },
  };

  return (
    <div className="p-4">
        {/* Eligibility Checker Card */}
        <div 
            className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-lg p-6 mb-6 text-white cursor-pointer hover:shadow-xl transition-shadow animate-fade-in"
            onClick={() => setView('checker')}
        >
            <div className="flex items-center">
                <div className="pr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div className="border-l border-white/30 pl-4">
                    <h2 className="font-bold text-xl">{text.checkEligibilityTitle[language]}</h2>
                    <p className="text-sm opacity-90 mt-1">{text.checkEligibilityDesc[language]}</p>
                </div>
            </div>
        </div>
        
        <h3 className="text-lg font-bold text-gray-700 mb-4 px-2">{text.browseSchemes[language]}</h3>
        
        {/* Search and Filter */}
        <div className="sticky top-16 bg-orange-50/95 py-2 z-10 backdrop-blur-sm">
             <div className="mb-4">
                <input
                  type="text"
                  placeholder={text.searchPlaceholder[language]}
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-500"
                />
            </div>
            <div className="overflow-x-auto pb-2">
                <div className="flex space-x-2">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors whitespace-nowrap ${selectedCategory === cat ? 'bg-orange-600 text-white' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-100'}`}
                        >
                            {cat === 'All' ? text.categoryAll[language] : cat}
                        </button>
                    ))}
                </div>
            </div>
        </div>
        
        {isLoading ? (
            <div className="text-center py-10 text-gray-500">{text.loading[language]}</div>
        ) : (
            <div className="space-y-4 mt-2">
              {filteredSchemes.length === 0 ? (
                  <div className="text-center py-10 text-gray-500">{text.noSchemesFound[language]}</div>
              ) : (
                  filteredSchemes.map((scheme, index) => (
                    <div key={scheme.id} className="bg-white rounded-lg shadow p-4 border border-gray-100 animate-slide-in-up" style={{ animationDelay: `${index*20}ms`}}>
                        <h3 className="font-bold text-gray-800">{language === 'en' ? scheme.name_en : scheme.name_mr}</h3>
                        <p className="text-sm text-gray-600 mt-1">{language === 'en' ? scheme.benefits_en : scheme.benefits_mr}</p>
                    </div>
                  ))
              )}
            </div>
        )}
    </div>
  );
};

export default SchemesScreen;
