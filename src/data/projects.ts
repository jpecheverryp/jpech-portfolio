import type { ImageMetadata } from 'astro';
import kepeinDesktopHero from '../assets/projects/kepein/kepein-desktop-1-hero.png';
import kepeinDesktopServices from '../assets/projects/kepein/kepein-desktop-2-services.png';
import kepeinDesktopAbout from '../assets/projects/kepein/kepein-desktop-3-about.png';
import kepeinDesktopGallery from '../assets/projects/kepein/kepein-desktop-4-gallery.png';
import kepeinDesktopContact from '../assets/projects/kepein/kepein-desktop-5-contact.png';
import kepeinMobileHero from '../assets/projects/kepein/kepein-mobile-1-hero.jpg';
import kepeinMobileAbout from '../assets/projects/kepein/kepein-mobile-2-about.jpg';

export interface ProjectImage {
  src: ImageMetadata;
  alt: string;
}

export interface LighthouseScores {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  heroImage?: ProjectImage;
  screenshots?: {
    desktop: ProjectImage[];
    mobile: ProjectImage[];
  };
  lighthouse?: {
    desktop: LighthouseScores;
    mobile: LighthouseScores;
    note: string;
  };
  status?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'kepein-coffee-website',
    title: 'Kepein Coffee Website',
    description: 'Marketing site for an Atlanta-based mobile coffee bar serving weddings, corporate events, and private gatherings.',
    longDescription: `KEPËIN Coffee Station is a Latina-owned mobile coffee bar founded by two sisters, serving weddings, corporate events, and private gatherings around Atlanta. They needed a web presence that felt as warm and intentional as the experience they bring to events, somewhere prospective clients could quickly understand the offering, see the team behind it, and reach out to book.

I built the site with Astro for fast, content-first static delivery and styled it with TailwindCSS to keep the visual language consistent across sections. The build prioritizes performance, accessibility, and SEO, giving the business a polished home base for inquiries and bookings.`,
    tech: ['Astro', 'TailwindCSS'],
    liveUrl: 'https://kepeincoffee.com',
    heroImage: {
      src: kepeinDesktopHero,
      alt: 'Kepein Coffee homepage hero on desktop, with the KEPËIN Coffee Station logo',
    },
    screenshots: {
      desktop: [
        {
          src: kepeinDesktopServices,
          alt: 'Kepein Coffee services section on desktop, listing event catering, corporate events, and latte art',
        },
        {
          src: kepeinDesktopAbout,
          alt: 'Kepein Coffee about section on desktop, with a photo of the two founders and their story',
        },
        {
          src: kepeinDesktopGallery,
          alt: 'Kepein Coffee photo gallery on desktop, showing the founders and espresso being made',
        },
        {
          src: kepeinDesktopContact,
          alt: 'Kepein Coffee contact section on desktop, with contact details and a reservation button',
        },
      ],
      mobile: [
        {
          src: kepeinMobileHero,
          alt: 'Kepein Coffee homepage hero on mobile',
        },
        {
          src: kepeinMobileAbout,
          alt: 'Kepein Coffee services and about sections on mobile',
        },
      ],
    },
    lighthouse: {
      desktop: { performance: 100, accessibility: 100, bestPractices: 100, seo: 100 },
      mobile: { performance: 95, accessibility: 100, bestPractices: 100, seo: 100 },
      note: 'Measured with Google PageSpeed Insights, December 2026.',
    },
    status: 'live',
    featured: true,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
