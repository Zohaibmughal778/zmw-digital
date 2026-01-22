
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import StrategySection from './components/StrategySection';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Team from './components/Team';
import CTASection from './components/CTASection';
import Testimonials from './components/Testimonials';
import ContactNow from './components/ContactNow';
import Contact from './components/Contact';
import AboutUsPage from './components/AboutUsPage';
import TeamPage from './components/TeamPage';
import Footer from './components/Footer';
import { MessageCircle, X } from 'lucide-react';

// Global declaration for Tawk.to API
declare global {
  interface Window {
    Tawk_API?: any;
    Tawk_LoadStart?: any;
  }
}

const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showFloatingChat, setShowFloatingChat] = useState(false);
  const [activeBubbles, setActiveBubbles] = useState<number>(0);
  const [hideBubbles, setHideBubbles] = useState(false);

  // Dynamic Title & Scroll Management
  useEffect(() => {
    const path = window.location.pathname.toLowerCase().replace(/\/$/, "");
    
    if (path.endsWith('/about')) document.title = "About Us | ZMW Digital Agency";
    else if (path.endsWith('/team')) document.title = "Our Team | ZMW Digital Agency";
    else if (path.endsWith('/contact') || path.endsWith('/contact-now')) document.title = "Contact Us | ZMW Digital Agency";
    else document.title = "ZMW Digital Agency | Creative Solutions";
    
    if (window.location.hash) {
      setTimeout(() => {
        const section = document.querySelector(window.location.hash);
        if (section) section.scrollIntoView({ behavior: 'auto' });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  useEffect(() => {
    // Global Scroll Progress & Chat Button Visibility
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
      
      // Show chat button after scrolling 300px
      if (window.scrollY > 300 && !showFloatingChat) {
        setShowFloatingChat(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showFloatingChat]);

  // Trigger bubbles when the floating chat button becomes visible
  useEffect(() => {
    if (showFloatingChat) {
      const timers = [
        setTimeout(() => setActiveBubbles(1), 800),
        setTimeout(() => setActiveBubbles(2), 2000),
        setTimeout(() => setActiveBubbles(3), 3500),
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [showFloatingChat]);

  // Intersection Observer for VIP Reveal Animations
  useEffect(() => {
    const revealCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    };

    const observer = new IntersectionObserver(revealCallback, {
      threshold: 0, // Trigger immediately when visible
      rootMargin: "0px" // Remove delay margin
    });

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenChat = () => {
    setHideBubbles(true);
    // Priority: Maximize Tawk.to widget if it exists
    if (window.Tawk_API && window.Tawk_API.maximize) {
      window.Tawk_API.maximize();
    } else {
      // Fallback: Scroll to contact section if widget is still loading
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const autoMessages = [
    "Hi! 👋",
    "How may I help you?",
    "I'm online to assist you! 🚀"
  ];

  const renderPage = () => {
    const path = window.location.pathname.toLowerCase().replace(/\/$/, "");

    if (path.endsWith('/contact') || path.endsWith('/contact-now')) {
      return (
        <div className="reveal">
          <ContactNow />
        </div>
      );
    }
    if (path.endsWith('/about')) {
      return (
        <div className="reveal">
          <AboutUsPage />
        </div>
      );
    }
    if (path.endsWith('/team')) {
      return (
        <div className="reveal">
          <TeamPage />
        </div>
      );
    }
    return (
      <main>
        <Hero onOpenAI={handleOpenChat} />
        
        <div className="reveal">
          <StrategySection />
        </div>
        
        <div className="reveal">
          <About />
        </div>
        
        <div className="reveal">
          <Services />
        </div>
        
        <div className="reveal">
          <WhyChooseUs />
        </div>
        
        <Portfolio />
        
        <div className="reveal">
          <Team />
        </div>
        
        <div className="reveal">
          <CTASection />
        </div>
        
        <div className="reveal">
          <Testimonials />
        </div>
        
        <div className="reveal">
          <Contact />
        </div>
      </main>
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#3D424B] selection:bg-[#ED4F25] selection:text-white relative">
      {/* VIP Top Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-[#ED4F25] z-[100] transition-all duration-300" 
        style={{ width: `${scrollProgress}%` }}
      />

      <Header />
      {renderPage()}
      <div className="reveal">
        <Footer />
      </div>

      {/* Floating Chat Container */}
      <div className={`fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3 transition-all duration-700 ${
          showFloatingChat ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}>
        
        {/* Welcome Bubbles */}
        {!hideBubbles && activeBubbles > 0 && (
          <div className="flex flex-col items-end gap-2 mb-2 pointer-events-none">
             {autoMessages.slice(0, activeBubbles).map((msg, i) => (
               <div 
                key={i}
                className="bg-white text-[#3D424B] px-5 py-3 rounded-2xl rounded-br-none shadow-[0_10px_30px_rgba(0,0,0,0.1)] border-l-4 border-[#ED4F25] font-bold text-sm animate-bubble-in max-w-[200px]"
               >
                 {msg}
               </div>
             ))}
             {/* Close bubbles button */}
             <button 
                onClick={(e) => { e.stopPropagation(); setHideBubbles(true); }}
                className="pointer-events-auto bg-[#3D424B] text-white p-1 rounded-full opacity-50 hover:opacity-100 transition-opacity mt-1"
             >
               <X size={12} />
             </button>
          </div>
        )}

        {/* Floating Tawk.to Trigger Button (Icon Only) */}
        <button 
          onClick={handleOpenChat}
          className="bg-[#ED4F25] text-white p-5 rounded-full shadow-[0_20px_50px_rgba(237,79,37,0.4)] hover:scale-110 transition-all duration-500 group border-4 border-white animate-bounce-slow"
          aria-label="Chat with Expert"
        >
          <MessageCircle size={32} className="group-hover:rotate-12 transition-transform" />
        </button>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-10px) scale(1.05); }
        }
        @keyframes bubble-in {
          0% { opacity: 0; transform: translateY(10px) scale(0.9); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s infinite ease-in-out;
        }
        .animate-bubble-in {
          animation: bubble-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        
        /* Scroll Reveal Animations */
        .reveal {
          opacity: 0;
          transform: translateY(50px);
          transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: opacity, transform;
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal.reveal-left {
          transform: translateX(-30px);
        }
        .reveal.reveal-right {
          transform: translateX(30px);
        }
        .reveal.reveal-scale {
          transform: scale(0.9);
        }
        .reveal.active.reveal-left,
        .reveal.active.reveal-right {
          transform: translateX(0);
        }
        .reveal.active.reveal-scale {
          transform: scale(1);
        }
        
        /* Animation Delays */
        .delay-100 { transition-delay: 0.1s; }
        .delay-200 { transition-delay: 0.2s; }
        .delay-300 { transition-delay: 0.3s; }
        .delay-400 { transition-delay: 0.4s; }
        .delay-500 { transition-delay: 0.5s; }

        /* Global Smooth Scroll */
        html {
          scroll-behavior: smooth;
        }

        /* VIP Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 12px;
        }
        ::-webkit-scrollbar-track {
          background: #FFF9F8;
        }
        ::-webkit-scrollbar-thumb {
          background: #ED4F25;
          border-radius: 6px;
          border: 3px solid #FFF9F8;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #3D424B;
        }
      `}</style>
    </div>
  );
};

export default App;
