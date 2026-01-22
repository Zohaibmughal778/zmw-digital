
import { ServiceItem, PortfolioItem, Testimonial } from './types';
import { IMAGE_PATHS } from './imagePaths';

export const COLORS = {
  WHITE: '#FFFFFF',
  DARK_GRAY: '#3D424B',
  ORANGE: '#ED4F25',
};

export const AGENCY_INFO = {
  phone: "+44 7492 784207",
  email: "zmwdigitalagency@gmail.com",
  whatsapp: "https://wa.me/447492784207",
  location: "Bangla Gogera, Punjab, Pakistan",
};

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/zmwdigitalagency",
  instagram: "https://instagram.com/zmwdigitalagency",
  linkedin: "https://linkedin.com/company/zmwdigitalagency",
  twitter: "https://twitter.com/zmwdigital",
  whatsapp: "https://wa.me/447492784207",
};

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Graphic Design',
    description: 'Bespoke visual identities that communicate your brand values through stunning imagery.',
    icon: 'palette',
  },
  {
    id: '2',
    title: 'Web Development',
    description: 'High-performance, responsive websites built with the latest modern technologies.',
    icon: 'code',
  },
  {
    id: '3',
    title: 'Digital Marketing',
    description: 'Strategic campaigns designed to amplify your reach and drive measurable growth.',
    icon: 'megaphone',
  },
  {
    id: '4',
    title: 'Branding & UI/UX',
    description: 'User-centric designs that ensure seamless interaction and memorable experiences.',
    icon: 'monitor',
  },
  {
    id: '5',
    title: 'SEO Strategy',
    description: 'Optimizing your digital footprint to dominate search engine results.',
    icon: 'target',
  },
  {
    id: '6',
    title: 'App Development',
    description: 'Scalable mobile solutions that bring your ideas to the palms of your users.',
    icon: 'globe',
  },
];

