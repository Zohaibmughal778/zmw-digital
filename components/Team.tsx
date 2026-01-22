
import React from 'react';
import { Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { IMAGE_PATHS } from '../imagePaths';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  socials: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    github?: string;
  }
}

const Team: React.FC = () => {
  const team: TeamMember[] = [
    { 
      id: 1, 
      name: 'Zohaib Mughal', 
      role: 'CEO', 
      image: IMAGE_PATHS.team.zohaib,
      socials: {
        facebook: "https://facebook.com/zohaibmughal",
        linkedin: "https://linkedin.com/in/zohaibmughal",
        twitter: "https://twitter.com/zohaibmughal"
      }
    },
    { 
      id: 2, 
      name: 'Anees ur Rehman', 
      role: 'Web Developer', 
      image: IMAGE_PATHS.team.anees,
      socials: {
        github: "https://github.com/aneesurrehman",
        linkedin: "https://linkedin.com/in/aneesurrehman",
        twitter: "https://twitter.com/aneesurrehman"
      }
    },
    { 
      id: 3, 
      name: 'Muhammad Asif', 
      role: 'WordPress Developer', 
      image: IMAGE_PATHS.team.asif,
      socials: {
        facebook: "https://facebook.com/muhammadasif",
        linkedin: "https://linkedin.com/in/muhammadasif",
        github: "https://github.com/muhammadasif"
      }
    },
    { 
      id: 4, 
      name: 'Fiaz Bhati', 
      role: 'Digital Marketer', 
      image: IMAGE_PATHS.team.fiaz,
      socials: {
        twitter: "https://twitter.com/fiazbhati",
        linkedin: "https://linkedin.com/in/fiazbhati",
        facebook: "https://facebook.com/fiazbhati"
      }
    },
    { 
      id: 5, 
      name: 'Faizan Bhati', 
      role: 'Graphic Designer', 
      image: IMAGE_PATHS.team.fiazan,
      socials: {
        facebook: "#",
        linkedin: "#",
        twitter: "#"
      }
    },
    { 
      id: 6, 
      name: 'Rana Jawad', 
      role: 'Web Designer', 
      image: IMAGE_PATHS.team.jawad,
      socials: {
        github: "#",
        linkedin: "#",
        facebook: "#"
      }
    },
  ];

  return (
    <section id="team" className="py-16 bg-[#3D424B] relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ED4F25]/10 rounded-full blur-[150px] -z-0"></div>
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-white/5 rounded-full blur-[120px] -z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 reveal reveal-up">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-10 h-1 bg-[#ED4F25] rounded-full"></div>
            <span className="text-white font-black uppercase tracking-[0.4em] text-xs">Our Talent</span>
            <div className="w-10 h-1 bg-[#ED4F25] rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight">
            The Visionaries <br /> <span className="text-[#ED4F25]">Powering ZMW</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {team.map((member, idx) => (
            <div 
              key={member.id} 
              className={`group flex flex-col items-center transition-all duration-700 hover:-translate-y-2 p-3 rounded-[30px] hover:bg-[#ED4F25] hover:shadow-lg reveal reveal-up delay-${idx * 100}`}
            >
              <div className="relative w-full rounded-[24px] overflow-hidden bg-white/10 aspect-[3/4] mb-4 border-2 border-white/5 group-hover:border-white/20 transition-all">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-110"
                />
              </div>
              
              <div className="w-full pb-4 text-center px-2">
                <h4 className="text-base font-bold text-white mb-1 transition-colors leading-tight">{member.name}</h4>
                <p className="text-[10px] font-bold uppercase tracking-wider mb-4 text-[#ED4F25] group-hover:text-white/80 transition-colors">
                  {member.role}
                </p>
                
                <div className="flex justify-center gap-2">
                  {member.socials.facebook && (
                    <a href={member.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-500 bg-white/5 text-white group-hover:bg-white group-hover:text-[#ED4F25] hover:scale-110">
                      <Facebook size={14} strokeWidth={2.5} />
                    </a>
                  )}
                  {member.socials.twitter && (
                    <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-500 bg-white/5 text-white group-hover:bg-white group-hover:text-[#ED4F25] hover:scale-110">
                      <Twitter size={14} strokeWidth={2.5} />
                    </a>
                  )}
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-500 bg-white/5 text-white group-hover:bg-white group-hover:text-[#ED4F25] hover:scale-110">
                      <Linkedin size={14} strokeWidth={2.5} />
                    </a>
                  )}
                  {member.socials.github && (
                    <a href={member.socials.github} target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-500 bg-white/5 text-white group-hover:bg-white group-hover:text-[#ED4F25] hover:scale-110">
                      <Github size={14} strokeWidth={2.5} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
