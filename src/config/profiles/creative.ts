import type { Profile } from './types';

export const creativeProfile: Profile = {
  id: 'creative',
  name: 'Creative & Media',
  title: 'Creative & Media Professional',
  path: '/creative-media',
  description:
    'Graphics and motion designer with experience in live streaming, live event production and visual communication.',
  cvUrl: null,
  about: {
    subtitle: 'Creativity meets technology',
    paragraphs: [
      'Since 2023, I have worked in live streaming, sound setup and event production.',
      'I also produce logos, animated intros, video overlays and flyers for businesses and organisations.',
    ],
  },
  cvLabel: 'View Creative & Media CV',
  navigation: [
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Freelance', sectionId: 'freelance' },
    { label: 'Portfolio', sectionId: 'creative-work' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};