export const PORTFOLIO: PortfolioItem[] = [
  { id: 1, title: 'Modern Real Estate', category: 'Web Design', image: IMAGE_PATHS.portfolio.p1 },
  { id: 2, title: 'Tech Pulse Branding', category: 'Graphic Design', image: IMAGE_PATHS.portfolio.p2 },
  { id: 3, title: 'Organic Foods App', category: 'App Development', image: IMAGE_PATHS.portfolio.p3 },
  { id: 4, title: 'Aesthetic Portfolio', category: 'Web Design', image: IMAGE_PATHS.portfolio.p4 },
  { id: 5, title: 'Crypto Wallet UI', category: 'UI/UX', image: IMAGE_PATHS.portfolio.p5 },
  { id: 6, title: 'Social Media Kit', category: 'Marketing', image: IMAGE_PATHS.portfolio.p6 },
  { id: 7, title: 'E-Commerce Dashboard', category: 'UI/UX', image: IMAGE_PATHS.portfolio.p7 },
  { id: 8, title: 'Travel Agency Web', category: 'Web Design', image: IMAGE_PATHS.portfolio.p8 },
  { id: 9, title: 'Fitness Tracker App', category: 'App Development', image: IMAGE_PATHS.portfolio.p9 },
  { id: 10, title: 'Corporate Branding', category: 'Graphic Design', image: IMAGE_PATHS.portfolio.p10 },
  { id: 11, title: 'Digital Marketing Campaign', category: 'Marketing', image: IMAGE_PATHS.portfolio.p11 },
  { id: 12, title: 'Restaurant Menu App', category: 'App Development', image: IMAGE_PATHS.portfolio.p12 },
  { id: 13, title: 'Fashion Store UI', category: 'UI/UX', image: IMAGE_PATHS.portfolio.p13 },
  { id: 14, title: 'Law Firm Website', category: 'Web Design', image: IMAGE_PATHS.portfolio.p14 },
  { id: 15, title: 'Product Packaging', category: 'Graphic Design', image: IMAGE_PATHS.portfolio.p15 },
  { id: 16, title: 'Social Media Ads', category: 'Marketing', image: IMAGE_PATHS.portfolio.p16 },
  { id: 17, title: 'Educational Platform', category: 'Web Design', image: IMAGE_PATHS.portfolio.p17 },
  { id: 18, title: 'Finance App UI', category: 'UI/UX', image: IMAGE_PATHS.portfolio.p18 },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Ahmed Khan',
     role: 'CEO, TechFlow PK',
     content: 'ZMW Digital Agency demonstrated exceptional skill and professionalism. They truly understand the local market while delivering global standards.',
    image: IMAGE_PATHS.testimonials.avatar1,
   },
   {
     id: 2,
     name: 'Aliza',
     role: 'Marketing Director, UK',
     content: 'The team provided comprehensive web development services that exceeded our expectations. Highly recommended for international projects.',
    image: IMAGE_PATHS.testimonials.avatar2,
   },
   {
     id: 3,
     name: 'Fatima Sheikh',
     role: 'Founder, GlowUp',
     content: 'An incredible agency that cares about results. Our brand identity was perfectly captured by their talented graphic designers.',
    image: IMAGE_PATHS.testimonials.avatar3,
   },
   {
     id: 4,
     name: 'Josn Miller',
     role: 'Product Manager, USA',
     content: 'Their UI/UX design is world-class. They simplified our complex user journey into something intuitive and beautiful.',
    image: IMAGE_PATHS.testimonials.avatar4,
   },
   {
     id: 5,
     name: 'Usman Ali',
     role: 'E-commerce Owner',
     content: 'Our conversion rates improved by 40% within the first three months. ZMW knows how to drive sales in the Pakistani market.',
    image: IMAGE_PATHS.testimonials.avatar5,
   },
   {
     id: 6,
     name: 'Ayesha Malik',
     role: 'Creative Lead',
     content: 'The branding strategy they provided was fresh and exactly what we needed. A very talented team of designers.',
    image: IMAGE_PATHS.testimonials.avatar6,
   },
   {
     id: 7,
     name: 'James Carter',
     role: 'Operations Head, Canada',
     content: 'Smooth communication and top-tier technical delivery. Highly recommended for complex web projects.',
    image: IMAGE_PATHS.testimonials.avatar7,
   },
   {
     id: 8,
     name: 'Zainab Bibi',
     role: 'Social Media Manager',
     content: 'Our social presence has never been stronger. Their visual content is engaging and high-quality.',
    image: IMAGE_PATHS.testimonials.avatar8,
   },
   {
     id: 9,
     name: 'Michael Brown',
     role: 'Tech Investor, Australia',
     content: 'Exceeded all KPIs. Their data-driven approach to marketing makes all the difference.',
    image: IMAGE_PATHS.testimonials.avatar9,
   },
   {
     id: 10,
     name: 'Bilal Ahmed',
     role: 'Real Estate Developer',
     content: 'Professional, reliable, and extremely talented. They handled our rebranding with great care.',
    image: IMAGE_PATHS.testimonials.avatar10,
   },
   {
     id: 11,
     name: 'Emily Davis',
     role: 'Brand Consultant, UK',
     content: 'Fantastic team to work with. They really listen to your needs and deliver excellence.',
    image: IMAGE_PATHS.testimonials.avatar11,
   },
   {
     id: 12,
     name: 'Sana Mir',
     role: 'Fashion Designer',
     content: 'The website they built for my clothing line is stunning. It perfectly represents my brand aesthetic.',
    image: IMAGE_PATHS.testimonials.avatar12,
   },
   {
     id: 13,
     name: 'Robert Wilson',
     role: 'Startup Founder, USA',
     content: 'ZMW Digital Agency is the best partner we could have asked for during our growth phase.',
    image: IMAGE_PATHS.testimonials.avatar13,
   },
   {
     id: 14,
     name: 'Hamza Raza',
     role: 'Digital Strategist',
     content: 'Their SEO insights changed the way we look at our content strategy. A real game-changer.',
    image: IMAGE_PATHS.testimonials.avatar14,
   },
   {
     id: 15,
     name: 'Olivia Martinez',
     role: 'UI/UX Lead, Spain',
     content: 'Impressive UI work. The user engagement on our platform has increased significantly.',
    image: IMAGE_PATHS.testimonials.avatar15,
   },
   {
     id: 16,
     name: 'Mahnoor Khan',
     role: 'Content Creator',
     content: 'The app development process was seamless. They delivered on time and within budget.',
    image: IMAGE_PATHS.testimonials.avatar16,
   },
   {
     id: 17,
     name: 'William Turner',
     role: 'CEO, Germany',
     content: 'Their vision for digital growth is exactly what modern businesses need today.',
    image: IMAGE_PATHS.testimonials.avatar17,
   },
   {
     id: 18,
     name: 'Saad Rafique',
     role: 'Software Engineer',
     content: 'The WordPress custom theme they built for us is lightning-fast and super easy to manage.',
    image: IMAGE_PATHS.testimonials.avatar18,
   },
   {
     id: 19,
     name: 'Jessica White',
     role: 'HR Manager, USA',
     content: 'Best ROI we have seen from a digital agency in years. Truly professional work.',
    image: IMAGE_PATHS.testimonials.avatar19,
   },
   {
     id: 20,
     name: 'Hassan Ali',
     role: 'Business Consultant',
     content: 'Our online store is now a high-converting machine. Huge thanks to the ZMW team!',
    image: IMAGE_PATHS.testimonials.avatar20,
   },
 ];
