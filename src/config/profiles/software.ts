import type { Profile } from './types';

export const softwareProfile: Profile = {
  id: 'software',
  name: 'Software Engineering',
  title: 'Full-Stack Software Engineer',
  path: '/software-engineering',
  description:
    'Full-stack software engineer focused on building, integrating and deploying web applications, with a background in Electrical & Electronics Engineering.',
  cvUrl: null,
  about: {
    subtitle: 'From circuits to code',
    paragraphs: [
      'I trained as a full-stack software developer at Moringa School, building on my Electrical and Electronics Engineering background.',
      'My projects include vision360, a creative space booking platform, and MeterLink, an electricity usage insights application.',
    ],
  },
  cvLabel: 'View Software Engineering CV',
  navigation: [
    { label: 'About', sectionId: 'about' },
    { label: 'Tech Stack', sectionId: 'skills' },
    { label: 'Projects', sectionId: 'projects' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};
