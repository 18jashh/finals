import React from 'react';
import { Language, Page, Testimonial } from '../types';

interface TestimonialsScreenProps {
  language: Language;
  navigate: (page: Page) => void;
  testimonials: Testimonial[];
}

const TestimonialsScreen: React.FC<TestimonialsScreenProps> = ({ language, testimonials }) => {
  return (
    <div className="p-4 bg-gray-50 min-h-[calc(100vh-8rem)]">
      <div className="space-y-6">
        {testimonials.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <p>{language === 'en' ? 'No testimonials yet.' : 'अद्याप कोणतीही प्रशंसापत्रे नाहीत.'}</p>
          </div>
        )}
        {testimonials.map((testimonial, index) => (
          <div 
            key={testimonial.id} 
            className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 opacity-0 animate-slide-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start space-x-4">
              <img src={testimonial.photo} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-4 border-orange-100" />
              <div>
                <h3 className="font-bold text-lg text-gray-800">{testimonial.name}</h3>
                <p className="text-sm text-gray-500">{testimonial.ward[language]}</p>
              </div>
            </div>
            <blockquote className="text-gray-700 italic mt-4 relative pl-6 border-l-4 border-orange-100 py-2">
              <p>{testimonial.quote[language]}</p>
            </blockquote>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsScreen;