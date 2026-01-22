
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { IMAGE_PATHS } from '../imagePaths';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const serviceLinks = [
    { name: 'Software Development', href: '/#services' },
    { name: 'Website Development', href: '/#services' },
    { name: 'Digital Marketing', href: '/#services' },
    { name: 'Graphic Designing', href: '/#services' },
    { name: 'Video Editing', href: '/#services' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-1' : 'bg-transparent py-1'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <a href="/" className="flex items-center gap-2 group">
          {/* --- Image Logo Option (Uncomment below line and add your image path) --- */}
          { <img src={IMAGE_PATHS.header.logo} alt="ZMW Logo" className={`w-auto object-contain transition-all duration-300 ${isScrolled ? 'h-16 md:h-24' : 'h-20 md:h-32'}`} /> }

          
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="/" className="font-semibold text-[#3D424B] hover:text-[#ED4F25] transition-colors">Home</a>
          <a href="/about" className="font-semibold text-[#3D424B] hover:text-[#ED4F25] transition-colors">About us</a>
          
          {/* Services Dropdown */}
          <div 
            className="relative group"
            ref={dropdownRef}
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button 
              className={`flex items-center gap-1 font-semibold transition-colors ${isDropdownOpen ? 'text-[#ED4F25]' : 'text-[#3D424B] hover:text-[#ED4F25]'}`}
            >
              Services <ChevronDown size={16} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Dropdown Menu */}
            <div 
              className={`absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-100 py-4 transition-all duration-200 origin-top transform ${
                isDropdownOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
              }`}
            >
              {serviceLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-6 py-3 text-[#3D424B] font-medium hover:bg-gray-50 hover:text-[#ED4F25] transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <a href="/team" className="font-semibold text-[#3D424B] hover:text-[#ED4F25] transition-colors">Our Team</a>
          <a href="/#portfolio" className="font-semibold text-[#3D424B] hover:text-[#ED4F25] transition-colors">Projects</a>
          
          <a 
            href="/contact" 
            className="bg-[#ED4F25] text-white px-7 py-2.5 rounded-xl font-bold hover:bg-[#3D424B] transition-all shadow-lg shadow-[#ED4F25]/20"
          >
            Contact Now
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#3D424B] p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-gray-100 flex flex-col p-8 gap-6 animate-fadeIn max-h-[90vh] overflow-y-auto">
          <a href="/" onClick={() => setIsMenuOpen(false)} className="text-[#3D424B] font-bold text-xl hover:text-[#ED4F25]">Home</a>
          <a href="/about" onClick={() => setIsMenuOpen(false)} className="text-[#3D424B] font-bold text-xl hover:text-[#ED4F25]">About us</a>
          
          <div className="space-y-4">
            <span className="text-[#3D424B] font-bold text-xl flex items-center gap-2">
              Services <div className="w-8 h-0.5 bg-[#ED4F25]"></div>
            </span>
            <div className="grid gap-3 pl-4">
              {serviceLinks.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#3D424B]/70 font-semibold text-lg hover:text-[#ED4F25]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <a href="/team" onClick={() => setIsMenuOpen(false)} className="text-[#3D424B] font-bold text-xl hover:text-[#ED4F25]">Our Team</a>
          <a href="/#portfolio" onClick={() => setIsMenuOpen(false)} className="text-[#3D424B] font-bold text-xl hover:text-[#ED4F25]">Projects</a>
          
          <a 
            href="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="bg-[#ED4F25] text-white py-4 rounded-2xl text-center font-black text-lg shadow-xl"
          >
            Contact Now
          </a>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </header>
  );
};

export default Header;
