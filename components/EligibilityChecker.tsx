import React, { useState } from 'react';
import { Language, EligibilityFormData, SchemeData, EligibilityCheckSubmission } from '../types';
import { checkAllSchemes } from '../services/schemeService';
import { generateEligibilityPdf } from '../services/pdf/pdfGenerator';

interface EligibilityCheckerProps {
  language: Language;
  onBack: () => void;
  allSchemes: SchemeData[];
  onNewSubmission: (submission: Omit<EligibilityCheckSubmission, 'id' | 'checkedAt'>) => void;
}

const EligibilityChecker: React.FC<EligibilityCheckerProps> = ({ language, onBack, allSchemes, onNewSubmission }) => {
  const [formData, setFormData] = useState<EligibilityFormData>({
    name: '',
    age: '',
    gender: 'male',
    income: '',
    category: 'General',
    is_disabled: false,
    is_student: false,
    is_farmer: false,
    has_bpl_card: false,
    family_members: '',
    housing_status: 'rented',
    education: '10th',
    location: 'urban',
    employment_status: 'unemployed',
    marital_status: 'single',
    ration_card_type: 'none',
  });
  const [results, setResults] = useState<{ eligible: SchemeData[], ineligible: SchemeData[] } | null>(null);
  const [reasons, setReasons] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const text = {
    title: { en: 'Scheme Eligibility Checker', mr: 'योजना पात्रता तपासक' },
    back: { en: 'Back to Schemes List', mr: 'योजनांच्या यादीवर परत जा' },
    checkEligibility: { en: 'Check My Eligibility', mr: 'माझी पात्रता तपासा' },
    processing: { en: 'Checking...', mr: 'तपासत आहे...' },
    // Form Labels
    fullName: { en: 'Full Name', mr: 'पूर्ण नाव' },
    age: { en: 'Age', mr: 'वय' },
    gender: { en: 'Gender', mr: 'लिंग' },
    male: { en: 'Male', mr: 'पुरुष' },
    female: { en: 'Female', mr: 'स्त्री' },
    other: { en: 'Other', mr: 'इतर' },
    annualIncome: { en: 'Annual Family Income (₹)', mr: 'वार्षिक कौटुंबिक उत्पन्न (₹)' },
    category: { en: 'Social Category', mr: 'सामाजिक श्रेणी' },
    location: { en: 'Location', mr: 'स्थान' },
    urban: { en: 'Urban', mr: 'शहरी' },
    rural: { en: 'Rural', mr: 'ग्रामीण' },
    housing: { en: 'Housing Status', mr: 'घराची स्थिती' },
    own: { en: 'Own Pucca House', mr: 'स्वतःचे पक्के घर' },
    rented: { en: 'Rented', mr: 'भाड्याचे' },
    kutcha: { en: 'Kutcha House', mr: 'कच्चे घर' },
    is_farmer: { en: 'Are you a farmer?', mr: 'तुम्ही शेतकरी आहात का?' },
    is_student: { en: 'Are you a student?', mr: 'तुम्ही विद्यार्थी आहात का?' },
    is_disabled: { en: 'Are you differently-abled?', mr: 'तुम्ही दिव्यांग आहात का?' },
    marital_status: { en: 'Marital Status', mr: 'वैवाहिक स्थिती' },
    single: { en: 'Single', mr: 'अविवाहित' },
    married: { en: 'Married', mr: 'विवाहित' },
    widow: { en: 'Widow', mr: 'विधवा' },
    divorced: { en: 'Divorced', mr: 'घटस्फोटित' },
    ration_card_type: { en: 'Ration Card Type', mr: 'रेशन कार्ड प्रकार' },
    apl: { en: 'APL (Above Poverty Line)', mr: 'एपीएल (दारिद्र्य रेषेवरील)'},
    bpl: { en: 'BPL (Below Poverty Line)', mr: 'बीपीएल (दारिद्र्य रेषेखालील)'},
    aay: { en: 'AAY (Antyodaya Anna Yojana)', mr: 'एएवाय (अंत्योदय अन्न योजना)'},
    none: { en: 'None', mr: 'नाही' },
    yes: { en: 'Yes', mr: 'होय' },
    no: { en: 'No', mr: 'नाही' },
    // Results
    resultsTitle: { en: 'Your Eligibility Report', mr: 'तुमचा पात्रता अहवाल' },
    eligibleSchemes: { en: 'Eligible Schemes', mr: 'पात्र योजना' },
    ineligibleSchemes: { en: 'Not Eligible Schemes', mr: 'अपात्र योजना' },
    reason: { en: 'Reason', mr: 'कारण' },
    checkAgain: { en: 'Check Again', mr: 'पुन्हा तपासा' },
    downloadSummary: { en: 'Download PDF Report', mr: 'पीडीएफ अहवाल डाउनलोड करा' },
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    let finalValue: string | number | boolean = value;
    if (type === 'checkbox') {
        finalValue = (e.target as HTMLInputElement).checked;
    } else if (name === 'age' || name === 'income' || name === 'family_members') {
        finalValue = value === '' ? '' : parseInt(value, 10);
    } else if (name === 'is_disabled' || name === 'is_student' || name === 'is_farmer') {
        finalValue = value === 'true';
    }
    setFormData(prev => ({ ...prev, [name]: finalValue }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate processing time for large list
    setTimeout(() => {
        const { eligible, ineligible, reasons } = checkAllSchemes(formData, allSchemes, language);
        
        setReasons(reasons);
        setResults({ eligible, ineligible });
        setIsProcessing(false);
        
        // Log submission for admin panel
        onNewSubmission({ formData, eligibleSchemes: eligible });
    }, 500);
  };

  const downloadSummary = () => {
    if (results) {
        generateEligibilityPdf(formData, { eligible: results.eligible }, reasons, language);
    }
  };

  if (results) {
    return (
      <div className="p-4 animate-fade-in">
        <h2 className="text-xl font-bold text-gray-800 mb-4">{text.resultsTitle[language]}</h2>
        
        <section className="mb-6">
          <h3 className="text-lg font-semibold text-green-700 mb-3">{text.eligibleSchemes[language]} ({results.eligible.length})</h3>
          <div className="space-y-3">
            {results.eligible.length === 0 ? <p className="text-gray-500 text-sm">{language === 'en' ? 'No schemes matched your profile.' : 'तुमच्या प्रोफाइलशी कोणतीही योजना जुळली नाही.'}</p> : null}
            {results.eligible.map(scheme => (
              <div key={scheme.id} className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="font-bold text-green-800">{language === 'en' ? scheme.name_en : scheme.name_mr}</p>
                <p className="text-sm text-green-700 mt-1"><span className="font-semibold">{text.reason[language]}:</span> {reasons[scheme.id]}</p>
              </div>
            ))}
          </div>
        </section>

        <button onClick={downloadSummary} className="w-full mt-8 bg-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          <span>{text.downloadSummary[language]}</span>
        </button>
        <button onClick={() => setResults(null)} className="w-full mt-2 bg-orange-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors">
          {text.checkAgain[language]}
        </button>
      </div>
    );
  }

  const renderSelect = (name: keyof EligibilityFormData, label: string, options: {value: string, label: string}[]) => (
      <div>
          <label className="block text-sm font-medium text-gray-700">{label}</label>
          <select name={name} value={String(formData[name])} onChange={handleInputChange} className="mt-1 block w-full pl-3 pr-10 py-2.5 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md shadow-sm">
              {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
          </select>
      </div>
  );

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">{text.title[language]}</h2>
        <button onClick={onBack} className="text-sm text-orange-600 hover:underline">{text.back[language]}</button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">{text.fullName[language]}</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">{text.age[language]}</label>
                <input type="number" name="age" value={formData.age} onChange={handleInputChange} required className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"/>
            </div>
            {renderSelect('gender', text.gender[language], [{value: 'male', label: text.male[language]}, {value: 'female', label: text.female[language]}, {value: 'other', label: text.other[language]}])}
            <div>
                <label className="block text-sm font-medium text-gray-700">{text.annualIncome[language]}</label>
                <input type="number" name="income" value={formData.income} onChange={handleInputChange} required placeholder="e.g., 150000" className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm"/>
            </div>
            {renderSelect('category', text.category[language], ['General', 'OBC', 'SC', 'ST', 'NT', 'SBC', 'EWS'].map(c => ({value: c, label: c})))}
            {renderSelect('location', text.location[language], [{value: 'urban', label: text.urban[language]}, {value: 'rural', label: text.rural[language]}])}
            {renderSelect('housing_status', text.housing[language], [{value: 'own', label: text.own[language]}, {value: 'rented', label: text.rented[language]}, {value: 'kutcha', label: text.kutcha[language]}])}
            {renderSelect('marital_status', text.marital_status[language], [{value: 'single', label: text.single[language]}, {value: 'married', label: text.married[language]}, {value: 'widow', label: text.widow[language]}, {value: 'divorced', label: text.divorced[language]}])}
            {renderSelect('ration_card_type', text.ration_card_type[language], [{value: 'apl', label: text.apl[language]}, {value: 'bpl', label: text.bpl[language]}, {value: 'aay', label: text.aay[language]}, {value: 'none', label: text.none[language]}])}
            {renderSelect('is_farmer', text.is_farmer[language], [{value: 'true', label: text.yes[language]}, {value: 'false', label: text.no[language]}])}
            {renderSelect('is_student', text.is_student[language], [{value: 'true', label: text.yes[language]}, {value: 'false', label: text.no[language]}])}
            {renderSelect('is_disabled', text.is_disabled[language], [{value: 'true', label: text.yes[language]}, {value: 'false', label: text.no[language]}])}
        </div>
        <button type="submit" disabled={isProcessing} className="w-full bg-orange-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-orange-700 transition-colors disabled:bg-gray-400">
            {isProcessing ? text.processing[language] : text.checkEligibility[language]}
        </button>
      </form>
    </div>
  );
};

export default EligibilityChecker;