import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Projects } from '../components/Projects';
import { Experience } from '../components/Experience';
import { Gigs } from '../components/Gigs';
import { CreativeWork } from '../components/CreativeWork';
import { Contact } from '../components/Contact';
import { scrollToId } from '../components/ui/scroll';
import type { Profile } from '@/config/profiles/types';

type NavState = { scrollToId?: string } | null;

interface ProfilePageProps {
  profile: Profile;
}

export function ProfilePage({ profile }: ProfilePageProps) {
  const location = useLocation();

  useEffect(() => {
    const state = location.state as NavState;

    if (state?.scrollToId) {
      scrollToId(state.scrollToId);
    }
  }, [location.state, location.pathname]);

  return (
    <>
      <Hero profile={profile} />
      <About profile={profile} />
      {profile.id !== 'creative' && (
        <Projects profile={profile} />
      )}
      {profile.id === 'creative' && <Gigs />}
      <Experience />
      {profile.id === 'creative' && <CreativeWork />}

      <Contact surface={profile.id === 'creative'} />
    </>
  );
}
