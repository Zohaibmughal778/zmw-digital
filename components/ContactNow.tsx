import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MessageCircle, Globe, Sparkles, ShieldCheck, Building, LayoutTemplate, PenTool, Palette, ShoppingCart, Clapperboard, Megaphone, Check, ArrowRight } from 'lucide-react';
import { AGENCY_INFO, SOCIAL_LINKS } from '../constants';
import './ContactNow.css';

const ContactNow: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    // This logic is for the reveal-on-scroll animations, same as the landing page.
    const revealCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    };

    const observer = new IntersectionObserver(revealCallback, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    });

    // We use a specific ID to scope the animations to this page
    const revealElements = document.querySelectorAll('#contact-page .reveal');
    revealElements.forEach(el => observer.observe(el));

    // Cleanup observer on component unmount
    return () => observer.disconnect();
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // NOTE: Replace 'YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', 'YOUR_PUBLIC_KEY' with your actual EmailJS credentials
    if (form.current) {
      emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
        .then((result) => {
          setFormSubmitted(true);
          setIsSending(false);
          form.current?.reset(); // Form clear karein
          setTimeout(() => setFormSubmitted(false), 4000);
        }, (error) => {
          console.log(error.text);
          setIsSending(false);
          alert("Failed to send message. Please try again.");
        });
    }
  };

  const services = [
    { name: 'Web Design & Development', icon: LayoutTemplate },
    { name: 'UI/UX Design', icon: PenTool },
    { name: 'Branding & Graphic Design', icon: Palette },
    { name: 'E-Commerce Solutions', icon: ShoppingCart },
    { name: 'Video Editing & Motion Graphics', icon: Clapperboard },
    { name: 'Digital Marketing (Ads & SEO)', icon: Megaphone },
  ];

  return (
    <div id="contact-page" className="bg-white">
      {/* 1. VIP Hero Section */}
      <section className="bg-[#FFF9F8] pt-40 pb-24 text-center">
        <div className="container mx-auto px-6 reveal reveal-up">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white rounded-full shadow-sm border border-[#ED4F25]/10">
            <span className="font-extrabold text-[#3D424B] uppercase tracking-wider text-[11px]">CONTACT ZMW</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-[#3D424B] leading-[1.1] mb-6 reveal reveal-up delay-100">
            Let’s Build Something <span className="text-[#ED4F25]">Premium</span> Together
          </h1>
          <p className="text-lg text-[#3D424B]/80 mb-10 max-w-3xl mx-auto leading-relaxed font-medium reveal reveal-up delay-200">
            Tell us what you need web design, branding, UI/UX, marketing, or development. We respond fast and deliver premium quality, ensuring your project's success from start to finish.
          </p>
          <div className="flex flex-wrap justify-center gap-4 reveal reveal-up delay-300">
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ED4F25] text-white px-8 py-4 rounded-xl font-black text-base flex items-center justify-center gap-3 hover:bg-[#3D424B] transition-all group shadow-xl shadow-[#ED4F25]/20"
            >
              <MessageCircle size={20} /> Chat on WhatsApp
            </a>
            <a
              href="/#services"
              className="bg-white border-2 border-[#ED4F25] text-[#ED4F25] px-8 py-4 rounded-xl font-black text-base flex items-center justify-center gap-2 hover:bg-[#ED4F25] hover:text-white transition-all"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      {/* 2. About ZMW Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center reveal reveal-up">
          <h2 className="text-4xl md:text-5xl font-black text-[#3D424B] mb-6">About ZMW Digital Agency</h2>
          <p className="text-lg text-[#3D424B]/70 max-w-3xl mx-auto leading-relaxed mb-16">
            ZMW Digital Agency delivers premium creative and technical solutions for brands that want results. We specialize in modern web design, UI/UX, branding, video editing, and performance marketing. We focus on quality, clarity, and conversion-driven design.
          </p>
          <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-[#FEF2F2] p-8 rounded-3xl text-center border border-transparent transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:bg-[#ED4F25] group reveal reveal-scale">
              <Sparkles className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors duration-500 mb-4" size={32} />
              <h3 className="text-xl font-bold text-[#3D424B] group-hover:text-white transition-colors duration-500">Premium Quality</h3>
            </div>
            <div className="bg-[#FEF2F2] p-8 rounded-3xl text-center border border-transparent transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:bg-[#ED4F25] group reveal reveal-scale delay-100">
              <MessageCircle className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors duration-500 mb-4" size={32} />
              <h3 className="text-xl font-bold text-[#3D424B] group-hover:text-white transition-colors duration-500">Fast Communication</h3>
            </div>
            <div className="bg-[#FEF2F2] p-8 rounded-3xl text-center border border-transparent transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:bg-[#ED4F25] group reveal reveal-scale delay-200">
              <ShieldCheck className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors duration-500 mb-4" size={32} />
              <h3 className="text-xl font-bold text-[#3D424B] group-hover:text-white transition-colors duration-500">Results Focused</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6 text-center reveal reveal-up">
          <h2 className="text-4xl md:text-5xl font-black text-[#3D424B] mb-16">Our Services</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={service.name} className="bg-[#FEF2F2] p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group reveal reveal-scale hover:bg-[#ED4F25]" style={{ animationDelay: `${index * 100}ms` }}>
                  <Icon className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors duration-500 mb-5" size={36} strokeWidth={2} />
                  <h3 className="text-lg font-bold text-[#3D424B] group-hover:text-white transition-colors duration-500">{service.name}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Contact Options Section */}
      <section className="py-24">
        <div className="container mx-auto px-6 text-center reveal reveal-up">
          <h2 className="text-4xl md:text-5xl font-black text-[#3D424B] mb-16">Contact Now</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="block bg-[#FEF2F2] p-8 rounded-3xl hover:bg-[#ED4F25] hover:text-white group transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#ED4F25]/30 reveal reveal-scale">
              <MessageCircle className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors" size={40} />
              <h3 className="text-xl font-bold mt-4 text-[#3D424B] group-hover:text-white transition-colors">WhatsApp</h3>
              <p className="mt-1 text-gray-600 group-hover:text-white/80 transition-colors">Instant Response</p>
            </a>
            <a href={`mailto:${AGENCY_INFO.email}`} className="block bg-[#FEF2F2] p-8 rounded-3xl hover:bg-[#ED4F25] hover:text-white group transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#ED4F25]/30 reveal reveal-scale delay-100">
              <Mail className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors" size={40} />
              <h3 className="text-xl font-bold mt-4 text-[#3D424B] group-hover:text-white transition-colors">Email</h3>
              <p className="mt-1 text-gray-600 group-hover:text-white/80 transition-colors">Send Project Details</p>
            </a>
            <a href={`tel:${AGENCY_INFO.phone}`} className="block bg-[#FEF2F2] p-8 rounded-3xl hover:bg-[#ED4F25] hover:text-white group transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#ED4F25]/30 reveal reveal-scale delay-200">
              <Phone className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors" size={40} />
              <h3 className="text-xl font-bold mt-4 text-[#3D424B] group-hover:text-white transition-colors">Phone</h3>
              <p className="mt-1 text-gray-600 group-hover:text-white/80 transition-colors">Quick Discussion</p>
            </a>
            <div className="bg-[#FEF2F2] p-8 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl reveal reveal-scale delay-300 group hover:bg-[#ED4F25]">
              <Globe className="mx-auto text-[#ED4F25] group-hover:text-white transition-colors" size={40} />
              <h3 className="text-xl font-bold mt-4 text-[#3D424B] group-hover:text-white transition-colors">Location</h3>
              <p className="mt-1 text-gray-600 group-hover:text-white/80 transition-colors">Remote Worldwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Contact Form */}
      <section className="py-24 bg-[#3D424B]">
        <div className="container mx-auto px-6 reveal reveal-up">
          <div className="max-w-3xl mx-auto bg-white rounded-[40px] p-10 md:p-16 shadow-2xl">
            <h2 className="text-4xl font-black text-center text-[#3D424B] mb-10">Quick Contact Form</h2>
            <form ref={form} onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-500 text-sm font-bold ml-1">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="mt-2 w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#ED4F25] transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="text-gray-500 text-sm font-bold ml-1">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your.email@example.com"
                    className="mt-2 w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#ED4F25] transition-all font-medium"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-500 text-sm font-bold ml-1">Service Needed</label>
                  <select
                    name="service"
                    required
                    className="mt-2 w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#ED4F25] transition-all font-medium appearance-none"
                  >
                    <option value="">Select a service</option>
                    <option>Web Design & Development</option>
                    <option>UI/UX Design</option>
                    <option>Branding & Graphic Design</option>
                    <option>E-Commerce Solutions</option>
                    <option>Video Editing & Motion Graphics</option>
                    <option>Digital Marketing (Ads & SEO)</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-500 text-sm font-bold ml-1">Budget Range</label>
                  <select
                    name="budget"
                    required
                    className="mt-2 w-full bg-gray-50 border-2 border-gray-200 rounded-xl p-4 focus:outline-none focus:border-[#ED4F25] transition-all font-medium appearance-none"
                  >
                    <option value="">Select your budget</option>
                    <option>$1,000 - $5,000</option>
                    <option>$5,000 - $10,000</option>
                    <option>$10,000 - $20,000</option>
                    <option>$20,000+</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-gray-500 text-sm font-bold ml-1">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your project..."
                  className="mt-2 w-full bg-gray-50 border-2 border-gray-200 rounded-2xl p-4 focus:outline-none focus:border-[#ED4F25] transition-all font-medium"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-[#ED4F25] text-white py-5 rounded-xl font-black text-lg hover:scale-[1.02] transition-all active:scale-100 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSending ? 'Sending...' : 'Send Message'} <ArrowRight size={22} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Success Toast */}
      <div className={`form-toast ${formSubmitted ? 'show' : ''}`}>
        <Check size={20} className="text-green-500" />
        <p>Message sent successfully!</p>
      </div>
    </div>
  );
};

export default ContactNow;