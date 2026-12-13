import type { Profile } from './types';

export const electricalProfile: Profile = {
  id: 'electrical',
  name: 'Electrical & Electronics Engineering',
  title: 'Electrical & Electronics Engineer',
  path: '/electrical-engineering',
  description:
    'Electrical and Electronics Engineering graduate with experience in solar PV system design, electrical layouts, electronics and engineering prototyping.',
  cvUrl: null,
  cvLabel: 'View E&E Engineering CV',
  navigation: [
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Engineering Projects', sectionId: 'projects' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};
