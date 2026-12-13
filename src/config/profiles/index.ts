import type { Profile, ProfileId } from './types';
import { qaProfile } from './qa';
import { softwareProfile } from './software';
import { electricalProfile } from './electrical';
import { creativeProfile } from './creative';

export const profiles: Record<ProfileId, Profile> = {
  qa: qaProfile,
  software: softwareProfile,
  electrical: electricalProfile,
  creative: creativeProfile,
};

export const defaultProfile = profiles.qa;

export const profileList = Object.values(profiles);

export function getProfileByPath(path: string): Profile {
  return (
    profileList.find((profile) => profile.path === path) ??
    defaultProfile
  );
}
