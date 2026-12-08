/**
 * Single source of truth for personal details and links.
 * Update the values marked TODO before deploying.
 */
export const site = {
  name: 'Syed Hassan',
  /** Full name: used only in structured data so searches for it still find this site */
  fullName: 'Syed Hassan Ali',
  firstName: 'Hassan',
  /** Search-facing role, used in the homepage title and social preview */
  seoRole: 'Design Engineer, Product, UI/UX & AI Designer',
  seoTitle: 'Syed Hassan | Design Engineer · Product, UI/UX & AI Design',
  seoDescription:
    'Explore Syed Hassan’s product design and UI/UX portfolio, including design systems, front-end engineering, and interfaces for AI-powered products.',
  role: 'Product Designer & Front-end Engineer',
  tagline: 'Product Designer & Engineer',
  location: 'Dubai, UAE',
  timeZone: 'Asia/Dubai',
  timeZoneLabel: 'GST',
  url: 'https://syedhassann.com',
  email: 'hello@syedhassann.com', // TODO: replace with your real email
  resume: 'https://drive.google.com/file/d/1KHgVhYVvKYIcviC5bMULfBHzwLYEoU6y/view?usp=sharing',
  availability: 'Open to UI/UX & Product Design Roles',
  description:
    'Syed Hassan is a product designer and front-end engineer in Dubai. His work spans UI/UX and AI-first experiences, from the first prototype to the shipped interface.',
  responseNote: 'I usually reply within a day.',
  sourceUrl: 'https://github.com/SyedHassanAli1/syedhassan',
  social: {
    linkedin: 'https://www.linkedin.com/in/syedhassanali01',
    github: 'https://github.com/SyedHassanAli1',
  },
} as const;

export const nav = [
  // Root-relative so the links also work from case-study pages
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
] as const;

export const disciplines = [
  { index: '01', label: 'UI/UX & product design' },
  { index: '02', label: 'Front-end engineering' },
  { index: '03', label: 'AI interfaces' },
  { index: '04', label: 'Design systems' },
] as const;
