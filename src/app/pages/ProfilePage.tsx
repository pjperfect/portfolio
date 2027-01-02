import { useSectionReveals } from '../components/ui/useSectionReveals';
import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { Projects } from '../components/Projects';
import { Experience } from '../components/Experience';
import { Gigs } from '../components/Gigs';
import { CreativeWork } from '../components/CreativeWork';
import { Contact } from '../components/Contact';
import { scrollToId } from '../components/ui/scroll';
import type { Profile } from '@/config/profiles/types';

type NavState = {
  scrollToId?: string;
  instant?: boolean;
  sectionProgress?: number;
} | null;

interface ProfilePageProps {
  profile: Profile;
}

export function ProfilePage({ profile }: ProfilePageProps) {
  const location = useLocation();
  useSectionReveals(profile.id);

  useLayoutEffect(() => {
    const state = location.state as NavState;

    if (state?.scrollToId && state.instant) {
      scrollToId(state.scrollToId, true, state.sectionProgress);
    }
  }, [location.key]);

  useEffect(() => {
    const state = location.state as NavState;

    if (state?.scrollToId && !state.instant) {
      scrollToId(state.scrollToId);
    }
  }, [location.key]);

  return (
    <>
      <Hero profile={profile} />
      {profile.id !== 'creative' && (
        <Projects profile={profile} />
      )}
      {profile.id === 'creative' && <Gigs />}
      <Experience />
      {profile.id === 'creative' && <CreativeWork />}

      <Contact />
    </>
  );
}
