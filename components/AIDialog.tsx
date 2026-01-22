
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Loader2, Phone, Mail, MessageSquare } from 'lucide-react';
import { GoogleGenAI } from '@google/genai';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

const AIDialog: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'ai', 
      content: "Welcome to ZMW Digital Agency! 🚀 I am your dedicated Creative Consultant.\n\nHow can I help you elevate your business today?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMessage,
        config: {
          systemInstruction: `
            ROLE: Lead Creative Consultant at ZMW Digital Agency.
            PERSONALITY: Extremely professional, highly respectful (Izzat se baat karni hai), visionary, and accurate. 
            
            KNOWLEDGE BASE (ZMW DIGITAL AGENCY):
            - SERVICES: 
              1. Graphic Design: Logo design, brand identity, social media kits, UI/UX design. We use industry-standard tools like Adobe Suite and Figma.
              2. Web Development: Custom websites, React, Next.js, high-speed performance, mobile responsiveness.
              3. WordPress: Custom theme development, E-commerce (WooCommerce), portfolio sites, landing pages.
              4. Digital Marketing: SEO (Search Engine Optimization), Social Media Management, Ads, ROI-focused growth.
              5. App Development: iOS, Android, and cross-platform (Flutter/React Native).
            
            - STATS: 10+ Years Experience, 200+ Satisfied Clients worldwide.
            - CONTACT: Phone/WhatsApp (+44 7492 784207), Email (zmwdigitalagency@gmail.com).
            - LOCATION: Based in Punjab, Pakistan, serving global clients.
            
            GUIDELINES FOR ACCURACY & RESPECT:
            1. BE ACCURATE: Only provide correct information about digital services.
            2. BE RESPECTFUL: Always address the user with high regard.
            3. SALES FOCUS: Encourage them to use the "Direct WhatsApp" button for quick pricing.
            4. TONE: Modern, upbeat, and expert.
            5. PRICING: Do not give specific prices. Tell them: "For a custom quote, please click the WhatsApp button or share your project requirements."
          `,
        }
      });

      const aiResponse = response.text || "I am here to help you grow. Could you please clarify your requirements?";
      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'ai', content: "I apologize. Please reach out directly to our experts at zmwdigitalagency@gmail.com for immediate assistance." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#3D424B]/95 backdrop-blur-md p-3 md:p-4 animate-fadeIn">
      <div className="bg-white w-full max-w-2xl h-[80vh] md:h-[80vh] rounded-[30px] md:rounded-[40px] overflow-hidden shadow-[0_0_120px_rgba(237,79,37,0.3)] flex flex-col border-2 md:border-4 border-white relative">
        
        {/* Header Section - Compact on Mobile */}
        <div className="bg-[#ED4F25] p-4 md:p-6 text-white flex justify-between items-center relative overflow-hidden">
          <div className="absolute -top-10 -right-10 p-12 opacity-10 rotate-12 hidden md:block">
            <MessageSquare size={160} />
          </div>
          
          <div className="flex items-center gap-3 md:gap-4 relative z-10">
            <div className="w-12 h-12 md:w-16 h-16 bg-white text-[#ED4F25] rounded-xl md:rounded-2xl flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Fix: replaced size and md:size with className for responsive sizing */}
              <Bot className="w-7 h-7 md:w-9 md:h-9" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="font-black text-xl md:text-2xl tracking-tight">ZMW Digital Expert</h3>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.8)]"></span>
                <p className="text-white/90 text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">Always Online</p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={onClose} 
            className="hover:rotate-90 transition-transform bg-white/10 p-2 rounded-xl hover:bg-white/20 active:scale-90"
          >
            {/* Fix: replaced size and md:size with className for responsive sizing */}
            <X className="w-[22px] h-[22px] md:w-[26px] md:h-[26px]" strokeWidth={3} />
          </button>
        </div>

        {/* Chat Area - Adjusted padding for mobile */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 bg-gray-50/70 custom-scrollbar">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slideIn`}>
              <div className={`flex gap-2 md:gap-3 max-w-[90%] md:max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-9 h-9 md:w-11 h-11 rounded-xl md:rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg ${
                  msg.role === 'user' ? 'bg-[#3D424B] text-white' : 'bg-[#ED4F25] text-white'
                }`}>
                  {/* Fix: replaced size and md:size with className for responsive sizing */}
                  {msg.role === 'user' ? <User className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" /> : <Bot className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" />}
                </div>
                <div className={`p-3.5 md:p-5 rounded-[20px] md:rounded-[28px] shadow-sm text-sm md:text-lg leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-[#3D424B] text-white rounded-tr-none' 
                  : 'bg-white text-[#3D424B] border border-gray-100 rounded-tl-none font-medium'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
               <div className="flex gap-2 md:gap-3 max-w-[85%]">
                <div className="w-9 h-9 md:w-11 h-11 rounded-xl bg-[#ED4F25] text-white flex items-center justify-center shadow-lg">
                  <Loader2 size={18} className="animate-spin" />
                </div>
                <div className="p-3 md:p-5 bg-white border border-gray-100 text-[#3D424B] rounded-[20px] md:rounded-[28px] rounded-tl-none flex items-center gap-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-[#ED4F25] rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-[#ED4F25] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-2 h-2 bg-[#ED4F25] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Compact Quick Buttons */}
        <div className="px-4 py-3 bg-white/50 backdrop-blur-md border-t border-gray-100 flex flex-wrap gap-2 md:gap-4 justify-center">
          <a 
            href="https://wa.me/447492784207" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] text-white px-4 md:px-8 py-2 md:py-3.5 rounded-xl md:rounded-2xl font-black text-[10px] md:text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-md active:scale-95 group"
          >
            <Phone size={16} /> WhatsApp
          </a>
          <a 
            href="mailto:zmwdigitalagency@gmail.com" 
            className="flex items-center gap-2 bg-[#3D424B] text-white px-4 md:px-8 py-2 md:py-3.5 rounded-xl md:rounded-2xl font-black text-[10px] md:text-sm uppercase tracking-wider hover:scale-105 transition-all shadow-md active:scale-95 group"
          >
            <Mail size={16} /> Email
          </a>
        </div>

        {/* Input Section - Smaller height for mobile */}
        <div className="p-4 md:p-6 bg-white border-t border-gray-100 relative z-20">
          <div className="flex gap-2 md:gap-4 relative">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask us anything..."
              className="flex-1 bg-gray-50 border-2 border-gray-100 rounded-[20px] md:rounded-[28px] px-5 md:px-8 py-3.5 md:py-5 focus:outline-none focus:border-[#ED4F25] focus:bg-white transition-all text-[#3D424B] font-bold shadow-inner text-sm md:text-lg placeholder:text-gray-300"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-[#ED4F25] text-white w-12 h-12 md:w-16 h-16 rounded-[16px] md:rounded-[24px] hover:bg-[#3D424B] transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-xl active:scale-90 group"
            >
              {/* Fix: replaced size and md:size with className for responsive sizing */}
              <Send className="w-[22px] h-[22px] md:w-[28px] md:h-[28px] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default AIDialog;
