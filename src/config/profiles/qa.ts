import type { Profile } from './types';

export const qaProfile: Profile = {
  id: 'qa',
  name: 'QA Engineering',
  title: 'Quality Assurance Engineer',
  path: '/qa-engineering',
  description:
    'Quality Assurance Engineer with a background in software development and Electrical & Electronics Engineering. Focused on test automation, API testing, manual testing and risk-based testing.',
  cvUrl: null,
  about: {
    subtitle: 'Building confidence in software quality',
    paragraphs: [
      'My background in software development and engineering informs my approach to quality assurance.',
      'Through the Tana QA Bootcamp, I developed practical experience in manual testing, test automation, API testing and risk-based test planning.',
    ],
  },
  cvLabel: 'View QA Engineering CV',
  navigation: [
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Testing Projects', sectionId: 'projects' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};
