import { PortfolioItem } from "./types";
import { IMAGE_PATHS } from "./imagePaths";

export const portfolioItems: PortfolioItem[] = [
  { id: 1, title: "Modern Real Estate", category: "Web Design", image: IMAGE_PATHS.portfolio.p1 },
  { id: 2, title: "Tech Pulse Branding", category: "Graphic Design", image: IMAGE_PATHS.portfolio.p2 },
  { id: 3, title: "Organic Foods App", category: "App Development", image: IMAGE_PATHS.portfolio.p3 },
  { id: 4, title: "UI/UX Project Example", category: "UI/UX", image: IMAGE_PATHS.portfolio.p4 },
  { id: 5, title: "Marketing Campaign Example", category: "Marketing", image: IMAGE_PATHS.portfolio.p5 },
  { id: 6, title: "Another Web Project", category: "Web Design", image: IMAGE_PATHS.portfolio.p6 },
];

export const portfolioCategories: string[] = ["All", "Web Design", "Graphic Design", "App Development", "UI/UX", "Marketing"];