import React, { useState, useRef, useEffect, ReactNode } from 'react';
import { Language, Page, ChatMessage, User, VoterQnaPair } from '../types';
import { VOTER_GUIDE_QNA } from '../constants';

interface VoterGuideProps {
  language: Language;
  navigate: (page: Page) => void;
  user: User | null;
}

const TypingIndicator = () => (
    <div className="flex items-center space-x-1">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
    </div>
);

const VoterGuideBot: React.FC<VoterGuideProps> = ({ language, user }) => {
  const [history, setHistory] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<{ awaiting: 'age_confirmation', qna: VoterQnaPair } | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const fallbackMessage = {
    en: "Sorry, please clarify your question. Are you asking about voter registration, polling stations, or documents?",
    mr: "माफ करा, कृपया तुमचा प्रश्न स्पष्ट करा. तुम्ही मतदार नोंदणी, मतदान केंद्र, किंवा कागदपत्रांविषयी विचारत आहात का?"
  };

  const quickReplies = VOTER_GUIDE_QNA.slice(0, 4);

  useEffect(() => {
    const userName = user?.name.split(' ')[0] || null;
    const greeting = {
        en: `Hello ${userName || 'there'}! I am here to help you with the voter process. How can I assist?`,
        mr: `नमस्कार ${userName || ''}! मी तुम्हाला मतदार प्रक्रियेत मदत करण्यासाठी येथे आहे. मी कशी मदत करू शकेन?`
    };

    setHistory([{
        sender: 'bot',
        text: greeting,
        options: quickReplies.map(qr => ({ key: qr.keywords[0], text: qr.question }))
    }]);
  }, [user]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, isTyping]);
  
  const renderTextWithLinks = (text: string): ReactNode => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) =>
      urlRegex.test(part) ? (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-800">
          {part}
        </a>
      ) : (
        part
      )
    );
  };

  const detectLanguage = (text: string): Language => {
    const marathiRegex = /[\u0900-\u097F]/;
    return marathiRegex.test(text) ? 'mr' : 'en';
  };

  const findAnswer = (query: string): VoterQnaPair | null => {
    const lowerQuery = query.toLowerCase();
    for (const qna of VOTER_GUIDE_QNA) {
        if (qna.keywords.some(keyword => lowerQuery.includes(keyword))) {
            return qna;
        }
    }
    return null;
  };
  
  const handleSend = (text: string, lang: Language, textObject?: { en: string; mr: string }) => {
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
          let botResponse: ChatMessage;
          let isEndOfTurn = true;

          if (conversationContext?.awaiting === 'age_confirmation') {
              const affirmative = text.toLowerCase().includes('yes') || text.includes('हो');
              if (affirmative) {
                  botResponse = { sender: 'bot', text: conversationContext.qna.answer };
              } else {
                  botResponse = { sender: 'bot', text: { en: 'You must be 18 or older to register. Please check back once you are eligible.', mr: 'नोंदणीसाठी तुमचे वय १८ किंवा त्याहून अधिक असणे आवश्यक आहे. तुम्ही पात्र झाल्यावर कृपया पुन्हा तपासा.' } };
              }
              setConversationContext(null);
          } else {
              const matchedQna = findAnswer(text);
              if (matchedQna) {
                  if (matchedQna.isFollowUp && matchedQna.followUpQuestion) {
                      setConversationContext({ awaiting: 'age_confirmation', qna: matchedQna });
                      botResponse = { sender: 'bot', text: matchedQna.followUpQuestion };
                      isEndOfTurn = false;
                  } else {
                      botResponse = { sender: 'bot', text: matchedQna.answer };
                  }
              } else {
                  botResponse = { sender: 'bot', text: fallbackMessage };
              }
          }
          
          if (isEndOfTurn) {
              botResponse.options = quickReplies.map(qr => ({
                  key: `${qr.keywords[0]}_${Date.now()}`,
                  text: qr.question
              }));
          }
          
          setHistory(prev => [...prev, botResponse]);
          setIsTyping(false);
      }, 1200);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    const detectedLang = detectLanguage(userInput);
    handleSend(userInput, detectedLang);
  };

  const handleOptionClick = (question: { en: string; mr: string }) => {
    const text = question[language];
    handleSend(text, language, question);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] bg-gray-50">
      <div className="flex-grow p-4 overflow-y-auto space-y-4">
        {history.map((msg, index) => (
          <div key={index}>
            <div className={`flex items-end gap-2 ${msg.sender === 'bot' ? 'justify-start' : 'justify-end'}`}>
              {msg.sender === 'bot' && (
                 <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">V</div>
              )}
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl shadow ${msg.sender === 'bot' ? 'bg-white text-gray-800 rounded-bl-none' : 'bg-orange-500 text-white rounded-br-none'}`}>
                <div className="whitespace-pre-wrap">{renderTextWithLinks(msg.text[language])}</div>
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
               <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">V</div>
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
              <button type="submit" disabled={!userInput.trim() || isTyping} className="p-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
              </button>
          </div>
      </form>
    </div>
  );
};

export default VoterGuideBot;
