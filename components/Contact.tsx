
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 reveal reveal-up">
        <div className="bg-[#3D424B] rounded-[60px] overflow-hidden shadow-[0_50px_120px_-30px_rgba(0,0,0,0.3)] flex flex-col lg:flex-row border-8 border-white">
          
          {/* Info Side */}
          <div className="lg:w-2/5 p-16 bg-[#ED4F25] text-white flex flex-col justify-center">
            <h2 className="text-5xl font-black mb-10 leading-tight">Let's Design <br /> The Future.</h2>
            <p className="text-white/90 mb-12 text-lg font-medium leading-relaxed">
              Have a visionary project? Our team is ready to turn your ideas into digital reality. Reach out today!
            </p>

            <div className="space-y-10">
              <div className="flex items-center gap-8 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-[#ED4F25] transition-all duration-500">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-white/60 text-xs font-black uppercase tracking-[0.2em] mb-1">Call Us</p>
                  <a href="tel:+447492784207" className="font-black text-xl hover:underline">+44 7492 784207</a>
                </div>
              </div>
              <div className="flex items-center gap-8 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-[#ED4F25] transition-all duration-500">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-white/60 text-xs font-black uppercase tracking-[0.2em] mb-1">Email Us</p>
                  <a href="mailto:zmwdigitalagency@gmail.com" className="font-black text-xl hover:underline text-sm md:text-xl break-all">zmwdigitalagency@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-8 group">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white group-hover:text-[#ED4F25] transition-all duration-500">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-white/60 text-xs font-black uppercase tracking-[0.2em] mb-1">Visit Us</p>
                  <p className="font-black text-xl text-sm md:text-xl">Bangla Gogera, Punjab</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-16 bg-[#3D424B] flex flex-col justify-center">
            <form 
              action="https://formspree.io/f/zmwdigitalagency@gmail.com" 
              method="POST"
              className="space-y-8"
            >
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-white/40 text-xs font-black uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    placeholder="John Doe"
                    className="w-full bg-white/5 border-2 border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-[#ED4F25] focus:bg-white/10 transition-all font-bold"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-white/40 text-xs font-black uppercase tracking-widest ml-1">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border-2 border-white/10 rounded-2xl p-5 text-white focus:outline-none focus:border-[#ED4F25] focus:bg-white/10 transition-all font-bold"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-white/40 text-xs font-black uppercase tracking-widest ml-1">Project Details</label>
                <textarea 
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell us about your creative vision..."
                  className="w-full bg-white/5 border-2 border-white/10 rounded-3xl p-6 text-white focus:outline-none focus:border-[#ED4F25] focus:bg-white/10 transition-all font-bold"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-[#ED4F25] text-white py-6 rounded-2xl font-black text-xl hover:scale-[1.03] transition-all active:scale-95 flex items-center justify-center gap-4 shadow-2xl shadow-[#ED4F25]/30 group overflow-hidden relative"
              >
                <span className="relative z-10 flex items-center gap-4">Send Vision <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" /></span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity"></div>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
