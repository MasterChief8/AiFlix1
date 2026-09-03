import { create } from 'zustand';
import { UserProfile, ProfileAccount } from '../types';
import { DEFAULT_USER } from '../data/mockData';

interface AuthState {
  user: UserProfile;
  isAuthenticated: boolean;
  switchProfile: (profileId: string) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addProfile: (name: string, isKids: boolean, avatarUrl?: string) => void;
  login: (email: string, name?: string) => void;
  logout: () => void;
}

const STORAGE_KEY = 'aiphlix_auth_user';

const getInitialUser = (): UserProfile => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error loading auth from localStorage', e);
  }
  return DEFAULT_USER;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: getInitialUser(),
  isAuthenticated: true,

  switchProfile: (profileId: string) => {
    const found = get().user.profiles.find((p) => p.id === profileId);
    if (!found) return;

    const updated: UserProfile = {
      ...get().user,
      activeProfileId: profileId,
      name: found.name,
      avatar: found.avatar
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated });
  },

  updateProfile: (updates) => {
    const updated = { ...get().user, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated });
  },

  addProfile: (name: string, isKids: boolean, avatarUrl?: string) => {
    const newProfile: ProfileAccount = {
      id: `prof_${Date.now()}`,
      name,
      avatar: avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      isKids,
      language: 'English'
    };

    const updated: UserProfile = {
      ...get().user,
      profiles: [...get().user.profiles, newProfile]
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated });
  },

  login: (email: string, name?: string) => {
    const updated: UserProfile = {
      ...get().user,
      email,
      name: name || email.split('@')[0]
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated, isAuthenticated: true });
  },

  logout: () => {
    set({ isAuthenticated: false });
  }
}));
