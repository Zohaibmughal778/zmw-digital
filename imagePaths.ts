
/**
 * ZMW Digital Agency - Centralized Local Image Configuration
 * 
 * HOW TO USE:
 * 1. Create a 'public' folder in your project root.
 * 2. Create an 'images' folder inside 'public'.
 * 3. Create the subfolders listed below (hero, about, team, etc.).
 * 4. Paste your images from your PC into those folders and name them exactly as shown below.
 */

export const IMAGE_PATHS = {
  // Folder: public/images/header/
  header: {
    logo: "/images/header/logo.png",
  },

  // Folder: public/images/hero/
  hero: {
    // Put your main hero image here: public/images/hero/main.jpg
    main: "/images/hero/main.jpg", 
    clientAvatars: [
      "/images/hero/client1.jpeg", // public/images/hero/client1.jpg
      "/images/hero/client2.jpeg",
      "/images/hero/client3.jpeg",
      "/images/hero/client4.jpeg",
    ]
  },

  // Folder: public/images/about/
  about: {
    // Put your about section image here: public/images/about/main.jpg
    main: "/images/about/main.jpg",
  },

  // Folder: public/images/team/
  team: {
    // Put team photos here: public/images/team/shafiq.jpg, etc.
    zohaib: "/images/team/zohaib.png",
    anees: "/images/team/anees.png",
    asif: "/images/team/asif.png",
    fiaz: "/images/team/fiaz.png",
    fiazan: "/images/team/faizan.jpg",
    jawad: "/images/team/jawad.png",
  },

  // Folder: public/images/portfolio/
  portfolio: {
    // Put project images here: public/images/portfolio/p1.jpg, etc.
    p1: "/images/portfolio/p1.jpeg",
    p2: "/images/portfolio/p2.jpeg",
    p3: "/images/portfolio/p3.jpeg",
    p4: "/images/portfolio/p4.jpeg",
    p5: "/images/portfolio/p5.jpg",
    p6: "/images/portfolio/p6.jpeg",
    p7: "/images/portfolio/p7.jpg",
    p8: "/images/portfolio/p8.jpg",
    p9: "/images/portfolio/p9.jpg",
    p10: "/images/portfolio/p10.jpg",
    p11: "/images/portfolio/p11.jpg",
    p12: "/images/portfolio/p12.jpg",
    p13: "/images/portfolio/p13.jpg",
    p14: "/images/portfolio/p14.jpg",
    p15: "/images/portfolio/p15.jpg",
    p16: "/images/portfolio/p16.jpg",
    p17: "/images/portfolio/p17.jpg",
    p18: "/images/portfolio/p18.jpg",
  },

  // Folder: public/images/cta/
  cta: {
    // Put your CTA background image here: public/images/cta/bg.jpg
    bg: "/images/cta/bg.jpg",
  },

  // Folder: public/images/testimonials/
  // Paste 20 small square images for client avatars here
  testimonials: {
    avatar1: "/images/testimonials/1.jpg",
    avatar2: "/images/testimonials/2.jpeg",
    avatar3: "/images/testimonials/3.jpeg",
    avatar4: "/images/testimonials/4.png",
    avatar5: "/images/testimonials/5.jpeg",
    avatar6: "/images/testimonials/6.png",
    avatar7: "/images/testimonials/7.png",
    avatar8: "/images/testimonials/8.png",
    avatar9: "/images/testimonials/9.png",
    avatar10: "/images/testimonials/10.jpeg",
    avatar11: "/images/testimonials/11.png",
    avatar12: "/images/testimonials/12.png",
    avatar13: "/images/testimonials/13.png",
    avatar14: "/images/testimonials/14.png",
    avatar15: "/images/testimonials/15.png",
    avatar16: "/images/testimonials/16.png",
    avatar17: "/images/testimonials/17.png",
    avatar18: "/images/testimonials/18.png",
    avatar19: "/images/testimonials/19.png",
    avatar20: "/images/testimonials/20.png",
  }
};
