export type ProjectStatus = 'Completed' | 'In Progress' | 'Archived';
export type ProjectType = 'Web App' | 'Mobile App' | 'Desktop App' | 'Library' | 'Game' | 'Other';

export type Project = {
  slug: string;
  title: string;
  role: string;
  timeline: string;
  status: ProjectStatus;
  type: ProjectType;
  description: string;
  about: string;
  keyFeatures: string[];
  technologies: string[];
  repositoryLink: string | null;
  demoLink: string | null;
  images: `/${string}`[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: 'haphap',
    title: 'HapHap',
    role: 'Full-Stack Developer',
    timeline: 'Feb 2026 – Jul 2026',
    status: 'Completed',
    type: 'Mobile App',
    description:
      'A surplus food marketplace app that connects local merchants with customers to rescue unsold meals at discounted prices.',
    about:
      'Why should perfectly good food end up in the trash when there are people willing to enjoy it? Behind every unsold meal is a story of ingredients, time, and effort that deserve better than being discarded. Meanwhile, local merchants lose potential revenue while customers keep searching for affordable meal options. HapHap turns end-of-day surplus into scheduled pickups so good food finds a second chance instead of going to waste.',
    keyFeatures: [
      'Merchant Registration Application',
      'Menu & Surplus Management',
      'Ordering & Digital Payment',
      'QR Code Pickup',
      'Order Tracking & History',
      'Ratings & Reviews',
      'Savings & Food Rescue Tracking',
      'Automatic Listing Expiration',
    ],
    technologies: ['Flutter', 'NestJS', 'Prisma', 'PostgreSQL'],
    repositoryLink: 'https://github.com/charcg/haphap',
    demoLink: 'https://s.id/HapHap',
    images: ['/images/projects/haphap/haphap-1.png', '/images/projects/haphap/haphap-2.png'],
    featured: true,
  },
  {
    slug: 'katasaka',
    title: 'Katasaka',
    role: 'UI/UX Designer',
    timeline: 'Jul 2025',
    status: 'Completed',
    type: 'Mobile App',
    description:
      'An AI-powered storytelling app that brings Indonesian folk tales to life through interactive digital experiences.',
    about:
      'It all started with one simple question: why do so many children know global fairy tales, yet struggle to recognize the stories that shaped their own culture? Growing up, I was surrounded by Indonesian folk tales filled with wisdom, imagination, and values passed down through generations. Rather than letting those stories fade as screen time grows, Katasaka reimagines them as interactive, illustrated reading journeys.',
    keyFeatures: [
      'Interactive Indonesian Folk Tale Library',
      'AI-Guided Branching Story Progression',
      'Cultural Glossary & Moral Takeaways',
      'Child-Friendly Illustrated Reading Flow',
    ],
    technologies: ['React', 'Tailwind CSS', 'Vite', 'Express.js', 'Prisma', 'PostgreSQL', 'Figma'],
    repositoryLink: 'https://github.com/MikeKomari/Garuda_Hacks_JayaManggala',
    demoLink: null,
    images: ['/images/projects/katasaka/katasaka-1.png', '/images/projects/katasaka/katasaka-2.png'],
    featured: true,
  },
  {
    slug: 'klean',
    title: 'Klean',
    role: 'Full-Stack Developer',
    timeline: 'Feb 2026 – Jul 2026',
    status: 'Completed',
    type: 'Web App',
    description:
      'A laundry marketplace that connects customers with trusted local merchants through seamless pickup and delivery.',
    about:
      'Everyday errands have moved online, yet neighborhood laundry still depends on phone chats, paper receipts, and guesswork around pickup times. Klean brings customers, local laundry merchants, and courier handoffs into one clear web workflow—from service selection and transparent pricing to live order status.',
    keyFeatures: [
      'Nearby Laundry Merchant Discovery & Pricing',
      'Scheduled Pickup & Delivery Booking',
      'Step-by-Step Laundry Order Status Tracking',
      'Merchant Order Queue & Service Management',
    ],
    technologies: ['React', 'Tailwind CSS', 'Vite', 'Express.js', 'Prisma', 'PostgreSQL'],
    repositoryLink: 'https://github.com/charcg/klean',
    demoLink: 'https://klean-fe.vercel.app',
    images: ['/images/projects/klean/klean-1.png', '/images/projects/klean/klean-2.png'],
    featured: true,
  },
  {
    slug: 'bersih-in',
    title: 'Bersih.In',
    role: 'Full-Stack & AI Developer',
    timeline: 'Sep 2025 – Jan 2026',
    status: 'Completed',
    type: 'Web App',
    description:
      'An AI-powered platform that classifies waste images to help users sort and dispose of waste correctly.',
    about:
      'Sorting household waste sounds straightforward until you stand in front of multiple bins unsure where composite packaging belongs. Bersih.In pairs a React web client with a Flask computer-vision backend so anyone can snap or upload a photo and immediately see the waste category along with practical disposal guidance.',
    keyFeatures: [
      'Image Upload & Instant Waste Classification',
      'Flask AI Model Inference API',
      'Actionable Sorting & Disposal Guidelines',
      'Classification History & Waste Category Overview',
    ],
    technologies: ['React', 'Tailwind CSS', 'Vite', 'Express.js', 'Flask'],
    repositoryLink: 'https://github.com/charcg/bersih-in',
    demoLink: 'https://bersih-in-ai.vercel.app',
    images: ['/images/projects/bersih-in/bersih-in-1.png'],
    featured: false,
  },
  {
    slug: 'karyaloka',
    title: 'Karyaloka',
    role: 'Full-Stack Developer',
    timeline: 'Aug 2026 – Sep 2026',
    status: 'Completed',
    type: 'Web App',
    description:
      'A freelance marketplace that connects clients and freelancers through a swipe-based matching experience.',
    about:
      'Traditional freelance boards bury both sides under repetitive bids and cluttered search filters. Karyaloka flips discovery into a fast, card-driven matching flow where clients browse curated talent profiles and freelancers surface relevant briefs—reducing the back-and-forth before a real conversation starts.',
    keyFeatures: [
      'Swipe-Based Client & Freelancer Matching',
      'Structured Talent Portfolios & Skill Tags',
      'Brief Creation & Mutual Match Shortlists',
      'Full-Stack REST API with Relational Matching State',
    ],
    technologies: ['React', 'Tailwind CSS', 'Vite', 'Express.js', 'Prisma', 'PostgreSQL'],
    repositoryLink: 'https://github.com/charcg/karyaloka',
    demoLink: 'https://karyaloka-fe.vercel.app',
    images: ['/images/projects/karyaloka/karyaloka-1.png', '/images/projects/karyaloka/karyaloka-2.png'],
    featured: false,
  },
  {
    slug: 'arunika',
    title: 'Arunika',
    role: 'UI/UX Designer',
    timeline: '2026',
    status: 'Completed',
    type: 'Mobile App',
    description:
      'A learning management system that unifies academic tools, resources, and campus services into one platform.',
    about:
      'University students often juggle separate portals for class schedules, course materials, attendance, and campus announcements. Arunika consolidates those disconnected touchpoints into a single mobile Smart Campus experience designed around clarity, fast daily check-ins, and cohesive visual hierarchy.',
    keyFeatures: [
      'Unified Class Schedule & Assignment Dashboard',
      'Course Materials & Academic Announcements Hub',
      'Campus Services & Student Profile Directory',
      'Componentized Mobile Design System in Figma',
    ],
    technologies: ['Figma'],
    repositoryLink: null,
    demoLink: null,
    images: ['/images/projects/arunika/arunika-1.png', '/images/projects/arunika/arunika-2.png'],
    featured: false,
  },
];

export const homeProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
