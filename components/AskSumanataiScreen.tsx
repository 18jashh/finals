import React, { useState, useRef, useEffect } from 'react';
import { Language, Page, ChatMessage, QnaPair } from '../types';
import { PRAVIN_TIDME_QNA } from '../constants';

interface AskPravinTidmeProps {
  language: Language;
  navigate: (page: Page) => void;
}

const TypingIndicator = () => (
    <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-orange-300 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-orange-300 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-orange-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
    </div>
);

const AskPravinTidmeScreen: React.FC<AskPravinTidmeProps> = ({ language }) => {
    const chatEndRef = useRef<HTMLDivElement>(null);
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const initialMessage = {
        en: 'Hello! How can I help you today? You can tap on a question below or type your own.',
        mr: 'नमस्कार! मी आज तुमची कशी मदत करू शकते? तुम्ही खालील प्रश्नांपैकी एकावर टॅप करू शकता किंवा तुमचा स्वतःचा प्रश्न टाइप करू शकता.'
    };
    
    const fallbackMessage = {
        en: "Your question has been recorded. Our team will respond soon.",
        mr: "आपला प्रश्न नोंदवला गेला आहे. आमची टीम लवकरच उत्तर देईल."
    };

    useEffect(() => {
        setHistory([{
            sender: 'bot',
            text: initialMessage,
            options: PRAVIN_TIDME_QNA.map((item, index) => ({
                key: `qna_${index}`,
                text: item.question
            }))
        }]);
    }, []);
    
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [history, isTyping]);
    
    const findAnswer = (query: string): QnaPair | null => {
        const lowerQuery = query.toLowerCase();
        for (const qna of PRAVIN_TIDME_QNA) {
            if (qna.keywords.some(keyword => lowerQuery.includes(keyword))) {
                return qna;
            }
        }
        return null;
    }

    const handleSend = (text: string, textObject?: { en: string; mr: string }) => {
        const userMessage: ChatMessage = { sender: 'user', text: textObject || { en: text, mr: text } };
        
        setHistory(prev => {
            const lastMsg = prev[prev.length - 1];
            if (lastMsg?.sender === 'bot' && lastMsg.options) {
                const { options, ...rest } = lastMsg;
                return [...prev.slice(0, -1), rest, userMessage];
            }
            return [...prev, userMessage];
        });
        
        setUserInput('');
        setIsTyping(true);

        setTimeout(() => {
            const matchedQna = findAnswer(text);
            const botResponse: ChatMessage = {
                sender: 'bot',
                text: matchedQna ? matchedQna.answer : fallbackMessage,
                options: PRAVIN_TIDME_QNA.map((item, index) => ({
                    key: `qna_${index}_${Date.now()}`,
                    text: item.question
                }))
            };
            setHistory(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 800);
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim()) return;
        handleSend(userInput);
    };

    const handleOptionClick = (question: { en: string; mr: string }) => {
        handleSend(question[language], question);
    };

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] bg-gray-50">
            <div className="flex-grow p-4 overflow-y-auto space-y-4">
                {history.map((msg, index) => (
                    <div key={index}>
                      <div className={`flex items-end gap-2 ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
                          {msg.sender === 'bot' && (
                              <img src="https://picsum.photos/seed/pravin/40" alt="Pravin" className="w-8 h-8 rounded-full" />
                          )}
                          <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl shadow ${msg.sender === 'bot' ? 'bg-white text-gray-800 rounded-bl-none' : 'bg-orange-500 text-white rounded-br-none'}`}>
                              <p className="whitespace-pre-wrap">{msg.text[language]}</p>
                          </div>
                      </div>
                      
                      {msg.options && (
                          <>
                              <div className="py-3">
                                  <div className="border-t border-gray-200"></div>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                  {msg.options.map(option => (
                                      <button 
                                          key={option.key} 
                                          onClick={() => handleOptionClick(option.text)}
                                          className="px-2.5 py-1 bg-white border border-orange-300 text-orange-700 text-xs font-semibold rounded-full hover:bg-orange-50 transition-colors"
                                      >
                                          {option.text[language]}
                                      </button>
                                  ))}
                              </div>
                          </>
                      )}
                    </div>
                ))}
                
                {isTyping && (
                     <div className="flex items-end gap-2 justify-start">
                        <img src="https://picsum.photos/seed/pravin/40" alt="Pravin" className="w-8 h-8 rounded-full" />
                        <div className="max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow bg-white text-gray-800 rounded-bl-none">
                           <TypingIndicator />
                        </div>
                    </div>
                )}
                <div ref={chatEndRef} />
            </div>

            <form onSubmit={handleFormSubmit} className="p-2 bg-white border-t">
                <div className="flex items-center space-x-2">
                    <input
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder={language === 'en' ? "Type your question..." : "तुमचा प्रश्न टाइप करा..."}
                        className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-orange-500 focus:border-orange-500"
                    />
                    <button type="submit" disabled={!userInput.trim()} className="p-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AskPravinTidmeScreen;