
import React from 'react';
import { Feature, Language, Page } from '../types';

interface FeatureCardProps {
  feature: Feature;
  language: Language;
  navigate: (page: Page) => void;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature, language, navigate }) => {
  const { Icon } = { Icon: feature.icon };
  return (
    <div
      onClick={() => navigate(feature.id)}
      className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center justify-center text-center cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-200 h-40"
    >
      <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-2">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-sm font-bold text-gray-800">{feature.title[language]}</h3>
      <p className="text-xs text-gray-500 mt-1">{feature.description[language]}</p>
    </div>
  );
};

export default FeatureCard;
