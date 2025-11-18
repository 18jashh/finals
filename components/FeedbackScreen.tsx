import React, { useState } from 'react';
import { Language, Page, FeedbackEntry } from '../types';
import { MOCK_FEEDBACK } from '../constants';

interface StarIconProps {
  filled: boolean;
  size?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

const StarIcon: React.FC<StarIconProps> = ({ filled, onClick, onMouseEnter, onMouseLeave, size = 'w-10 h-10' }) => (
  <button
    type="button"
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className={`p-1 transition-transform duration-200 transform ${onClick ? 'hover:scale-110 focus:outline-none' : ''}`}
    aria-label={filled ? 'Filled star' : 'Empty star'}
    disabled={!onClick}
  >
    <svg 
      className={`${size} ${filled ? 'text-yellow-400' : 'text-gray-300'} ${onClick ? 'cursor-pointer' : ''}`}
      fill="currentColor" 
      viewBox="0 0 20 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  </button>
);

const FeedbackScreen: React.FC<{ language: Language; navigate: (page: Page) => void; }> = ({ language }) => {
  const [view, setView] = useState<'submit' | 'view'>('submit');
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const text = {
    title: { en: 'Submit Feedback', mr: 'अभिप्राय सादर करा' },
    ratingLabel: { en: 'How was your experience?', mr: 'तुमचा अनुभव कसा होता?' },
    commentLabel: { en: 'Any comments or suggestions?', mr: 'काही सूचना किंवा अभिप्राय?' },
    commentPlaceholder: { en: 'Tell us how we can improve...', mr: 'आम्ही कसे सुधारू शकतो ते सांगा...' },
    submit: { en: 'Submit Feedback', mr: 'अभिप्राय सादर करा' },
    successTitle: { en: 'Thank you!', mr: 'धन्यवाद!' },
    successMessage: { en: 'Your feedback has been submitted successfully.', mr: 'तुमचा अभिप्राय यशस्वीरित्या सादर झाला आहे.' },
    submitAnother: { en: 'Submit another feedback', mr: 'नवीन अभिप्राय द्या' },
    submitTab: { en: 'Submit Feedback', mr: 'अभिप्राय द्या' },
    viewTab: { en: 'View Feedback', mr: 'अभिप्राय पहा' },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setSubmitted(true);
  };
  
  const handleReset = () => {
      setRating(0);
      setHoverRating(0);
      setComment('');
      setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="p-8 text-center flex flex-col items-center justify-center h-[calc(100vh-8rem)]">
         <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-fade-scale-in">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 animate-slide-in-up" style={{ animationDelay: '0.2s' }}>{text.successTitle[language]}</h2>
        <p className="text-gray-600 mt-2 animate-slide-in-up" style={{ animationDelay: '0.3s' }}>{text.successMessage[language]}</p>
        <button onClick={handleReset} className="mt-6 bg-orange-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-orange-700 transition-colors animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
            {text.submitAnother[language]}
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 animate-fade-in">
      <div className="flex mb-4 border-b">
        <button onClick={() => setView('submit')} className={`flex-1 py-2 font-semibold ${view === 'submit' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`}>{text.submitTab[language]}</button>
        <button onClick={() => setView('view')} className={`flex-1 py-2 font-semibold ${view === 'view' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`}>{text.viewTab[language]}</button>
      </div>
      
      {view === 'submit' && (
        <form onSubmit={handleSubmit} className="space-y-8 pt-4">
          <div>
            <label className="block text-center text-lg font-semibold text-gray-700 mb-4">{text.ratingLabel[language]}</label>
            <div className="flex justify-center space-x-1 sm:space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  filled={(hoverRating || rating) >= star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                />
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="comment" className="block text-md font-medium text-gray-700 mb-2">{text.commentLabel[language]}</label>
            <textarea
              id="comment"
              rows={5}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={text.commentPlaceholder[language]}
              className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>

          <button
            type="submit"
            disabled={rating === 0}
            className="w-full bg-orange-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-orange-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {text.submit[language]}
          </button>
        </form>
      )}

      {view === 'view' && (
        <div className="space-y-4 pt-4">
          {MOCK_FEEDBACK.map((fb: FeedbackEntry) => (
            <div key={fb.id} className="bg-white p-4 rounded-lg shadow border border-gray-100">
              <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-gray-800">{fb.name}</h4>
                    <p className="text-xs text-gray-500">{fb.date}</p>
                  </div>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map(star => (
                      <StarIcon key={star} filled={fb.rating >= star} size="w-5 h-5" />
                    ))}
                  </div>
              </div>
              <p className="text-gray-700 mt-3 text-sm">{fb.comment[language]}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default FeedbackScreen;