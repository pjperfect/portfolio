import { getSectionProgress } from './ui/scroll';
import { useEffect, useId, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();

  const switchHeroProfile = (path: string) => {
    if (path === profiles[activeProfile].path) return;

    navigate(path, {
      state: {
        scrollToId: 'hero',
        instant: true,
        sectionProgress: getSectionProgress('hero'),
      },
    });
  };


  const profileLinks = profileList.map((profile) => {
    const Icon = profileIcons[profile.id];
    const isActive = activeProfile === profile.id;

    return (
      <Link
        key={profile.id}
        to={profile.path}
        onClick={(event) => {
          if (
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
          ) return;

          event.preventDefault();
          switchHeroProfile(profile.path);
        }}
        aria-current={isActive ? 'page' : undefined}
        className={`flex min-h-12 items-center gap-3 px-4 py-2.5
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
      id="hero-profile-switcher"
      aria-label="Professional profiles"
      className="w-full max-w-[320px] mx-auto mt-6"
    >
      <div className="mb-4">
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="h-px flex-1 bg-linear-to-r from-transparent to-accent/60" />

          <Layers size={18} className="text-accent-foreground" />

          <span className="h-px flex-1 bg-linear-to-l from-transparent to-accent/60" />
        </div>

        <p className="font-display text-accent-foreground text-xs font-semibold uppercase tracking-[2px] text-center">
          Professional Profiles
        </p>
      </div>

      {/* Desktop profile selector */}
      <div className="hidden lg:flex flex-col gap-2">{profileLinks}</div>

      {/* Mobile profile selector */}
      <div className="lg:hidden">
        <ProfileDropdown
          activeProfile={activeProfile}
          onSelect={switchHeroProfile}
        />
      </div>
    </nav>
  );
}


interface ProfileDropdownProps {
  activeProfile: ProfileId;
  onSelect: (path: string) => void;
  compact?: boolean;
}

export function ProfileDropdown({
  activeProfile,
  onSelect,
  compact = false,
}: ProfileDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionsId = useId();

  const currentProfile = profiles[activeProfile];
  const ActiveIcon = profileIcons[activeProfile];

  const activeLabel =
    compact && activeProfile === 'electrical'
      ? 'E&E Engineering'
      : currentProfile.name;

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !containerRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={optionsId}
        aria-label={`Switch professional profile: ${currentProfile.name}`}
        className={`flex w-full items-center gap-3 rounded-lg
          border border-accent bg-accent text-white
          font-body cursor-pointer transition-colors
          hover:bg-accent-dark focus-visible:outline-2
          focus-visible:outline-accent-foreground
          ${compact ? 'min-h-10 px-3 py-2' : 'min-h-14 px-4 py-3'}`}
      >
        <ActiveIcon size={18} className="shrink-0" />

        <span className="flex-1 min-w-0 text-left text-[13px] leading-tight">
          {activeLabel}
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <div
        id={optionsId}
        aria-hidden={!isOpen}
        data-open={isOpen}
        data-profile-options=""
        className={`absolute top-full left-0 mt-2 w-full z-30
          rounded-lg border border-accent/40 bg-bg p-2 shadow-xl
          ${compact ? 'min-w-64' : ''}`}
      >
        <div className="flex flex-col gap-2">
          {profileList.map((profile) => {
            const Icon = profileIcons[profile.id];
            const isActive = profile.id === activeProfile;

            return (
              <button
                key={profile.id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  setIsOpen(false);
                  onSelect(profile.path);
                }}
                className={`flex w-full min-h-12 items-center
                  gap-3 rounded-lg border px-3 py-2.5
                  text-left font-body text-[13px] leading-tight
                  cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-accent border-accent text-white'
                      : 'bg-surface border-accent/25 text-text hover:border-accent'
                  }`}
              >
                <Icon size={17} className="shrink-0" />

                <span className="flex-1 min-w-0">
                  {profile.name}
                </span>

                {isActive && (
                  <Check size={15} className="shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
