
import React, { useState } from 'react';
import { Language, Page, DevelopmentWork } from '../types';
import { MOCK_DEV_WORKS } from '../constants';

interface DevelopmentProps {
  language: Language;
  navigate: (page: Page) => void;
}

const DevelopmentWorkCard: React.FC<{ work: DevelopmentWork; language: Language }> = ({ work, language }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
        <img src={work.image} alt={work.title[language]} className="w-full h-40 object-cover"/>
        <div className="p-4">
            <h3 className="font-bold text-lg text-gray-800 mb-2">{work.title[language]}</h3>
            <p className="text-sm text-gray-600 mb-4">{work.description[language]}</p>
            <div className="text-xs text-gray-500 space-y-2 mb-4">
                <p><strong>{language === 'en' ? 'Budget' : 'बजेट'}:</strong> {work.budget}</p>
                <p><strong>{language === 'en' ? 'Timeline' : 'कालावधी'}:</strong> {work.timeline[language]}</p>
            </div>
            {work.type === 'Ongoing' && (
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">{language === 'en' ? 'Progress' : 'प्रगती'}</span>
                        <span className="text-sm font-medium text-orange-600">{work.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: `${work.progress}%` }}></div>
                    </div>
                </div>
            )}
        </div>
    </div>
);

const DevelopmentScreen: React.FC<DevelopmentProps> = ({ language }) => {
  const [tab, setTab] = useState<'Ongoing' | 'Completed'>('Ongoing');

  const ongoingWorks = MOCK_DEV_WORKS.filter(w => w.type === 'Ongoing');
  const completedWorks = MOCK_DEV_WORKS.filter(w => w.type === 'Completed');

  return (
    <div className="p-4">
      <div className="flex mb-4 border-b">
        <button onClick={() => setTab('Ongoing')} className={`flex-1 py-2 font-semibold ${tab === 'Ongoing' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`}>{language === 'en' ? 'Ongoing' : 'चालू'}</button>
        <button onClick={() => setTab('Completed')} className={`flex-1 py-2 font-semibold ${tab === 'Completed' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`}>{language === 'en' ? 'Completed' : 'पूर्ण'}</button>
      </div>
      <div>
        {(tab === 'Ongoing' ? ongoingWorks : completedWorks).map(work => (
          <DevelopmentWorkCard key={work.id} work={work} language={language} />
        ))}
      </div>
    </div>
  );
};

export default DevelopmentScreen;
