import type { Profile } from './types';

export const creativeProfile: Profile = {
  id: 'creative',
  name: 'Creative & Media',
  title: 'Creative & Media Professional',
  path: '/creative-media',
  description:
    'Graphics and motion designer with experience in live streaming, live event production and visual communication.',
  cvUrl: null,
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
