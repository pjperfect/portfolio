import type { Profile } from './types';

export const softwareProfile: Profile = {
  id: 'software',
  name: 'Software Engineering',
  title: 'Full-Stack Software Engineer',
  path: '/software-engineering',
  description:
    'Full-stack software engineer focused on building, integrating and deploying web applications, with a background in Electrical & Electronics Engineering.',
  cvUrl: null,
  cvLabel: 'View Software Engineering CV',
  navigation: [
    { label: 'About', sectionId: 'about' },
    { label: 'Tech Stack', sectionId: 'skills' },
    { label: 'Projects', sectionId: 'projects' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};
