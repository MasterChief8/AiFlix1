import { create } from 'zustand';
import { UserProfile, UserRole } from '../types';
import { DEFAULT_USER } from '../data/mockData';

interface AuthState {
  user: UserProfile;
  isAuthenticated: boolean;
  setRole: (role: UserRole) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  deductCredits: (amount: number) => boolean;
  addCredits: (amount: number) => void;
  login: (email: string, name?: string) => void;
  logout: () => void;
}

const STORAGE_KEY = 'aiflix_auth_user';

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

  setRole: (role: UserRole) => {
    const roleAvatars: Record<UserRole, string> = {
      viewer: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      creator: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      admin: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      superadmin: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&auto=format&fit=crop&q=80'
    };

    const roleNames: Record<UserRole, string> = {
      viewer: 'Alex Vance (Subscriber)',
      creator: 'Ren Tanaka (Studio Lead)',
      admin: 'Sarah Connor (Content Ops)',
      superadmin: 'Root Administrator (Cluster Node 1)'
    };

    const updated: UserProfile = {
      ...get().user,
      role,
      name: roleNames[role] || get().user.name,
      avatar: roleAvatars[role] || get().user.avatar
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated });
  },

  updateProfile: (updates) => {
    const updated = { ...get().user, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated });
  },

  deductCredits: (amount: number) => {
    const current = get().user.aiCredits;
    if (current < amount) return false;
    const updated = { ...get().user, aiCredits: current - amount };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    set({ user: updated });
    return true;
  },

  addCredits: (amount: number) => {
    const updated = {
      ...get().user,
      aiCredits: Math.min(get().user.maxCredits, get().user.aiCredits + amount)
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

