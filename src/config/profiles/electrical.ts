import type { Profile } from './types';

export const electricalProfile: Profile = {
  id: 'electrical',
  name: 'Electrical & Electronics Engineering',
  title: 'Electrical & Electronics Engineer',
  path: '/electrical-engineering',
  description:
    'Electrical and Electronics Engineering graduate with experience in solar PV system design, electrical layouts, electronics and engineering prototyping.',
  cvUrl: null,
  about: {
    subtitle: 'Engineering practical solutions',
    paragraphs: [
      'I studied Electrical and Electronics Engineering at Eastern Mediterranean University.',
      'My motorised camera slider placed second in the Final Year Project Competition. I also gained practical experience in solar PV electrical layouts during my internship at Bar-Er Energy.',
    ],
  },
  cvLabel: 'View E&E Engineering CV',
  navigation: [
    { label: 'About', sectionId: 'about' },
    { label: 'Skills', sectionId: 'skills' },
    { label: 'Engineering Projects', sectionId: 'projects' },
    { label: 'Experience', sectionId: 'experience' },
    { label: 'Contact', sectionId: 'contact' },
  ],
};
