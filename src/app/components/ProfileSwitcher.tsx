import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Code2,
  CircuitBoard,
  Palette,
  Check,
  ChevronDown,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import { profiles, profileList } from '@/config/profiles';
import type { ProfileId } from '@/config/profiles/types';

const profileIcons: Record<ProfileId, LucideIcon> = {
  qa: ShieldCheck,
  software: Code2,
  electrical: CircuitBoard,
  creative: Palette,
};

interface ProfileSwitcherProps {
  activeProfile: ProfileId;
}

export function ProfileSwitcher({ activeProfile }: ProfileSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  const currentProfile = profiles[activeProfile];
  const ActiveIcon = profileIcons[activeProfile];

  const profileLinks = profileList.map((profile) => {
    const Icon = profileIcons[profile.id];
    const isActive = activeProfile === profile.id;

    return (
      <Link
        key={profile.id}
        to={profile.path}
        onClick={() => setIsOpen(false)}
        aria-current={isActive ? 'page' : undefined}
        className={`flex min-h-[56px] items-center gap-3 px-4 py-3
          rounded-lg border font-body text-sm
          no-underline transition-colors duration-200
          ${
            isActive
              ? 'bg-accent border-accent text-white'
              : 'bg-surface border-accent/25 text-text hover:border-accent hover:bg-accent/10'
          }`}
      >
        <Icon size={18} className="shrink-0" />

        <span className="flex-1 min-w-0 text-[13px] leading-tight">
          {profile.name}
        </span>

        <Check
          size={15}
          className={`shrink-0 ${isActive ? 'visible' : 'invisible'}`}
          aria-hidden="true"
        />
      </Link>
    );
  });

  return (
    <nav
      aria-label="Professional profiles"
      className="w-full max-w-[320px] mx-auto mt-8"
    >
      <div className="mb-5">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-accent/60" />

          <Layers size={18} className="text-accent" />

          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-accent/60" />
        </div>

        <p className="font-display text-accent text-xs font-semibold uppercase tracking-[2px] text-center">
          Professional Profiles
        </p>
      </div>

      {/* Desktop profile selector */}
      <div className="hidden md:flex flex-col gap-2">{profileLinks}</div>

      {/* Mobile profile selector */}
      <div className="relative md:hidden">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="mobile-profile-options"
          className="flex w-full min-h-[56px] items-center gap-3
            px-4 py-3 rounded-lg border border-accent
            bg-accent text-white font-body text-sm
            cursor-pointer"
        >
          <ActiveIcon size={18} className="shrink-0" />

          <span className="flex-1 text-left text-[13px] leading-tight">
            {currentProfile.name}
          </span>

          <ChevronDown
            size={18}
            className={`shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div
          id="mobile-profile-options"
          hidden={!isOpen}
          className="absolute top-full left-0 right-0 mt-2
            p-2 rounded-lg border border-accent/25
            bg-bg shadow-xl z-30"
        >
          <div className="flex flex-col gap-2">{profileLinks}</div>
        </div>
      </div>
    </nav>
  );
}
