import { create } from 'zustand';
import { CreatorProject, SceneCard, CharacterProfile } from '../types';
import { MOCK_CREATOR_PROJECTS } from '../data/mockData';

interface CreatorState {
  projects: CreatorProject[];
  activeDraft: Partial<CreatorProject>;
  isGenerating: boolean;
  activeGenerationStep: number;
  generationProgress: number;

  updateDraft: (updates: Partial<CreatorProject>) => void;
  resetActiveDraft: () => void;
  addSceneToDraft: (scene: Omit<SceneCard, 'id' | 'sceneNumber'>) => void;
  updateDraftScene: (id: string, updates: Partial<SceneCard>) => void;
  removeDraftScene: (id: string) => void;
  addCharacterToDraft: (char: Omit<CharacterProfile, 'id'>) => void;
  updateDraftCharacter: (id: string, updates: Partial<CharacterProfile>) => void;
  removeDraftCharacter: (id: string) => void;

  saveDraftAsProject: () => CreatorProject;
  deleteProject: (id: string) => void;
  submitProjectForReview: (id: string) => void;

  startAiGenerationSimulation: (onComplete?: () => void) => void;
}

const STORAGE_PROJECTS_KEY = 'aiflix_creator_projects';

const getInitialProjects = (): CreatorProject[] => {
  try {
    const saved = localStorage.getItem(STORAGE_PROJECTS_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error(e);
  }
  return MOCK_CREATOR_PROJECTS;
};

const DEFAULT_BLANK_DRAFT: Partial<CreatorProject> = {
  title: 'Untitled AI Sci-Fi Epic',
  description: 'A revolutionary quantum detective story set in the cybernetic underworld.',
  genre: 'Cyberpunk',
  language: 'English',
  aspectRatio: '2.39:1',
  durationTarget: '15m Short Film',
  contentType: 'Short Film',
  status: 'draft',
  progress: 25,
  aiPrompt: 'Cinematic wide angle shot of neon rain drenched Tokyo street, towering holographic geishas, volumetric violet fog, cybernetic detective with glowing cyan ocular implant looking at shattered glass.',
  visualStyle: 'Cyberpunk',
  tone: 'Dark & Gripping',
  generatedScript: 'EXT. SUB-ORBITAL PLATFORM - NIGHT\nRain drums against reinforced plexiglass. DETECTIVE VANCE ignites a plasma cigarette, its embers casting blue light across his mechanical jaw.\n\nVANCE\n(whispering into neural recorder)\nSector 4 is compromised. They did not just steal the data core... they transferred the soul.',
  scenes: [
    {
      id: 'sc-d1',
      sceneNumber: 1,
      title: 'Opening Shot: Neon Skyline',
      prompt: 'Cinematic aerial drone shot over Neo-Tokyo at midnight, volumetric purple clouds, rain droplets on camera lens, 4K photoreal.',
      imageUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
      durationSeconds: 6,
      cameraMovement: 'FPV Drone',
      lighting: 'Neon Noir',
      status: 'rendered'
    }
  ],
  characters: [
    {
      id: 'char-d1',
      name: 'Kira Thorne',
      role: 'Protagonist / Neural Hacker',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      traits: ['Cybernetic Left Eye', 'Slicked Silver Hair', 'Leather Trenchcoat'],
      voiceModel: 'ElevenLabs: Rachel (Velvet Cyan)',
      consistencyToken: 'KIRA_THORNE_V4_LORA'
    }
  ],
  selectedVoice: 'ElevenLabs: Rachel (Velvet Cyan)',
  selectedMusicId: 'mus-cyber-01',
  videoPreviewUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  posters: [
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80'
  ],
  selectedPosterUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80'
};

export const useCreatorStore = create<CreatorState>((set, get) => ({
  projects: getInitialProjects(),
  activeDraft: { ...DEFAULT_BLANK_DRAFT },
  isGenerating: false,
  activeGenerationStep: 0,
  generationProgress: 0,

  updateDraft: (updates) => {
    set({ activeDraft: { ...get().activeDraft, ...updates } });
  },

  resetActiveDraft: () => {
    set({ activeDraft: { ...DEFAULT_BLANK_DRAFT, title: `AI Project #${Date.now().toString().slice(-4)}` } });
  },

  addSceneToDraft: (scene) => {
    const currentScenes = get().activeDraft.scenes || [];
    const newScene: SceneCard = {
      ...scene,
      id: `sc_${Date.now()}`,
      sceneNumber: currentScenes.length + 1
    };
    set({ activeDraft: { ...get().activeDraft, scenes: [...currentScenes, newScene] } });
  },

  updateDraftScene: (id, updates) => {
    const currentScenes = get().activeDraft.scenes || [];
    const updated = currentScenes.map((s) => (s.id === id ? { ...s, ...updates } : s));
    set({ activeDraft: { ...get().activeDraft, scenes: updated } });
  },

  removeDraftScene: (id) => {
    const currentScenes = get().activeDraft.scenes || [];
    const filtered = currentScenes.filter((s) => s.id !== id);
    const reindexed = filtered.map((s, idx) => ({ ...s, sceneNumber: idx + 1 }));
    set({ activeDraft: { ...get().activeDraft, scenes: reindexed } });
  },

  addCharacterToDraft: (char) => {
    const current = get().activeDraft.characters || [];
    const newChar: CharacterProfile = { ...char, id: `char_${Date.now()}` };
    set({ activeDraft: { ...get().activeDraft, characters: [...current, newChar] } });
  },

  updateDraftCharacter: (id, updates) => {
    const current = get().activeDraft.characters || [];
    const updated = current.map((c) => (c.id === id ? { ...c, ...updates } : c));
    set({ activeDraft: { ...get().activeDraft, characters: updated } });
  },

  removeDraftCharacter: (id) => {
    const current = get().activeDraft.characters || [];
    set({ activeDraft: { ...get().activeDraft, characters: current.filter((c) => c.id !== id) } });
  },

  saveDraftAsProject: () => {
    const draft = get().activeDraft;
    const newProject: CreatorProject = {
      id: draft.id || `proj_${Date.now()}`,
      title: draft.title || 'Untitled AI Cinema',
      description: draft.description || 'AI generated cinematic feature.',
      genre: draft.genre || 'Cyberpunk',
      language: draft.language || 'English',
      aspectRatio: draft.aspectRatio || '2.39:1',
      durationTarget: draft.durationTarget || '10m',
      contentType: draft.contentType || 'Short Film',
      status: 'ready',
      progress: 100,
      aiPrompt: draft.aiPrompt || '',
      visualStyle: draft.visualStyle || 'Cyberpunk',
      tone: draft.tone || 'Dark & Gripping',
      generatedScript: draft.generatedScript || '',
      scenes: draft.scenes || [],
      characters: draft.characters || [],
      selectedVoice: draft.selectedVoice || 'ElevenLabs: Rachel',
      selectedMusicId: draft.selectedMusicId || 'mus-01',
      videoPreviewUrl: draft.videoPreviewUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
      posters: draft.posters || ['https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80'],
      selectedPosterUrl: draft.selectedPosterUrl || draft.posters?.[0] || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80',
      createdAt: draft.createdAt || new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      views: draft.views || 0,
      earnings: draft.earnings || 0
    };

    const existingIndex = get().projects.findIndex((p) => p.id === newProject.id);
    let updatedProjects: CreatorProject[];

    if (existingIndex >= 0) {
      updatedProjects = [...get().projects];
      updatedProjects[existingIndex] = newProject;
    } else {
      updatedProjects = [newProject, ...get().projects];
    }

    localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(updatedProjects));
    set({ projects: updatedProjects, activeDraft: newProject });
    return newProject;
  },

  deleteProject: (id) => {
    const updated = get().projects.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(updated));
    set({ projects: updated });
  },

  submitProjectForReview: (id) => {
    const updated = get().projects.map((p) => (p.id === id ? { ...p, status: 'in_review' as const } : p));
    localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(updated));
    set({ projects: updated });
  },

  startAiGenerationSimulation: (onComplete) => {
    set({ isGenerating: true, generationProgress: 0, activeGenerationStep: 1 });

    const interval = setInterval(() => {
      const current = get().generationProgress;
      if (current >= 100) {
        clearInterval(interval);
        set({ isGenerating: false, generationProgress: 100 });
        if (onComplete) onComplete();
      } else {
        const next = Math.min(100, current + 15);
        let step = 1;
        if (next > 25) step = 2;
        if (next > 55) step = 3;
        if (next > 80) step = 4;
        set({ generationProgress: next, activeGenerationStep: step });
      }
    }, 450);
  }
}));

