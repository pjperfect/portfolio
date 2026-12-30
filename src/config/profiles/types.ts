export type ProfileId = 'qa' | 'software' | 'electrical' | 'creative';

export interface NavItem {
  label: string;
  sectionId: string;
}

export interface Profile {
  id: ProfileId;
  name: string;
  title: string;
  path: string;
  description: string;
  about: {
    subtitle: string;
    paragraphs: string[];
  };
  cvUrl: string | null;
  cvLabel: string;
  navigation: NavItem[];
}
