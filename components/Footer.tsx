
import React from 'react';
// Added Twitter to the imports
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter, ArrowUp, Send, MessageCircle } from 'lucide-react';
import { SOCIAL_LINKS, AGENCY_INFO } from '../constants';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#3D424B] text-white pt-20 pb-10 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Logo & About */}
          <div className="space-y-6 reveal reveal-up">
            <div className="flex items-center gap-2">
              <div className="bg-[#ED4F25] text-white px-3 py-1 font-black text-2xl skew-x-[-12deg]">
                ZMW
              </div>
              <span className="font-bold text-white tracking-tighter text-2xl">DIGITAL</span>
            </div>
            <p className="text-white/80 leading-relaxed text-sm lg:text-base">
              We provide creative, modern, and brand-focused services tailored to meet the unique needs of businesses and individuals. Our mission is to elevate your digital presence.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6 reveal reveal-up delay-100">
            <h4 className="text-xl font-bold relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-[#ED4F25] hover:text-white transition-colors font-medium">Home</a></li>
              <li><a href="#about" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">About us</a></li>
              <li><a href="#services" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">Our Services</a></li>
              <li><a href="#team" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">Our Team</a></li>
              <li><a href="#portfolio" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">Our Portfolio</a></li>
              <li><a href="#contact" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">Contact us</a></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-6 reveal reveal-up delay-200">
            <h4 className="text-xl font-bold relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white">
              Services
            </h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">Digital Marketing</a></li>
              <li><a href="#services" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">Graphic Design</a></li>
              <li><a href="#services" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">Web Development</a></li>
              <li><a href="#services" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">WordPress Development</a></li>
              <li><a href="#services" className="text-white/80 hover:text-[#ED4F25] transition-colors font-medium">SEO Optimization</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="space-y-6 reveal reveal-up delay-300">
            <h4 className="text-xl font-bold relative inline-block pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-white">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#ED4F25] mt-1 flex-shrink-0" />
                <span className="text-white/80 text-sm">{AGENCY_INFO.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#ED4F25] flex-shrink-0" />
                <a href={`mailto:${AGENCY_INFO.email}`} className="text-white/80 text-sm hover:text-[#ED4F25] transition-colors">{AGENCY_INFO.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#ED4F25] flex-shrink-0" />
                <a href={`tel:${AGENCY_INFO.phone}`} className="text-white/80 text-sm hover:text-[#ED4F25] transition-colors">{AGENCY_INFO.phone}</a>
              </li>
            </ul>

            <div className="pt-4">
              <h5 className="text-lg font-bold mb-4">Social Links</h5>
              <div className="flex flex-wrap gap-3">
                <a href="https://www.facebook.com/share/1GEZeAcuto/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#3D424B] hover:bg-[#ED4F25] hover:text-white transition-all duration-300 shadow-md">
                  <Facebook size={18} />
                </a>
                <a href="https://www.instagram.com/zmw_web_developer?igsh=b24zbjdnOTc2bHky" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#3D424B] hover:bg-[#ED4F25] hover:text-white transition-all duration-300 shadow-md">
                  <Instagram size={18} />
                </a>
                <a href="https://www.linkedin.com/in/zohaibmughal74?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#3D424B] hover:bg-[#ED4F25] hover:text-white transition-all duration-300 shadow-md">
                  <Linkedin size={18} />
                </a>
                <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#3D424B] hover:bg-[#ED4F25] hover:text-white transition-all duration-300 shadow-md">
                  <Twitter size={18} />
                </a>
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#3D424B] hover:bg-[#ED4F25] hover:text-white transition-all duration-300 shadow-md">
                  <MessageCircle size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 reveal reveal-up delay-300">
          <p className="text-white/60 text-sm text-center md:text-left">
            © 2025 Copyright Reserved by <span className="text-[#ED4F25] font-bold uppercase tracking-tighter">ZMW Digital Agency</span>
          </p>
          
          {/* Scroll to Top Button */}
          <button 
            onClick={scrollToTop}
            className="bg-[#ED4F25] text-white p-3 rounded-md hover:scale-110 active:scale-95 transition-all shadow-lg"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} strokeWidth={3} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
