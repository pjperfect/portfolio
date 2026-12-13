import type { Profile } from './types';

export const qaProfile: Profile = {
  id: 'qa',
  name: 'QA Engineering',
  title: 'Quality Assurance Engineer',
  path: '/qa-engineering',
  description:
    'Quality Assurance Engineer with a background in software development and Electrical & Electronics Engineering. Focused on test automation, API testing, manual testing and risk-based testing.',
  cvUrl: null,
  cvLabel: 'View QA Engineering CV',
  navigation: [
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Testing Projects', sectionId: 'projects' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};
