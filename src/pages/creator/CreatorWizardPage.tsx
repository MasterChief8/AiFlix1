import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreatorStore } from '../../store/creatorStore';
import { useAuthStore } from '../../store/authStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Film, 
  FileText, 
  Users, 
  Image as ImageIcon, 
  Video, 
  Music, 
  Mic, 
  Sliders, 
  Send, 
  Zap, 
  Play, 
  Plus, 
  Trash2, 
  Cpu, 
  Layers, 
  Wand2, 
  CheckCircle2, 
  Clock, 
  Volume2, 
  RefreshCw,
  Eye,
  Tv,
  Globe,
  Subtitles,
  Download,
  SlidersHorizontal,
  CheckSquare,
  Edit3,
  ChevronUp,
  ChevronDown,
  Camera,
  GripVertical,
  Upload,
  Activity,
  Pause,
  RotateCcw,
  Server,
  Headphones
} from 'lucide-react';

import { AspectRatio, SceneCard } from '../../types';

const PIPELINE_STEPS = [
  { id: 1, name: 'Concept & Setup', icon: Sparkles },
  { id: 2, name: 'Script & LLM', icon: FileText },
  { id: 3, name: 'AI Casting & LoRA', icon: Users },
  { id: 4, name: 'Storyboarding', icon: ImageIcon },
  { id: 5, name: 'Video Diffusion', icon: Video },
  { id: 6, name: 'Soundtrack & FX', icon: Music },
  { id: 7, name: 'Voice & Subtitles', icon: Mic },
  { id: 8, name: 'Poster & Thumbnail', icon: ImageIcon },
  { id: 9, name: 'Review & Publish', icon: Send }
];

export const CreatorWizardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, deductCredits } = useAuthStore();
  const { 
    activeDraft, 
    updateDraft, 
    addSceneToDraft, 
    updateDraftScene, 
    removeDraftScene,
    addCharacterToDraft,
    removeDraftCharacter,
    saveDraftAsProject,
    startAiGenerationSimulation,
    isGenerating,
    generationProgress
  } = useCreatorStore();
  const { addToast } = useToastStore();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showCelebrationModal, setShowCelebrationModal] = useState<boolean>(false);
  const [createdProjectId, setCreatedProjectId] = useState<string>('');

  // Step 1 State
  const [contentType, setContentType] = useState<'Movie' | 'Web Series' | 'Short Film' | 'Trailer'>(activeDraft.contentType || 'Short Film');
  const [genre, setGenre] = useState<string>(activeDraft.genre || 'Cyberpunk');
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>(activeDraft.aspectRatio || '2.39:1');
  const [durationTarget, setDurationTarget] = useState<string>(activeDraft.durationTarget || '10m Short Film');
  const [language, setLanguage] = useState<string>('English (Original Neural Master)');
  const [visualStyle, setVisualStyle] = useState<'Cyberpunk' | 'Cinematic Photoreal' | 'Anime/Cell-shaded' | 'Surreal 3D' | 'Vintage 35mm'>(activeDraft.visualStyle || 'Cyberpunk');
  const [tone, setTone] = useState<'Dark & Gripping' | 'Adrenaline Action' | 'Philosophical' | 'Eerie Horror' | 'Heartfelt Drama'>(activeDraft.tone || 'Dark & Gripping');
  const [negativePrompt, setNegativePrompt] = useState<string>('blurry, lowres, distorted faces, extra limbs, cartoonish, 3d render artifacts, watermarks');
  const [cfgScale, setCfgScale] = useState<number>(7.5);
  const [samplingSteps, setSamplingSteps] = useState<number>(35);
  const [cameraOptics, setCameraOptics] = useState<string>('Arri Alexa 35mm Anamorphic T1.5');
  const [seedNumber, setSeedNumber] = useState<string>('89421094');

  // Step 2 State (Script Generator)
  const [scriptPrompt, setScriptPrompt] = useState<string>('High-stakes orbital sabotage mission where cybernetic operative Novak infiltrates the rogue AI reactor core.');
  const [scriptActStructure, setScriptActStructure] = useState<string>('3-Act Theatrical Structure');
  const [isEditingScript, setIsEditingScript] = useState<boolean>(true);
  const [isGeneratingScript, setIsGeneratingScript] = useState<boolean>(false);

  // Step 3 State (Character Studio & LoRA)
  const [showAddCharacterModal, setShowAddCharacterModal] = useState<boolean>(false);
  const [newCharName, setNewCharName] = useState<string>('');
  const [newCharRole, setNewCharRole] = useState<string>('Lead Operative');
  const [newCharAppearance, setNewCharAppearance] = useState<string>('Augmented cybernetic arm, polarized neon visor, dark tactical armor');
  const [newCharTraits, setNewCharTraits] = useState<string>('Cybernetic, Tactical, Combat Veteran');
  const [newCharVoice, setNewCharVoice] = useState<string>('ElevenLabs: Adam (Deep Synth)');
  const [newCharLora, setNewCharLora] = useState<string>('LORA_ACTOR_V3');
  const [newCharAvatar, setNewCharAvatar] = useState<string>('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80');
  const [loraStrength, setLoraStrength] = useState<number>(0.85);

  // Step 4 State (Storyboard Keyframes)
  const [editingScene, setEditingScene] = useState<SceneCard | null>(null);
  const [showEditSceneModal, setShowEditSceneModal] = useState<boolean>(false);
  const [draggedSceneIndex, setDraggedSceneIndex] = useState<number | null>(null);
  const [dragOverSceneIndex, setDragOverSceneIndex] = useState<number | null>(null);

  const mockKeyframePlaceholders = [
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80'
  ];

  const handleDragStart = (idx: number, e: React.DragEvent) => {
    setDraggedSceneIndex(idx);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', idx.toString());
  };

  const handleDragOver = (idx: number, e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverSceneIndex !== idx) {
      setDragOverSceneIndex(idx);
    }
  };

  const handleDragEnd = () => {
    setDraggedSceneIndex(null);
    setDragOverSceneIndex(null);
  };

  const handleDrop = (targetIdx: number, e: React.DragEvent) => {
    e.preventDefault();
    if (draggedSceneIndex === null || draggedSceneIndex === targetIdx || !activeDraft.scenes) {
      setDraggedSceneIndex(null);
      setDragOverSceneIndex(null);
      return;
    }

    const newScenes = [...activeDraft.scenes];
    const [movedItem] = newScenes.splice(draggedSceneIndex, 1);
    newScenes.splice(targetIdx, 0, movedItem);

    // Re-number scenes
    newScenes.forEach((sc, i) => {
      sc.sceneNumber = i + 1;
    });

    updateDraft({ scenes: newScenes });
    setDraggedSceneIndex(null);
    setDragOverSceneIndex(null);

    addToast({
      title: 'Scene Order Updated',
      description: `Moved "${movedItem.title}" to Shot #${targetIdx + 1}.`,
      type: 'info'
    });
  };

  const handleFileUploadForScene = (file: File, sceneId: string) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        updateDraftScene(sceneId, { imageUrl: result });
        addToast({
          title: 'Custom Keyframe Uploaded',
          description: 'Local image loaded as visual placeholder.',
          type: 'success'
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUploadForModal = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result && editingScene) {
        setEditingScene({ ...editingScene, imageUrl: result });
        addToast({
          title: 'Image Selected',
          description: 'Local file preview loaded.',
          type: 'info'
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUploadForCharacterModal = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setNewCharAvatar(result);
        addToast({
          title: 'Character Portrait Uploaded',
          description: 'Local image loaded as synthetic actor mesh.',
          type: 'success'
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileUploadForExistingCharacter = (file: File, charId: string) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result && activeDraft.characters) {
        const updated = activeDraft.characters.map((c) =>
          c.id === charId ? { ...c, avatarUrl: result } : c
        );
        updateDraft({ characters: updated });
        addToast({
          title: 'Character Avatar Updated',
          description: 'New portrait image loaded for cast member.',
          type: 'success'
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMoveSceneUp = (idx: number) => {
    if (idx === 0 || !activeDraft.scenes) return;
    const newScenes = [...activeDraft.scenes];
    const temp = newScenes[idx - 1];
    newScenes[idx - 1] = newScenes[idx];
    newScenes[idx] = temp;
    newScenes.forEach((sc, i) => { sc.sceneNumber = i + 1; });
    updateDraft({ scenes: newScenes });
    addToast({ title: 'Scene Sequence Updated', description: `Scene moved up to position #${idx}.`, type: 'info' });
  };

  const handleMoveSceneDown = (idx: number) => {
    if (!activeDraft.scenes || idx === activeDraft.scenes.length - 1) return;
    const newScenes = [...activeDraft.scenes];
    const temp = newScenes[idx + 1];
    newScenes[idx + 1] = newScenes[idx];
    newScenes[idx] = temp;
    newScenes.forEach((sc, i) => { sc.sceneNumber = i + 1; });
    updateDraft({ scenes: newScenes });
    addToast({ title: 'Scene Sequence Updated', description: `Scene moved down to position #${idx + 2}.`, type: 'info' });
  };

  const handleCycleSceneImage = (sceneId: string, currentUrl: string) => {
    const currentIdx = mockKeyframePlaceholders.indexOf(currentUrl);
    const nextIdx = (currentIdx + 1) % mockKeyframePlaceholders.length;
    updateDraftScene(sceneId, { imageUrl: mockKeyframePlaceholders[nextIdx] });
    addToast({ title: 'Keyframe Placeholder Regenerated', description: 'New visual keyframe placeholder rendered.', type: 'info' });
  };

  const handleSaveEditedScene = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScene) return;

    updateDraftScene(editingScene.id, {
      title: editingScene.title,
      prompt: editingScene.prompt,
      durationSeconds: editingScene.durationSeconds,
      cameraMovement: editingScene.cameraMovement,
      lighting: editingScene.lighting,
      imageUrl: editingScene.imageUrl
    });

    setShowEditSceneModal(false);
    setEditingScene(null);
    addToast({
      title: 'Storyboard Scene Saved',
      description: `"${editingScene.title}" parameters updated successfully.`,
      type: 'success'
    });
  };

  // Step 5 State (Video Diffusion & Queue Management)
  const [diffusionModel, setDiffusionModel] = useState<string>('OpenAI Sora 4K Ultra');
  const [fps, setFps] = useState<number>(60);
  const [motionIntensity, setMotionIntensity] = useState<number>(75);
  const [isGeneratingStep5Videos, setIsGeneratingStep5Videos] = useState<boolean>(false);
  const [isQueuePaused, setIsQueuePaused] = useState<boolean>(false);
  const [step5Progress, setStep5Progress] = useState<number>(72);
  const [step5Stage, setStep5Stage] = useState<string>('Synthesizing Neural Temporal Latents (Pass 2/3)');
  const [step5EtaSeconds, setStep5EtaSeconds] = useState<number>(18);
  const [sceneRenderStates, setSceneRenderStates] = useState<Record<string, { status: 'rendered' | 'rendering' | 'queued'; progress: number }>>({});

  const handleStartStep5Queue = () => {
    setIsGeneratingStep5Videos(true);
    setIsQueuePaused(false);
    setStep5Progress(10);
    setStep5EtaSeconds(35);
    setStep5Stage('Allocating 128x H100 GPU Render Nodes...');

    addToast({
      title: 'Video Diffusion Queue Dispatched',
      description: `Targeting 4K 60fps output via ${diffusionModel}.`,
      type: 'info'
    });

    const stages = [
      { p: 25, stage: 'Generating Optical Flow & Motion Vectors', eta: 28 },
      { p: 50, stage: 'Synthesizing Neural Temporal Latents (Pass 2/3)', eta: 18 },
      { p: 75, stage: 'RealESRGAN 4K Super-Resolution & De-noising', eta: 9 },
      { p: 90, stage: 'Temporal Frame Blending & Color Space Locking', eta: 4 },
      { p: 100, stage: 'All Scene Video Buffers Synchronized', eta: 0 }
    ];

    let stepIdx = 0;
    const interval = setInterval(() => {
      if (stepIdx < stages.length) {
        const cur = stages[stepIdx];
        setStep5Progress(cur.p);
        setStep5Stage(cur.stage);
        setStep5EtaSeconds(cur.eta);
        stepIdx++;
      } else {
        clearInterval(interval);
        setIsGeneratingStep5Videos(false);
        addToast({
          title: 'Video Layer Generation Complete',
          description: 'All storyboard shots have been synthesized into 4K video clips.',
          type: 'success'
        });
      }
    }, 1500);
  };

  const handleRegenerateSingleSceneVideo = (sceneId: string, sceneTitle: string) => {
    setSceneRenderStates((prev) => ({
      ...prev,
      [sceneId]: { status: 'rendering', progress: 30 }
    }));

    addToast({
      title: 'Scene Re-generation Initiated',
      description: `Dispatching GPU compute for "${sceneTitle}".`,
      type: 'info'
    });

    setTimeout(() => {
      setSceneRenderStates((prev) => ({
        ...prev,
        [sceneId]: { status: 'rendering', progress: 80 }
      }));
    }, 1200);

    setTimeout(() => {
      setSceneRenderStates((prev) => ({
        ...prev,
        [sceneId]: { status: 'rendered', progress: 100 }
      }));
      addToast({
        title: 'Scene Video Synthesized',
        description: `4K buffer ready for "${sceneTitle}".`,
        type: 'success'
      });
    }, 2400);
  };

  // Step 6 State (Music Studio & Neural Audio)
  const [musicMood, setMusicMood] = useState<string>('Cyberpunk Tension & Pulse');
  const [musicGenre, setMusicGenre] = useState<string>('Cyberpunk Synthwave 5.1');
  const [musicDurationSeconds, setMusicDurationSeconds] = useState<number>(
    (activeDraft.scenes || []).reduce((acc, s) => acc + (s.durationSeconds || 5), 0) || 45
  );
  const [binauralAudio, setBinauralAudio] = useState<boolean>(true);
  const [audioEnergy, setAudioEnergy] = useState<number>(85);
  const [isGeneratingMusic, setIsGeneratingMusic] = useState<boolean>(false);
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [selectedTrackId, setSelectedTrackId] = useState<string>('track-1');

  interface MusicTrackItem {
    id: string;
    title: string;
    genre: string;
    mood: string;
    duration: string;
    durationSeconds: number;
    bpm: number;
    key: string;
    model: string;
    waveform: number[];
  }

  const [musicTracks, setMusicTracks] = useState<MusicTrackItem[]>([
    {
      id: 'track-1',
      title: 'Neon Horizon (5.1 Spatial Master)',
      genre: 'Cyberpunk Synthwave 5.1',
      mood: 'Cyberpunk Tension & Pulse',
      duration: '01:45',
      durationSeconds: 105,
      bpm: 128,
      key: 'D Minor',
      model: 'Suno V3 Neural Orchestrator',
      waveform: [35, 60, 45, 80, 95, 65, 40, 75, 90, 100, 70, 55, 85, 90, 60, 40, 80, 95, 100, 75, 50, 65, 85, 45]
    },
    {
      id: 'track-2',
      title: 'Quantum Breach (Theatrical Hybrid)',
      genre: 'Epic Sci-Fi Orchestral',
      mood: 'Adrenaline Action & Chase',
      duration: '02:10',
      durationSeconds: 130,
      bpm: 140,
      key: 'F Minor',
      model: 'Suno V3 Neural Orchestrator',
      waveform: [50, 75, 85, 90, 100, 95, 80, 85, 90, 95, 100, 85, 70, 80, 90, 95, 100, 90, 75, 60, 80, 90, 70, 40]
    },
    {
      id: 'track-3',
      title: 'Sub-Orbital Drone (Deep Atmospheric)',
      genre: 'Dark Ambient Tension',
      mood: 'Dark Ambient & Mystery',
      duration: '03:15',
      durationSeconds: 195,
      bpm: 90,
      key: 'A Minor',
      model: 'Suno V3 Neural Orchestrator',
      waveform: [20, 30, 40, 35, 45, 50, 40, 35, 55, 60, 50, 45, 40, 50, 55, 60, 50, 40, 35, 30, 45, 50, 35, 20]
    },
    {
      id: 'track-4',
      title: 'Hyperdrive Cyber-Pulse (Bass Heavy)',
      genre: 'Industrial Darkwave',
      mood: 'High-Energy Action Pulse',
      duration: '01:20',
      durationSeconds: 80,
      bpm: 155,
      key: 'C# Minor',
      model: 'Suno V3 Neural Orchestrator',
      waveform: [60, 90, 100, 95, 80, 90, 100, 95, 70, 85, 95, 100, 90, 80, 95, 100, 85, 75, 90, 95, 80, 70, 85, 50]
    }
  ]);

  const handleTogglePlayTrack = (track: MusicTrackItem) => {
    if (playingTrackId === track.id) {
      setPlayingTrackId(null);
      addToast({
        title: 'Audio Playback Paused',
        description: `Paused "${track.title}".`,
        type: 'info'
      });
    } else {
      setPlayingTrackId(track.id);
      addToast({
        title: 'Playing 5.1 Spatial Audio Stream',
        description: `Streaming "${track.title}" • 48kHz Dolby Atmos Spatial Binaural.`,
        type: 'info'
      });
    }
  };

  const handleGenerateNewMusicVariation = () => {
    setIsGeneratingMusic(true);
    addToast({
      title: 'Composing Neural Soundtrack',
      description: `Generating custom ${musicGenre} score with ${musicMood} mood (${musicDurationSeconds}s target)...`,
      type: 'info'
    });

    setTimeout(() => {
      const newId = `track-${Date.now()}`;
      const newTrack: MusicTrackItem = {
        id: newId,
        title: `${musicMood.split(' ')[0]} Odyssey (${musicGenre.split(' ')[0]} Mix)`,
        genre: musicGenre,
        mood: musicMood,
        duration: `${Math.floor(musicDurationSeconds / 60)}:${(musicDurationSeconds % 60).toString().padStart(2, '0')}`,
        durationSeconds: musicDurationSeconds,
        bpm: 132,
        key: 'E Minor',
        model: 'Suno V3 Neural Orchestrator',
        waveform: [40, 70, 90, 85, 95, 100, 80, 60, 90, 95, 100, 75, 85, 95, 70, 65, 80, 95, 90, 80, 70, 85, 60, 45]
      };

      setMusicTracks((prev) => [newTrack, ...prev]);
      setSelectedTrackId(newId);
      setIsGeneratingMusic(false);
      addToast({
        title: 'Original Soundtrack Generated!',
        description: `"${newTrack.title}" added to your project audio stems.`,
        type: 'success'
      });
    }, 1800);
  };

  // Step 7 Voice Studio & Subtitle State
  const [selectedVoiceModel, setSelectedVoiceModel] = useState<string>('Adam (Deep Synth / Lead Operative)');
  const [voiceLanguage, setVoiceLanguage] = useState<string>('English (US Studio 48kHz)');
  const [previewingVoiceId, setPreviewingVoiceId] = useState<string | null>(null);
  const [subtitleViewMode, setSubtitleViewMode] = useState<'timeline' | 'list'>('timeline');
  const [subtitlesLanguage, setSubtitlesLanguage] = useState<string>('English (SDH)');
  const [subtitleCues, setSubtitleCues] = useState([
    { id: 'sub-1', time: '00:02.500 - 00:06.100', startSec: 2.5, endSec: 6.1, speaker: 'NOVAK', text: 'Primary quantum reactor core breached. The entity is adapting.' },
    { id: 'sub-2', time: '00:07.000 - 00:10.450', startSec: 7.0, endSec: 10.45, speaker: 'AI DISPATCH', text: 'Lockdown initiated. Containment purge in 45 seconds.' },
    { id: 'sub-3', time: '00:12.200 - 00:16.800', startSec: 12.2, endSec: 16.8, speaker: 'NOVAK', text: 'Reroute auxiliary power to the plasma coils. Now!' },
    { id: 'sub-4', time: '00:18.000 - 00:22.500', startSec: 18.0, endSec: 22.5, speaker: 'COMMAND', text: 'Authorization code verified. Neural shield engaged.' }
  ]);

  const availableVoices = [
    { id: 'voice-1', name: 'Adam', role: 'Deep Synth / Lead Operative', gender: 'Male', previewText: 'Primary quantum reactor core breached. The entity is adapting.' },
    { id: 'voice-2', name: 'Rachel', role: 'Velvet Cyan / Narrator', gender: 'Female', previewText: 'In the year 2099, the boundary between machine and soul dissolved.' },
    { id: 'voice-3', name: 'Antony', role: 'Gritty Noir / Tactical Veteran', gender: 'Male', previewText: 'Keep your shields up. They are waiting for us in the lower district.' },
    { id: 'voice-4', name: 'Bella', role: 'Ethereal AI / Spatial Dispatch', gender: 'Female', previewText: 'Lockdown initiated. System containment purge in 45 seconds.' },
    { id: 'voice-5', name: 'Sam', role: 'Youthful Rebel / Tech Hacker', gender: 'Non-Binary', previewText: 'I bypassed their mainframe encryption. We have a clear exit route.' }
  ];

  const handleAuditionVoice = (voiceId: string, name: string) => {
    if (previewingVoiceId === voiceId) {
      setPreviewingVoiceId(null);
      addToast({ title: 'Voice Audition Stopped', description: `Halted preview for ${name}.`, type: 'info' });
    } else {
      setPreviewingVoiceId(voiceId);
      addToast({
        title: `Playing Voice Audition: ${name}`,
        description: `48kHz studio dialogue sample in ${voiceLanguage}.`,
        type: 'info'
      });
      setTimeout(() => {
        setPreviewingVoiceId(null);
      }, 4000);
    }
  };

  const handleAutoTranscribeWhisper = () => {
    addToast({
      title: 'Whisper v3 AI Auto-Transcription',
      description: 'Aligning timecodes to actor dialogue tracks...',
      type: 'info'
    });
    setTimeout(() => {
      addToast({
        title: 'Dialogue Cues Aligned',
        description: 'All scene speech stems time-synchronized with sub-millisecond precision.',
        type: 'success'
      });
    }, 1200);
  };

  // Step 8 State (Poster & Thumbnail Studio)
  interface PosterItem {
    id: string;
    title: string;
    aspectRatio: '2:3' | '16:9' | '1:1';
    aspectRatioLabel: string;
    url: string;
    tagline: string;
    typographyStyle: string;
    lutProfile: string;
    filmGrain: number;
    dimensions: string;
  }

  const [posterAspectRatioFilter, setPosterAspectRatioFilter] = useState<'all' | '2:3' | '16:9' | '1:1'>('all');
  const [selectedPosterId, setSelectedPosterId] = useState<string>('poster-1');
  const [isRegeneratingPosters, setIsRegeneratingPosters] = useState<boolean>(false);
  const [showEditPosterModal, setShowEditPosterModal] = useState<boolean>(false);
  const [editingPoster, setEditingPoster] = useState<PosterItem | null>(null);

  const [postersList, setPostersList] = useState<PosterItem[]>([
    {
      id: 'poster-1',
      title: 'Neon Odyssey: Primary Theatrical Key Art',
      aspectRatio: '2:3',
      aspectRatioLabel: 'Theatrical Poster (2:3)',
      url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1000&auto=format&fit=crop&q=80',
      tagline: 'IN A WORLD OF SHADOWS, ONE OPERATIVE WILL CHANGE EVERYTHING',
      typographyStyle: 'Cyberpunk Neon Glow',
      lutProfile: 'Blade Runner Neon Noir',
      filmGrain: 40,
      dimensions: '3840 x 5760 (8K Print Ready)'
    },
    {
      id: 'poster-2',
      title: 'Blade Runner Cyber Hero (Alternate)',
      aspectRatio: '2:3',
      aspectRatioLabel: 'Theatrical Poster (2:3)',
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1000&auto=format&fit=crop&q=80',
      tagline: 'HUMANITY WAS JUST THE PROTOTYPE',
      typographyStyle: 'Anamorphic Gold Serif',
      lutProfile: 'Matrix Emerald Phosphor',
      filmGrain: 35,
      dimensions: '3840 x 5760 (8K Print Ready)'
    },
    {
      id: 'poster-3',
      title: 'Streaming Catalog Hero Banner (Wide)',
      aspectRatio: '16:9',
      aspectRatioLabel: 'Streaming Banner (16:9)',
      url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&auto=format&fit=crop&q=80',
      tagline: 'WATCH IN DOLBY ATMOS & 4K HDR',
      typographyStyle: 'Futuristic Bold Sans',
      lutProfile: 'Blade Runner Neon Noir',
      filmGrain: 25,
      dimensions: '7680 x 4320 (8K Ultra HD)'
    },
    {
      id: 'poster-4',
      title: 'Quantum Reactor Breach (Cinematic Panorama)',
      aspectRatio: '16:9',
      aspectRatioLabel: 'Streaming Banner (16:9)',
      url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&auto=format&fit=crop&q=80',
      tagline: 'THE SINGULARITY CANNOT BE CONTAINED',
      typographyStyle: 'Cyberpunk Neon Glow',
      lutProfile: 'Kubrick Symmetry Gold',
      filmGrain: 30,
      dimensions: '7680 x 4320 (8K Ultra HD)'
    },
    {
      id: 'poster-5',
      title: 'Social Media & Mobile Feed Square Art',
      aspectRatio: '1:1',
      aspectRatioLabel: 'Social Square (1:1)',
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80',
      tagline: 'STREAMING WORLDWIDE ON AIFLIX',
      typographyStyle: 'Minimalist Ultra-Clean',
      lutProfile: 'Blade Runner Neon Noir',
      filmGrain: 20,
      dimensions: '4000 x 4000 (4K Square)'
    },
    {
      id: 'poster-6',
      title: 'Novak LoRA Character Focus Poster',
      aspectRatio: '2:3',
      aspectRatioLabel: 'Theatrical Poster (2:3)',
      url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1000&auto=format&fit=crop&q=80',
      tagline: 'NO ONE ESCAPES THE SECTOR PURGE',
      typographyStyle: 'Anamorphic Gold Serif',
      lutProfile: 'Dune Desert Amber',
      filmGrain: 45,
      dimensions: '3840 x 5760 (8K Print Ready)'
    }
  ]);

  const handleSelectPoster = (poster: PosterItem) => {
    setSelectedPosterId(poster.id);
    updateDraft({ selectedPosterUrl: poster.url });
    addToast({
      title: 'Primary Poster Selected',
      description: `"${poster.title}" set as official catalog key art.`,
      type: 'success'
    });
  };

  const handleDownloadPoster = (poster: PosterItem) => {
    addToast({
      title: 'Downloading High-Resolution Master',
      description: `Exporting "${poster.title}" (${poster.dimensions}) as lossless PNG...`,
      type: 'info'
    });
    setTimeout(() => {
      addToast({
        title: 'Download Complete',
        description: `Lossless print-ready master saved to downloads.`,
        type: 'success'
      });
    }, 1500);
  };

  const handleRegeneratePosters = () => {
    setIsRegeneratingPosters(true);
    addToast({
      title: 'Midjourney v6 Neural Synthesis',
      description: 'Generating fresh cinematic key art compositions...',
      type: 'info'
    });
    setTimeout(() => {
      setIsRegeneratingPosters(false);
      addToast({
        title: 'New Poster Variations Ready',
        description: 'Synthesized 6 new 8K theatrical poster variations.',
        type: 'success'
      });
    }, 2000);
  };

  const handleSaveEditedPoster = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPoster) return;

    setPostersList((prev) =>
      prev.map((p) => (p.id === editingPoster.id ? editingPoster : p))
    );
    setShowEditPosterModal(false);
    addToast({
      title: 'Poster Art Updated',
      description: `Saved typography & color grading settings for "${editingPoster.title}".`,
      type: 'success'
    });
  };

  const handleUploadCustomPoster = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const newPoster: PosterItem = {
        id: `poster-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ''),
        aspectRatio: '2:3',
        aspectRatioLabel: 'Theatrical Poster (2:3)',
        url: dataUrl,
        tagline: 'CUSTOM UPLOADED THEATRICAL ART',
        typographyStyle: 'Cyberpunk Neon Glow',
        lutProfile: 'Blade Runner Neon Noir',
        filmGrain: 30,
        dimensions: 'Custom File Upload (Lossless)'
      };

      setPostersList((prev) => [newPoster, ...prev]);
      setSelectedPosterId(newPoster.id);
      updateDraft({ selectedPosterUrl: dataUrl });
      addToast({
        title: 'Custom Poster Uploaded',
        description: `"${newPoster.title}" loaded and set as active cover.`,
        type: 'success'
      });
    };
    reader.readAsDataURL(file);
  };

  // Step 9 State (Project Preview & Submission Modal)
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [confirmAgreement, setConfirmAgreement] = useState<boolean>(true);
  const [autoPublishLive, setAutoPublishLive] = useState<boolean>(true);
  const [distributionChannel, setDistributionChannel] = useState<string>('AIflix Public Catalog (Worldwide Streaming)');
  const [isPlayingPreview, setIsPlayingPreview] = useState<boolean>(false);
  const [previewCurrentTime, setPreviewCurrentTime] = useState<number>(18);

  const handleTogglePlayPreview = () => {
    setIsPlayingPreview(!isPlayingPreview);
    addToast({
      title: !isPlayingPreview ? 'Streaming Master 4K Video Preview' : 'Preview Playback Paused',
      description: !isPlayingPreview
        ? 'Real-time playback with 5.1 Dolby Atmos and time-aligned subtitles.'
        : 'Video playback halted.',
      type: 'info'
    });
  };

  const handleConfirmFinalSubmission = () => {
    setShowSubmitModal(false);
    handleFinalRenderAndPublish();
  };

  const handleNextStep = () => {
    if (currentStep < 9) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveNewCharacter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCharName.trim()) return;

    addCharacterToDraft({
      name: newCharName,
      role: newCharRole,
      avatarUrl: newCharAvatar,
      traits: newCharTraits.split(',').map((t) => t.trim()).filter(Boolean),
      voiceModel: newCharVoice,
      consistencyToken: newCharLora || 'LORA_CUSTOM_V1'
    });

    setShowAddCharacterModal(false);
    setNewCharName('');
    addToast({
      title: 'Cast Member Added',
      description: `"${newCharName}" LoRA consistency profile locked to project.`,
      type: 'success'
    });
  };

  const handleAiAutoScript = () => {
    setIsGeneratingScript(true);
    setTimeout(() => {
      setIsGeneratingScript(false);
      const variations = [
        `SCENE 1 - INT. ORBITAL RESEARCH CORE - CONTINUOUS\nFluorescent emergency conduits flicker emerald in the vacuum gloom. SGT. VALERIE NOVAK (32, augmented reflex chassis) adjusts her polarized visor.\n\nNOVAK\n(neural comms)\nPrimary quantum reactor core breached. The synthetic entity is learning our evasion vectors.\n\nAI DISPATCH (V.O.)\nLockdown initiated. Containment purge in 45 seconds.\n\nNOVAK draws her kinetic pulse carbine, advancing into the cryogenic mist.\n\nSCENE 2 - INT. SUB-LEVEL CENTRAL MATRIX - MOMENTS LATER\nThe hive mind consciousness crystallizes in holographic rings above the mainframe.\n\nENTITY\n(spatial acoustic resonance)\nYou brought weapons into a cathedral of thought, Sergeant.`,

        `SCENE 1 - EXT. SECTOR 4 SKYLINE - NIGHT\nAcid rain sizzles against the carbon chassis of an unmarked spinner. JINZO (40s, retired cyber-detective) exhales vapor into the neon glow.\n\nJINZO\nEvery line of code in this city has a price. Some cost credits. Some cost souls.\n\nAn encrypted transmission blinks amber on his retinal HUD.\n\nINFORMANT (V.O.)\nThey found the memory cache, Jinzo. You have three minutes before the hounds arrive.\n\nSCENE 2 - INT. ABANDONED SUBWAY CONCOURSE - CONTINUOUS\nFluorescent fixtures hum. Footsteps echo through the subterranean flooded tiles.`,

        `SCENE 1 - INT. DEEP SPACE PROBE ODYSSEY - EVENT HORIZON\nStarlight distorts into impossible geometric spirals outside the panoramic viewport. DR. ASTRID VANCE watches the quantum singularity pulse.\n\nASTRID\n(into audio log)\nTelemetry confirms time dilation factor of 1:4000. If anyone receives this... I am already a ghost.\n\nCOMPUTER\nProximity alert. Temporal anomaly detected at starboard quadrant.\n\nASTRID\nMagnify optical feed. That's... that is my own ship from yesterday.`
      ];

      const chosen = variations[Math.floor(Math.random() * variations.length)];
      updateDraft({ generatedScript: chosen });
      addToast({
        title: 'Script Synthesized via Claude 3.5 Sonnet',
        description: 'New screenplay revision loaded with scene markers and dialogue.',
        type: 'success'
      });
    }, 600);
  };

  const handleFinalRenderAndPublish = () => {
    if (user.aiCredits < 120) {
      addToast({
        title: 'Insufficient GPU Credits',
        description: 'You need at least 120 GPU render credits to produce a 4K AI movie.',
        type: 'error'
      });
      return;
    }

    startAiGenerationSimulation(() => {
      deductCredits(120);
      const saved = saveDraftAsProject();
      setCreatedProjectId(saved.id);
      setShowCelebrationModal(true);
      addToast({
        title: '4K AI Film Render Complete & Published!',
        description: `"${saved.title}" is now streaming live in the AIflix catalog.`,
        type: 'success'
      });
    });
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. TOP WIZARD NAVIGATION BAR */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-5 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/creator')}
              className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Return to Studio Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="purple" size="xs">Step {currentStep} of 9</Badge>
                <h1 className="text-base sm:text-lg font-extrabold text-white font-display">
                  {PIPELINE_STEPS[currentStep - 1].name}
                </h1>
              </div>
              <p className="text-xs text-slate-400">
                AI Filmmaking Pipeline • Project: <strong className="text-cyan-300">{activeDraft.title || 'Untitled AI Project'}</strong>
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 self-end md:self-center">
            {currentStep > 1 && (
              <Button size="sm" variant="outline" onClick={handlePrevStep} leftIcon={<ArrowLeft className="w-4 h-4" />}>
                Previous Step
              </Button>
            )}

            {currentStep < 9 ? (
              <Button size="sm" variant="cyan" onClick={handleNextStep} rightIcon={<ArrowRight className="w-4 h-4" />} className="font-bold">
                Next: {PIPELINE_STEPS[currentStep].name}
              </Button>
            ) : (
              <Button
                size="sm"
                variant="cyan"
                isLoading={isGenerating}
                onClick={handleFinalRenderAndPublish}
                leftIcon={<Sparkles className="w-4 h-4" />}
                className="font-bold shadow-lg shadow-cyan-950/80"
              >
                Render & Publish 4K
              </Button>
            )}
          </div>
        </div>

        {/* 2. NINE-STEP HORIZONTAL STEP TRACKER */}
        <div className="overflow-x-auto no-scrollbar p-3 rounded-2xl bg-[#080a14] border border-purple-500/20">
          <div className="flex items-center justify-between min-w-[760px] gap-2">
            {PIPELINE_STEPS.map((step) => {
              const Icon = step.icon;
              const isCompleted = currentStep > step.id;
              const isCurrent = currentStep === step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className={`flex-1 flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-purple-950/80 border border-cyan-400 text-cyan-300 shadow-md'
                      : isCompleted
                      ? 'text-emerald-400 hover:bg-slate-900'
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                    isCurrent
                      ? 'bg-cyan-400 text-slate-950 shadow-[0_0_8px_#00f0ff]'
                      : isCompleted
                      ? 'bg-emerald-950 border border-emerald-500 text-emerald-400'
                      : 'bg-slate-800 text-slate-400'
                  }`}>
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-[10px] font-bold tracking-tight text-center truncate max-w-[80px]">
                    {step.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. STEP CONTENT INTERFACES */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6">
          {/* STEP 1: CONCEPT & SETUP */}
          {currentStep === 1 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-xl font-extrabold text-white">Step 1: Creative Concept, Setup & Formats</h2>
                <p className="text-xs text-slate-400">Establish the creative foundation, cinema ratio, audio language, and core prompt anchor.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Production Title</label>
                    <input
                      type="text"
                      value={activeDraft.title || ''}
                      onChange={(e) => updateDraft({ title: e.target.value })}
                      placeholder="e.g. Quantum Singularity: 2099"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080a14] border border-purple-500/30 text-sm text-white focus:outline-hidden focus:border-cyan-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Logline / Synopsis</label>
                    <textarea
                      rows={3}
                      value={activeDraft.description || ''}
                      onChange={(e) => updateDraft({ description: e.target.value })}
                      placeholder="Describe the central conflict and dramatic premise..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Content Type</label>
                      <select
                        value={contentType}
                        onChange={(e) => {
                          const val = e.target.value as 'Movie' | 'Web Series' | 'Short Film' | 'Trailer';
                          setContentType(val);
                          updateDraft({ contentType: val });
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer font-semibold"
                      >
                        <option value="Short Film">Short Film (Single-Scene / Narrative)</option>
                        <option value="Web Series">Web Series (Episodic Arc)</option>
                        <option value="Movie">Movie (Theatrical 3-Act 4K)</option>
                        <option value="Trailer">Trailer (Promotional Teaser)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Genre</label>
                      <select
                        value={genre}
                        onChange={(e) => {
                          setGenre(e.target.value);
                          updateDraft({ genre: e.target.value });
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer"
                      >
                        <option value="Cyberpunk">Cyberpunk / Sci-Fi</option>
                        <option value="Space Opera">Space Opera</option>
                        <option value="Anime Synth">Anime Synthwave</option>
                        <option value="Dark Fantasy">Dark Fantasy</option>
                        <option value="Psychological Thriller">Psychological Thriller</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Target Duration</label>
                      <select
                        value={durationTarget}
                        onChange={(e) => {
                          setDurationTarget(e.target.value);
                          updateDraft({ durationTarget: e.target.value });
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer"
                      >
                        <option value="10m Short Film">10m Short Film (120 Credits)</option>
                        <option value="25m Episodic Pilot">25m Episodic Pilot (280 Credits)</option>
                        <option value="90m Feature Film">90m Feature Film (850 Credits)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Master Language</label>
                      <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer"
                      >
                        <option value="English (Original Neural Master)">English (Master)</option>
                        <option value="Japanese (Neural Anime Dub)">Japanese</option>
                        <option value="Spanish (Castilian Studio)">Spanish</option>
                        <option value="German (Berlin Synth)">German</option>
                        <option value="Hindi (Bollywood Neural)">Hindi</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Right Column: Aspect Ratio, Style & Tone */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Cinematic Aspect Ratio</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { ratio: '2.39:1' as AspectRatio, name: 'Anamorphic', desc: 'Theatrical 4K' },
                        { ratio: '16:9' as AspectRatio, name: 'Standard UHD', desc: 'Streaming' },
                        { ratio: '9:16' as AspectRatio, name: 'Vertical Reel', desc: 'Mobile Feed' }
                      ].map((item) => (
                        <button
                          key={item.ratio}
                          type="button"
                          onClick={() => {
                            setAspectRatio(item.ratio);
                            updateDraft({ aspectRatio: item.ratio });
                          }}
                          className={`p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${
                            aspectRatio === item.ratio
                              ? 'bg-purple-950/80 border-cyan-400 text-white shadow-md'
                              : 'bg-[#080a14] border-purple-500/20 text-slate-400'
                          }`}
                        >
                          <div className="font-mono font-bold text-white text-xs">{item.ratio}</div>
                          <div className="text-[11px] text-slate-200 font-semibold">{item.name}</div>
                          <div className="text-[9px] text-slate-500">{item.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Visual Style Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Visual Aesthetic Style</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        { id: 'Cyberpunk', label: 'Cyberpunk Neon' },
                        { id: 'Cinematic Photoreal', label: 'Photoreal 8K' },
                        { id: 'Anime/Cell-shaded', label: 'Anime Synth' },
                        { id: 'Surreal 3D', label: 'Surreal 3D Dark' },
                        { id: 'Vintage 35mm', label: 'Vintage 35mm' }
                      ].map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            setVisualStyle(st.id as any);
                            updateDraft({ visualStyle: st.id as any });
                          }}
                          className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer text-left truncate ${
                            visualStyle === st.id
                              ? 'bg-cyan-500 text-slate-950 shadow-md font-extrabold'
                              : 'bg-[#080a14] border border-purple-500/20 text-slate-300 hover:border-purple-500/40'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tone Selector */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Narrative Tone & Mood</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {[
                        { id: 'Dark & Gripping', label: 'Dark & Gripping' },
                        { id: 'Adrenaline Action', label: 'Adrenaline Action' },
                        { id: 'Philosophical', label: 'Philosophical Sci-Fi' },
                        { id: 'Eerie Horror', label: 'Eerie Horror' },
                        { id: 'Heartfelt Drama', label: 'Heartfelt Drama' }
                      ].map((tn) => (
                        <button
                          key={tn.id}
                          type="button"
                          onClick={() => {
                            setTone(tn.id as any);
                            updateDraft({ tone: tn.id as any });
                          }}
                          className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer text-left truncate ${
                            tone === tn.id
                              ? 'bg-purple-600 text-white shadow-md'
                              : 'bg-[#080a14] border border-purple-500/20 text-slate-300 hover:border-purple-500/40'
                          }`}
                        >
                          {tn.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. ADVANCED AI PROMPT EDITOR & GENERATION SETTINGS */}
              <div className="pt-6 border-t border-slate-800 space-y-6">
                <div className="flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-extrabold text-white uppercase tracking-wider">
                    Master AI Prompt & Generation Hyperparameters
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Master Prompt Editor & Quick Preset Tags */}
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Master Positive Prompt Anchor</label>
                        <span className="text-[10px] font-mono text-cyan-400">Tokens: ~42 / 250</span>
                      </div>
                      <textarea
                        rows={4}
                        value={activeDraft.aiPrompt || ''}
                        onChange={(e) => updateDraft({ aiPrompt: e.target.value })}
                        placeholder="e.g. Master shot filmed on Arri Alexa 35mm, anamorphic lens flare, volumetric neon fog, rain reflections, photorealistic 8K, high contrast cinematic..."
                        className="w-full p-3 rounded-2xl bg-[#080a14] border border-purple-500/30 text-xs text-cyan-100 focus:outline-hidden focus:border-cyan-400 leading-relaxed font-mono"
                      />
                    </div>

                    {/* Quick Inject Token Chips */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] text-slate-400 font-bold uppercase">Quick-Inject Style Tags:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'Arri Alexa 35mm',
                          'Volumetric Godrays',
                          'Neon Noir Reflections',
                          'Photorealistic 8K',
                          'Octane Render Engine',
                          'IMAX 70mm Panavision',
                          'Blade Runner Color Palette'
                        ].map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => {
                              const current = activeDraft.aiPrompt || '';
                              const updated = current ? `${current}, ${tag}` : tag;
                              updateDraft({ aiPrompt: updated });
                            }}
                            className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-400 text-[10px] text-slate-300 hover:text-white transition-colors cursor-pointer"
                          >
                            + {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Negative Prompt */}
                    <div className="space-y-1.5 pt-1">
                      <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Negative Prompt (Unwanted Artifacts)</label>
                      <input
                        type="text"
                        value={negativePrompt}
                        onChange={(e) => setNegativePrompt(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-rose-300 font-mono focus:outline-hidden focus:border-rose-400"
                      />
                    </div>
                  </div>

                  {/* Generation Hyperparameters Controls */}
                  <div className="space-y-4 p-5 rounded-2xl bg-[#080a14] border border-purple-500/20">
                    <div className="text-xs font-extrabold text-white flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-purple-400" /> Advanced Neural Settings
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span className="font-semibold">Prompt Guidance Scale (CFG)</span>
                        <span className="font-mono text-cyan-400 font-bold">{cfgScale} (Balanced Fidelity)</span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={20}
                        step={0.5}
                        value={cfgScale}
                        onChange={(e) => setCfgScale(parseFloat(e.target.value))}
                        className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span className="font-semibold">Diffusion Sampling Steps</span>
                        <span className="font-mono text-purple-400 font-bold">{samplingSteps} Steps (High Res)</span>
                      </div>
                      <input
                        type="range"
                        min={20}
                        max={50}
                        step={5}
                        value={samplingSteps}
                        onChange={(e) => setSamplingSteps(parseInt(e.target.value))}
                        className="w-full accent-purple-500 bg-slate-800 rounded-lg cursor-pointer"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-400 uppercase">Camera Optics Simulator</label>
                        <select
                          value={cameraOptics}
                          onChange={(e) => setCameraOptics(e.target.value)}
                          className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 cursor-pointer"
                        >
                          <option value="Arri Alexa 35mm Anamorphic T1.5">Arri Alexa 35mm T1.5</option>
                          <option value="Panavision 70mm IMAX Ultra">Panavision 70mm IMAX</option>
                          <option value="Zeiss Master Prime 50mm">Zeiss Prime 50mm</option>
                          <option value="Cooke Vintage 2x Anamorphic">Cooke Vintage 2x</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-400 uppercase">Neural Seed Lock</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={seedNumber}
                            onChange={(e) => setSeedNumber(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300 focus:outline-hidden"
                          />
                          <button
                            type="button"
                            onClick={() => setSeedNumber(Math.floor(10000000 + Math.random() * 90000000).toString())}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-800 text-[10px] text-slate-300 hover:text-white font-bold cursor-pointer"
                            title="Randomize Seed"
                          >
                            Dice
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: SCRIPT & NARRATIVE LLM */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 2: Script Generator & Screenplay Editor</h2>
                  <p className="text-xs text-slate-400">Direct Claude 3.5 Sonnet to generate 3-act scripts, or edit industry-standard scene blocks.</p>
                </div>

                {/* Main Generation & Action Buttons */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    size="sm"
                    variant={isEditingScript ? 'cyan' : 'outline'}
                    onClick={() => setIsEditingScript(!isEditingScript)}
                    leftIcon={<Edit3 className="w-4 h-4" />}
                    className="font-bold"
                  >
                    {isEditingScript ? 'Visual Preview Mode' : 'Direct Edit Mode'}
                  </Button>

                  <Button
                    size="sm"
                    variant="cyan"
                    isLoading={isGeneratingScript}
                    onClick={handleAiAutoScript}
                    leftIcon={<RefreshCw className={`w-4 h-4 ${isGeneratingScript ? 'animate-spin' : ''}`} />}
                    className="font-bold shadow-md"
                  >
                    {activeDraft.generatedScript ? 'Regenerate Script' : 'Generate with Claude 3.5'}
                  </Button>
                </div>
              </div>

              {/* Script Directive Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-2xl bg-[#080a14] border border-purple-500/20">
                <div className="md:col-span-2 space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Screenplay Narrative Prompt</label>
                  <input
                    type="text"
                    value={scriptPrompt}
                    onChange={(e) => setScriptPrompt(e.target.value)}
                    placeholder="e.g. Focus on cybernetic rebellion, tension escalation in the server core..."
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-mono"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Narrative Arc Structure</label>
                  <select
                    value={scriptActStructure}
                    onChange={(e) => setScriptActStructure(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer font-semibold"
                  >
                    <option value="3-Act Theatrical Structure">3-Act Theatrical Structure</option>
                    <option value="5-Beat Episodic Arc">5-Beat Episodic Arc</option>
                    <option value="Cold Open & Cliffhanger">Cold Open & Cliffhanger</option>
                    <option value="Non-Linear Sci-Fi">Non-Linear Sci-Fi</option>
                  </select>
                </div>
              </div>

              {/* Screenplay Content Body (Edit Mode vs Visual Reader Mode) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      {isEditingScript ? 'Screenplay Editor (Fountain / Final Draft Format)' : 'Rendered Screenplay & Dialogue Reader'}
                    </label>
                    <Badge variant={isEditingScript ? 'cyan' : 'green'} size="xs">
                      {isEditingScript ? 'LIVE EDITING' : 'FORMATTED PREVIEW'}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                    <span>Scenes: <strong>2 Scenes</strong></span>
                    <span>•</span>
                    <span>Words: <strong>{(activeDraft.generatedScript || '').split(/\s+/).filter(Boolean).length} Words</strong></span>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(activeDraft.generatedScript || '');
                        addToast({ title: 'Script Copied', description: 'Screenplay copied to clipboard.', type: 'info' });
                      }}
                      className="text-cyan-400 hover:underline cursor-pointer"
                    >
                      Copy Script
                    </button>
                  </div>
                </div>

                {isEditingScript ? (
                  <textarea
                    rows={14}
                    value={activeDraft.generatedScript || ''}
                    onChange={(e) => updateDraft({ generatedScript: e.target.value })}
                    placeholder="SCENE 1 - EXT. NEO TOKYO - NIGHT..."
                    className="w-full p-4 rounded-2xl bg-[#080a14] border border-purple-500/30 text-xs sm:text-sm text-cyan-100 font-mono focus:outline-hidden focus:border-cyan-400 leading-relaxed"
                  />
                ) : (
                  <div className="p-6 rounded-2xl bg-[#080a14] border border-purple-500/30 font-mono text-xs sm:text-sm leading-relaxed space-y-4 max-h-[420px] overflow-y-auto">
                    {(activeDraft.generatedScript || '').split('\n\n').map((block, bIdx) => (
                      <div
                        key={bIdx}
                        className={
                          block.startsWith('SCENE') || block.startsWith('INT.') || block.startsWith('EXT.')
                            ? 'font-extrabold text-cyan-300 uppercase tracking-wider bg-slate-900/80 p-2 rounded-xl border border-cyan-500/20'
                            : block.includes('(neural comms)') || block.includes('(spatial acoustic resonance)')
                            ? 'text-purple-300 pl-8'
                            : 'text-slate-300'
                        }
                      >
                        {block}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 3: SYNTHETIC CHARACTER CASTING & LORA */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 3: Synthetic Character Studio & LoRA Consistency</h2>
                  <p className="text-xs text-slate-400">Cast synthetic actors, configure facial appearance weights, traits, and ElevenLabs voices.</p>
                </div>

                <Button
                  size="sm"
                  variant="cyan"
                  onClick={() => setShowAddCharacterModal(true)}
                  leftIcon={<Plus className="w-4 h-4" />}
                  className="font-bold shadow-md"
                >
                  Cast New Actor / LoRA Mesh
                </Button>
              </div>

              {/* Character Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeDraft.characters?.map((char) => (
                  <div
                    key={char.id}
                    className="p-5 rounded-3xl bg-[#080a14] border border-purple-500/25 space-y-4 relative group hover:border-cyan-400 transition-all shadow-xl"
                  >
                    <div className="flex items-start gap-4">
                      <div className="relative shrink-0 group/avatar">
                        <img
                          src={char.avatarUrl}
                          alt={char.name}
                          className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-400 shadow-lg"
                        />
                        <div className="absolute -bottom-1.5 -right-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-[8px] font-extrabold text-slate-950 uppercase tracking-tight">
                          MESH LOCKED
                        </div>

                        {/* Hover action to upload new avatar */}
                        <label className="absolute inset-0 bg-black/70 rounded-2xl opacity-0 group-hover/avatar:opacity-100 transition-opacity flex flex-col items-center justify-center cursor-pointer text-cyan-300">
                          <Upload className="w-4 h-4" />
                          <span className="text-[8px] font-bold mt-0.5">Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleFileUploadForExistingCharacter(file, char.id);
                            }}
                          />
                        </label>
                      </div>

                      <div className="space-y-1 min-w-0 flex-1">
                        <h4 className="text-base font-extrabold text-white truncate">{char.name}</h4>
                        <p className="text-xs text-purple-300 font-semibold truncate">{char.role}</p>
                        <div className="inline-flex items-center gap-1 text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded-lg border border-cyan-500/30">
                          <span>Token:</span>
                          <strong>{char.consistencyToken}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Traits & Appearance */}
                    <div className="space-y-2 pt-2 border-t border-slate-800/80">
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                        Character Traits & Appearance:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {char.traits.map((trait, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-purple-950/60 border border-purple-500/30 text-[10px] text-purple-200 font-medium"
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Voice Model & Audio Preview */}
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-slate-300 font-semibold truncate">
                          <Mic className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="truncate">{char.voiceModel}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            addToast({
                              title: `Voice Sample: ${char.voiceModel}`,
                              description: 'Playing 48kHz neural dialogue preview track...',
                              type: 'info'
                            });
                          }}
                          className="px-2 py-0.5 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-500/30 text-[10px] font-bold hover:bg-cyan-900 transition-colors cursor-pointer shrink-0"
                        >
                          Preview Voice
                        </button>
                      </div>

                      {/* Mock Waveform */}
                      <div className="flex items-center gap-0.5 h-4 justify-between px-1">
                        {[40, 70, 30, 90, 60, 100, 45, 80, 25, 95, 50, 75, 35, 85, 60, 40].map((h, wIdx) => (
                          <div
                            key={wIdx}
                            className="w-1 bg-cyan-400/60 rounded-full"
                            style={{ height: `${h}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => removeDraftCharacter(char.id)}
                      className="absolute top-3 right-3 p-1.5 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Remove Character"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* LoRA Facial Consistency & Identity Locking Settings */}
              <div className="p-5 rounded-3xl bg-[#080a14] border border-purple-500/20 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-purple-400" />
                    <h3 className="text-sm font-extrabold text-white">Cross-Scene Actor Consistency & LoRA Hyperparameters</h3>
                  </div>
                  <Badge variant="purple" size="xs">
                    Multi-Angle 3D Keypoint Mesh
                  </Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span>LoRA Consistency Weight</span>
                      <span className="font-mono text-cyan-400 font-bold">{loraStrength} (Locked)</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={1.0}
                      step={0.05}
                      value={loraStrength}
                      onChange={(e) => setLoraStrength(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-300">Facial Keypoints Locked</div>
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400 flex items-center justify-between">
                      <span>468 Landmarks Active</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs text-slate-300">Identity Drift Protection</div>
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300 flex items-center justify-between">
                      <span>Threshold: 0.05 Max Δ</span>
                      <Badge variant="green" size="xs">ENABLED</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: STORYBOARDING & KEYFRAMES */}
          {currentStep === 4 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 4: Storyboard Studio & Keyframe Sequencing</h2>
                  <p className="text-xs text-slate-400">Drag to reorder shots, upload custom keyframes, and configure individual durations.</p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="cyan"
                    onClick={() => {
                      addSceneToDraft({
                        title: `Scene #${(activeDraft.scenes?.length || 0) + 1}: Quantum Pursuit`,
                        prompt: 'Cinematic wide lens tracking shot of speeding neon hover-car through rain, wet asphalt reflections, 4K.',
                        imageUrl: mockKeyframePlaceholders[(activeDraft.scenes?.length || 0) % mockKeyframePlaceholders.length],
                        durationSeconds: 5,
                        cameraMovement: 'Orbital Track',
                        lighting: 'Neon Noir',
                        status: 'rendered'
                      });
                    }}
                    leftIcon={<Plus className="w-4 h-4" />}
                    className="font-bold shadow-md"
                  >
                    Add Storyboard Scene
                  </Button>
                </div>
              </div>

              {/* Storyboard Timeline Telemetry Bar */}
              <div className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-3 text-slate-300">
                  <span>Total Shots: <strong className="text-white">{activeDraft.scenes?.length || 0} Scenes</strong></span>
                  <span>•</span>
                  <span>Sequence Runtime: <strong className="text-cyan-400">{(activeDraft.scenes || []).reduce((acc, s) => acc + (s.durationSeconds || 0), 0)}s</strong></span>
                  <span>•</span>
                  <span className="text-[11px] text-purple-300">💡 Drag cards to reorder sequence</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="cyan" size="xs">2.39:1 CINEMATIC</Badge>
                  <Badge variant="purple" size="xs">DRAG & DROP ACTIVE</Badge>
                </div>
              </div>

              {/* Scene Cards Compact Grid (Half Size: 4 Columns on Large Screens) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                {activeDraft.scenes?.map((scene, sIdx) => (
                  <div
                    key={scene.id}
                    draggable={true}
                    onDragStart={(e) => handleDragStart(sIdx, e)}
                    onDragOver={(e) => handleDragOver(sIdx, e)}
                    onDragEnd={handleDragEnd}
                    onDrop={(e) => handleDrop(sIdx, e)}
                    className={`p-3.5 rounded-2xl bg-[#080a14] border transition-all duration-200 shadow-lg flex flex-col justify-between relative group select-none cursor-move ${
                      draggedSceneIndex === sIdx
                        ? 'opacity-40 border-cyan-400 scale-95 ring-2 ring-cyan-400'
                        : dragOverSceneIndex === sIdx
                        ? 'border-cyan-400 ring-2 ring-cyan-400/60 bg-[#10152c] scale-102'
                        : 'border-purple-500/25 hover:border-cyan-400/80 hover:bg-[#0c1022]'
                    }`}
                  >
                    {/* Compact Card Header with Drag Handle & Reorder */}
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div
                          className="p-1 -ml-1 text-slate-500 hover:text-cyan-300 cursor-grab active:cursor-grabbing"
                          title="Drag to reorder scene"
                        >
                          <GripVertical className="w-3.5 h-3.5" />
                        </div>
                        <div className="px-1.5 py-0.5 rounded-md bg-purple-950/80 border border-purple-500/30 text-[10px] font-mono font-extrabold text-cyan-300">
                          #{scene.sceneNumber}
                        </div>
                        <h4 className="text-xs font-bold text-white truncate max-w-[100px]" title={scene.title}>
                          {scene.title}
                        </h4>
                      </div>

                      {/* Quick Up/Down buttons */}
                      <div className="flex items-center gap-0.5 bg-slate-950 p-0.5 rounded-lg border border-slate-800">
                        <button
                          type="button"
                          disabled={sIdx === 0}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveSceneUp(sIdx);
                          }}
                          className="p-0.5 rounded text-slate-400 hover:text-white disabled:opacity-20 cursor-pointer"
                          title="Move earlier"
                        >
                          <ChevronUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          disabled={sIdx === (activeDraft.scenes?.length || 1) - 1}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMoveSceneDown(sIdx);
                          }}
                          className="p-0.5 rounded text-slate-400 hover:text-white disabled:opacity-20 cursor-pointer"
                          title="Move later"
                        >
                          <ChevronDown className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    {/* Image / Visual Keyframe Placeholder with Upload and Cycle */}
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800 group/img my-2">
                      <img
                        src={scene.imageUrl}
                        alt={scene.title}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                      />

                      <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono font-bold text-cyan-300">
                        {scene.durationSeconds}s
                      </div>

                      <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-purple-950/90 text-[9px] font-semibold text-purple-300 border border-purple-500/30 truncate max-w-[90px]">
                        {scene.cameraMovement}
                      </div>

                      {/* Hover overlay with Upload + Cycle buttons */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center gap-1.5 p-2">
                        <label className="px-2 py-1 rounded-lg bg-slate-900/90 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold flex items-center gap-1 hover:bg-cyan-950 transition-colors cursor-pointer">
                          <Upload className="w-3 h-3" /> Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleFileUploadForScene(file, scene.id);
                            }}
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() => handleCycleSceneImage(scene.id, scene.imageUrl)}
                          className="px-2 py-1 rounded-lg bg-slate-900/90 text-purple-300 border border-purple-500/40 text-[10px] font-bold flex items-center gap-1 hover:bg-purple-950 transition-colors cursor-pointer"
                          title="Cycle AI Image Placeholder"
                        >
                          <RefreshCw className="w-3 h-3" /> Cycle
                        </button>
                      </div>
                    </div>

                    {/* Scene Prompt & Optics */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] text-cyan-100 font-mono line-clamp-2 leading-tight bg-slate-950/80 p-2 rounded-xl border border-slate-900">
                        {scene.prompt}
                      </p>

                      <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                        <span className="truncate">🎨 {scene.lighting}</span>
                        <span className="text-cyan-400 font-bold font-mono">{scene.durationSeconds}s</span>
                      </div>
                    </div>

                    {/* Compact Duration Slider Bar */}
                    <div className="pt-2 border-t border-slate-800/80 space-y-1">
                      <input
                        type="range"
                        min={1}
                        max={15}
                        step={1}
                        value={scene.durationSeconds}
                        onChange={(e) => updateDraftScene(scene.id, { durationSeconds: parseInt(e.target.value) })}
                        className="w-full accent-cyan-400 bg-slate-800 h-1 rounded-lg cursor-pointer"
                      />
                    </div>

                    {/* Compact Action Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                      <Button
                        size="xs"
                        variant="cyan"
                        onClick={() => {
                          setEditingScene({ ...scene });
                          setShowEditSceneModal(true);
                        }}
                        leftIcon={<Edit3 className="w-3 h-3" />}
                        className="font-bold text-[10px] py-1 px-2"
                      >
                        Edit
                      </Button>

                      <button
                        type="button"
                        onClick={() => removeDraftScene(scene.id)}
                        className="p-1 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Delete Scene"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: VIDEO DIFFUSION ENGINE & GENERATION QUEUE */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Header & Controls */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 5: Video Diffusion Engine & Generation Queue</h2>
                  <p className="text-xs text-slate-400">Monitor multi-scene GPU cluster rendering, progress queues, and temporal motion fidelity.</p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    size="sm"
                    variant={isGeneratingStep5Videos ? 'outline' : 'cyan'}
                    isLoading={isGeneratingStep5Videos}
                    onClick={handleStartStep5Queue}
                    leftIcon={<Zap className="w-4 h-4 text-cyan-300" />}
                    className="font-bold shadow-md"
                  >
                    {isGeneratingStep5Videos ? 'Rendering Active...' : 'Simulate Video Render Queue'}
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setIsQueuePaused(!isQueuePaused);
                      addToast({
                        title: isQueuePaused ? 'Queue Resumed' : 'Queue Paused',
                        description: isQueuePaused ? 'GPU worker nodes re-activated.' : 'Cluster render threads held in buffer.',
                        type: 'info'
                      });
                    }}
                    leftIcon={isQueuePaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    className="font-bold"
                  >
                    {isQueuePaused ? 'Resume' : 'Pause'}
                  </Button>

                  <button
                    type="button"
                    onClick={() => {
                      setStep5Progress(0);
                      setStep5EtaSeconds(45);
                      setStep5Stage('Render queue re-initialized. Ready for dispatch.');
                      addToast({ title: 'Render Queue Reset', description: 'All scene buffers reset to queued state.', type: 'info' });
                    }}
                    className="p-2 rounded-xl bg-slate-900 border border-purple-500/20 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                    title="Reset Render Queue"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 1. CLUSTER TELEMETRY & OVERALL PROGRESS INDICATOR */}
              <div className="p-5 rounded-3xl bg-[#080a14] border border-cyan-500/30 space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#00f0ff]" />
                    <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                      Cluster Node #42 • 128x NVIDIA H100 SXM5
                    </span>
                    <Badge variant={isQueuePaused ? 'amber' : isGeneratingStep5Videos ? 'cyan' : 'green'} size="xs">
                      {isQueuePaused ? 'PAUSED' : isGeneratingStep5Videos ? 'PROCESSING QUEUE' : 'READY / IDLE'}
                    </Badge>
                  </div>

                  <div className="text-xs font-mono text-cyan-300 font-extrabold flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Estimated Remaining: <strong className="text-white">~{step5EtaSeconds}s</strong></span>
                  </div>
                </div>

                {/* Main Progress Bar & Stage Indicator */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-300 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-cyan-400 animate-spin" />
                      <span>{step5Stage}</span>
                    </span>
                    <span className="font-mono text-cyan-400 font-bold text-sm">{step5Progress}% Complete</span>
                  </div>

                  <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-purple-500/30 p-0.5 relative">
                    <div
                      className="bg-gradient-to-r from-purple-600 via-cyan-400 to-emerald-400 h-full rounded-full transition-all duration-500 shadow-[0_0_12px_#00f0ff]"
                      style={{ width: `${step5Progress}%` }}
                    />
                  </div>
                </div>

                {/* Telemetry Mock Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-900 space-y-0.5">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Sampling Rate</div>
                    <div className="text-xs font-mono font-extrabold text-cyan-300">18.4 Iter/s</div>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-900 space-y-0.5">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Diffusion Model</div>
                    <div className="text-xs font-bold text-white truncate">{diffusionModel.split(' ')[0]} {diffusionModel.split(' ')[1]}</div>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-900 space-y-0.5">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Render Target</div>
                    <div className="text-xs font-mono font-extrabold text-purple-300">4K • {fps} FPS</div>
                  </div>

                  <div className="p-2.5 rounded-2xl bg-slate-950 border border-slate-900 space-y-0.5">
                    <div className="text-[10px] text-slate-400 font-bold uppercase">Scene Buffers</div>
                    <div className="text-xs font-mono font-extrabold text-emerald-400">{activeDraft.scenes?.length || 0} Keyframes</div>
                  </div>
                </div>
              </div>

              {/* 2. FOUNDATION MODEL & MOTION OPTICS CONFIG */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Diffusion Model Preset</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { name: 'OpenAI Sora 4K Ultra', badge: 'Flagship 4K', desc: 'Temporal coherence & lighting continuity' },
                      { name: 'Runway Gen-3 Alpha', badge: 'Action 60fps', desc: 'Fast cinematic camera pacing' },
                      { name: 'Flux.1 Video Studio', badge: 'High Fidelity', desc: 'Micro-expressions & fine textures' },
                      { name: 'Luma Dream Machine 2', badge: 'Creative', desc: 'Dynamic camera tracking sweeps' }
                    ].map((model) => (
                      <div
                        key={model.name}
                        onClick={() => setDiffusionModel(model.name)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                          diffusionModel === model.name
                            ? 'bg-purple-950/80 border-cyan-400 shadow-md ring-1 ring-cyan-400/50'
                            : 'bg-[#080a14] border-purple-500/20 hover:border-purple-500/40'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white truncate">{model.name}</span>
                          <Badge variant="cyan" size="xs">{model.badge}</Badge>
                        </div>
                        <p className="text-[10px] text-slate-400 line-clamp-1">{model.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Output Frame Rate (FPS)</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[24, 30, 60].map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFps(f)}
                          className={`py-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                            fps === f
                              ? 'bg-purple-600 text-white border-cyan-400 shadow-md'
                              : 'bg-[#080a14] border-purple-500/20 text-slate-400 hover:text-white'
                          }`}
                        >
                          {f} FPS {f === 24 ? '(Cinema)' : f === 60 ? '(Fluid)' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-300">
                      <span className="font-bold uppercase tracking-wider text-[11px]">Camera Motion Dynamics</span>
                      <span className="font-mono text-cyan-400 font-bold">{motionIntensity}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={motionIntensity}
                      onChange={(e) => setMotionIntensity(parseInt(e.target.value))}
                      className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* 3. SCENE GENERATION QUEUE & STATUS BREAKDOWN */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                    <Film className="w-4 h-4 text-cyan-400" />
                    <span>Scene Generation Queue & Live Buffer Status ({activeDraft.scenes?.length || 0} Shots)</span>
                  </h3>
                  <Badge variant="purple" size="xs">SYNCHRONOUS CLUSTER</Badge>
                </div>

                <div className="space-y-3">
                  {activeDraft.scenes?.map((scene, sIdx) => {
                    const customState = sceneRenderStates[scene.id];
                    const isFirst = sIdx === 0;
                    const isSecond = sIdx === 1;

                    const status = customState?.status || (isFirst ? 'rendered' : isSecond ? 'rendering' : 'queued');
                    const progress = customState?.progress ?? (isFirst ? 100 : isSecond ? 68 : 0);

                    return (
                      <div
                        key={scene.id}
                        className={`p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md ${
                          status === 'rendering'
                            ? 'bg-[#0d1226] border-cyan-400/80 ring-1 ring-cyan-400/40 shadow-cyan-950/50'
                            : status === 'rendered'
                            ? 'bg-[#080a14] border-emerald-500/30'
                            : 'bg-[#080a14] border-purple-500/20 opacity-80'
                        }`}
                      >
                        {/* Shot Thumbnail & Info */}
                        <div className="flex items-center gap-3.5 min-w-0 flex-1">
                          <div className="relative w-20 h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shrink-0">
                            <img src={scene.imageUrl} alt={scene.title} className="w-full h-full object-cover" />
                            {status === 'rendering' && (
                              <div className="absolute inset-0 bg-cyan-950/60 flex items-center justify-center">
                                <RefreshCw className="w-4 h-4 text-cyan-300 animate-spin" />
                              </div>
                            )}
                          </div>

                          <div className="space-y-1 min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white truncate">{scene.title}</span>
                              <span className="text-[10px] font-mono text-cyan-300 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                                Shot #{scene.sceneNumber} • {scene.durationSeconds}s
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 font-mono line-clamp-1">{scene.prompt}</p>
                          </div>
                        </div>

                        {/* Scene Status & Mini Progress */}
                        <div className="flex items-center gap-4 self-stretch md:self-auto justify-between md:justify-end shrink-0">
                          <div className="space-y-1 min-w-[130px]">
                            {status === 'rendered' ? (
                              <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold font-mono">
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                <span>4K RENDERED</span>
                              </div>
                            ) : status === 'rendering' ? (
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300 font-bold">
                                  <span className="flex items-center gap-1">
                                    <RefreshCw className="w-3 h-3 animate-spin text-cyan-400" /> SYNTHESIZING
                                  </span>
                                  <span>{progress}%</span>
                                </div>
                                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-cyan-500/30">
                                  <div className="bg-cyan-400 h-full rounded-full transition-all" style={{ width: `${progress}%` }} />
                                </div>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5 text-purple-300 text-xs font-semibold font-mono">
                                <Clock className="w-3.5 h-3.5 text-purple-400" />
                                <span>QUEUED (# {sIdx + 1})</span>
                              </div>
                            )}
                          </div>

                          {/* Quick Regenerate Action Button */}
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={() => handleRegenerateSingleSceneVideo(scene.id, scene.title)}
                            leftIcon={<RefreshCw className="w-3 h-3" />}
                            className="font-bold text-[10px] py-1 px-2.5"
                          >
                            Regenerate
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: NEURAL AUDIO & MUSIC STUDIO */}
          {currentStep === 6 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Header & Main Compose CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 6: AI Music Studio & Neural Soundtrack</h2>
                  <p className="text-xs text-slate-400">Compose original 5.1 spatial soundtracks, orchestral movements, and synthwave stems with Suno V3 AI.</p>
                </div>

                <Button
                  size="sm"
                  variant="cyan"
                  isLoading={isGeneratingMusic}
                  onClick={handleGenerateNewMusicVariation}
                  leftIcon={<Music className="w-4 h-4" />}
                  className="font-bold shadow-md"
                >
                  {isGeneratingMusic ? 'Synthesizing Audio Layers...' : 'Generate New Variation with Suno V3'}
                </Button>
              </div>

              {/* 1. MOOD, GENRE, DURATION & ACOUSTIC SETTINGS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-5 rounded-3xl bg-[#080a14] border border-purple-500/25 shadow-xl">
                {/* Mood Selection */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Soundtrack Mood & Tone
                  </label>
                  <select
                    value={musicMood}
                    onChange={(e) => setMusicMood(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer font-semibold"
                  >
                    <option value="Cyberpunk Tension & Pulse">Cyberpunk Tension & Pulse</option>
                    <option value="Epic & Heroic Orchestral">Epic & Heroic Orchestral</option>
                    <option value="Dark Ambient & Mystery">Dark Ambient & Mystery</option>
                    <option value="Adrenaline Action & Chase">Adrenaline Action & Chase</option>
                    <option value="Melancholic & Emotional">Melancholic & Emotional</option>
                    <option value="Eerie Sci-Fi Horror Susurrus">Eerie Sci-Fi Horror Susurrus</option>
                  </select>
                  <p className="text-[11px] text-slate-400">Sets harmonic progression, dissonance levels, and chord textures.</p>
                </div>

                {/* Genre Selection */}
                <div className="space-y-2.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-purple-400" /> Musical Genre & Instrumentation
                  </label>
                  <select
                    value={musicGenre}
                    onChange={(e) => setMusicGenre(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer font-semibold"
                  >
                    <option value="Cyberpunk Synthwave 5.1">Cyberpunk Synthwave 5.1 (Analog Arps & Moog Bass)</option>
                    <option value="Epic Sci-Fi Orchestral">Epic Sci-Fi Orchestral (Hans Zimmer Brass & Strings)</option>
                    <option value="Dark Ambient Tension">Dark Ambient Tension (Modular Drones & Sub-Bass)</option>
                    <option value="Industrial Darkwave">Industrial Darkwave (Distorted Percussion & Glitch)</option>
                    <option value="Cinematic Hybrid Bass">Cinematic Hybrid Bass (808 Drops & Risers)</option>
                  </select>
                  <p className="text-[11px] text-slate-400">Synthesizes multi-instrument stems and acoustic stereo imaging.</p>
                </div>

                {/* Duration & Spatial Settings */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" /> Track Duration: <strong className="text-cyan-400 font-mono">{musicDurationSeconds}s</strong>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        const total = (activeDraft.scenes || []).reduce((acc, s) => acc + (s.durationSeconds || 5), 0) || 45;
                        setMusicDurationSeconds(total);
                        addToast({ title: 'Matched Storyboard', description: `Set duration to ${total}s sequence length.`, type: 'info' });
                      }}
                      className="text-[10px] text-cyan-400 hover:text-cyan-300 font-bold underline cursor-pointer"
                    >
                      Sync Storyboard ({((activeDraft.scenes || []).reduce((acc, s) => acc + (s.durationSeconds || 5), 0))}s)
                    </button>
                  </div>

                  <input
                    type="range"
                    min={15}
                    max={240}
                    step={5}
                    value={musicDurationSeconds}
                    onChange={(e) => setMusicDurationSeconds(parseInt(e.target.value))}
                    className="w-full accent-cyan-400 bg-slate-800 h-1.5 rounded-lg cursor-pointer"
                  />

                  {/* Spatial 3D Audio Toggle */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] font-semibold text-slate-300 flex items-center gap-1.5">
                      <Headphones className="w-3.5 h-3.5 text-cyan-400" /> Binaural 5.1 Foley Mix
                    </span>
                    <input
                      type="checkbox"
                      checked={binauralAudio}
                      onChange={(e) => setBinauralAudio(e.target.checked)}
                      className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* 2. GENERATED TRACK CARDS & WAVEFORM PREVIEW UI */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-cyan-400" />
                    <span>Generated Neural Soundtracks ({musicTracks.length} Variations Available)</span>
                  </h3>
                  <Badge variant="cyan" size="xs">48KHZ DOLBY ATMOS 5.1</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {musicTracks.map((track) => {
                    const isPlaying = playingTrackId === track.id;
                    const isSelected = selectedTrackId === track.id;

                    return (
                      <div
                        key={track.id}
                        className={`p-4 rounded-2xl border transition-all space-y-3.5 relative shadow-lg ${
                          isSelected
                            ? 'bg-[#0e142e] border-cyan-400 ring-2 ring-cyan-400/40'
                            : 'bg-[#080a14] border-purple-500/25 hover:border-purple-500/50'
                        }`}
                      >
                        {/* Track Header */}
                        <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-2.5">
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="text-sm font-extrabold text-white truncate">{track.title}</h4>
                              {isSelected && (
                                <Badge variant="green" size="xs">MASTER SCORE</Badge>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-400 font-mono">
                              <span className="text-cyan-300">{track.genre}</span>
                              <span>•</span>
                              <span>{track.mood}</span>
                              <span>•</span>
                              <span className="px-1.5 py-0.2 rounded bg-slate-900 text-purple-300 border border-slate-800">
                                {track.key} • {track.bpm} BPM
                              </span>
                            </div>
                          </div>

                          <div className="text-xs font-mono font-extrabold text-cyan-400 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 shrink-0">
                            {track.duration}
                          </div>
                        </div>

                        {/* Interactive Waveform Audio Visualizer */}
                        <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-900 space-y-2">
                          <div className="flex items-center justify-between gap-1 h-12 px-1">
                            {track.waveform.map((height, wIdx) => {
                              const dynamicHeight = isPlaying 
                                ? Math.min(100, Math.max(15, height + (Math.sin(wIdx + Date.now() / 200) * 20)))
                                : height;

                              return (
                                <div
                                  key={wIdx}
                                  className="flex-1 rounded-full transition-all duration-150"
                                  style={{
                                    height: `${dynamicHeight}%`,
                                    backgroundColor: isPlaying ? '#00f0ff' : isSelected ? '#a855f7' : '#475569',
                                    boxShadow: isPlaying ? '0 0 6px #00f0ff' : 'none'
                                  }}
                                />
                              );
                            })}
                          </div>

                          {/* Playback Time Indicator */}
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                            <span>{isPlaying ? '00:18 (Streaming 48kHz)' : '00:00'}</span>
                            <span className="text-cyan-300 font-bold">{track.model}</span>
                            <span>{track.duration}</span>
                          </div>
                        </div>

                        {/* Audio Controls & Actions Toolbar */}
                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div className="flex items-center gap-2">
                            {/* Play / Pause Toggle Button */}
                            <Button
                              size="xs"
                              variant={isPlaying ? 'cyan' : 'outline'}
                              onClick={() => handleTogglePlayTrack(track)}
                              leftIcon={isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                              className="font-bold text-xs py-1.5 px-3"
                            >
                              {isPlaying ? 'Pause Audio' : 'Preview Audio'}
                            </Button>
                          </div>

                          {/* Select Master Track Action */}
                          <Button
                            size="xs"
                            variant={isSelected ? 'secondary' : 'primary'}
                            onClick={() => {
                              setSelectedTrackId(track.id);
                              addToast({
                                title: 'Master Soundtrack Selected',
                                description: `Bound "${track.title}" to master cinema render pipeline.`,
                                type: 'success'
                              });
                            }}
                            leftIcon={isSelected ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Sparkles className="w-3.5 h-3.5" />}
                            className="font-bold text-[10px] py-1.5 px-3"
                          >
                            {isSelected ? 'Active Master' : 'Select as Master'}
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. MASTER AUDIO MIXER STRIP */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 via-[#0e1224] to-cyan-950/60 border border-purple-500/30 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-md">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Active Soundtrack Pipeline:</span>
                    <span className="text-cyan-300 font-mono text-[11px]">
                      {musicTracks.find((t) => t.id === selectedTrackId)?.title || 'No Track Selected'} • 5.1 Dolby Atmos Surround
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="cyan" size="xs">DYNAMIC FOLEY ON</Badge>
                  <Badge variant="green" size="xs">STEREO 48KHZ / 24-BIT</Badge>
                </div>
              </div>
            </div>
          )}

          {/* STEP 7: VOICE STUDIO & SUBTITLE EDITOR */}
          {currentStep === 7 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 7: Voice Studio & Subtitle Timeline Editor</h2>
                  <p className="text-xs text-slate-400">Select synthetic voice models, audition 48kHz dialogue waveforms, and edit timed multi-language subtitle tracks.</p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="cyan"
                    onClick={handleAutoTranscribeWhisper}
                    leftIcon={<Wand2 className="w-4 h-4" />}
                    className="font-bold shadow-md"
                  >
                    Auto-Transcribe with Whisper v3
                  </Button>
                </div>
              </div>

              {/* 1. VOICE STUDIO: SELECTION, LANGUAGE, PREVIEW & AUDIO WAVEFORM MOCK */}
              <div className="p-5 rounded-3xl bg-[#080a14] border border-purple-500/25 space-y-4 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-purple-950 text-cyan-400 border border-purple-500/30">
                      <Mic className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">ElevenLabs Neural Voice Studio</h3>
                      <p className="text-[11px] text-slate-400">Zero-shot emotional inflection, acoustic spatialization, and phonetic precision.</p>
                    </div>
                  </div>

                  {/* Language Selector for Voice Studio */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                      <Globe className="w-3.5 h-3.5 text-purple-400" /> Voice Dialect:
                    </span>
                    <select
                      value={voiceLanguage}
                      onChange={(e) => setVoiceLanguage(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 border border-purple-500/30 text-xs font-semibold text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer"
                    >
                      <option value="English (US Studio 48kHz)">English (US Studio 48kHz)</option>
                      <option value="English (UK Cinematic)">English (UK Cinematic)</option>
                      <option value="Japanese (Anime Dubbed)">Japanese (Anime Dubbed)</option>
                      <option value="Spanish (Castilian Studio)">Spanish (Castilian)</option>
                      <option value="French (Parisian Noir)">French (Parisian Noir)</option>
                      <option value="German (Industrial)">German (Industrial)</option>
                      <option value="Hindi (Spatial Dub)">Hindi (Spatial Dub)</option>
                    </select>
                  </div>
                </div>

                {/* Voice Selection Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {availableVoices.map((voice) => {
                    const isPreviewing = previewingVoiceId === voice.id;
                    const isSelected = selectedVoiceModel.includes(voice.name);

                    return (
                      <div
                        key={voice.id}
                        onClick={() => setSelectedVoiceModel(`${voice.name} (${voice.role})`)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer space-y-3 relative ${
                          isSelected
                            ? 'bg-[#0e142e] border-cyan-400 ring-2 ring-cyan-400/40 shadow-md'
                            : 'bg-slate-950/70 border-slate-800 hover:border-purple-500/40'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-extrabold text-white">{voice.name}</span>
                              <Badge variant="cyan" size="xs">{voice.gender}</Badge>
                            </div>
                            <p className="text-[11px] text-purple-300 font-medium">{voice.role}</p>
                          </div>

                          {isSelected && (
                            <div className="w-5 h-5 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </div>

                        {/* Dialogue Sample Quote */}
                        <p className="text-[10px] text-slate-300 font-mono italic line-clamp-2 bg-slate-900/80 p-2 rounded-xl border border-slate-900">
                          "{voice.previewText}"
                        </p>

                        {/* Simulated 48kHz Audio Waveform Mock */}
                        <div className="p-2 rounded-xl bg-slate-900/90 border border-slate-800/80 flex items-center justify-between gap-1 h-8">
                          {[30, 60, 40, 80, 95, 60, 30, 70, 85, 100, 75, 45, 90, 80, 50, 30, 65, 95, 70, 40].map((h, hIdx) => {
                            const barHeight = isPreviewing
                              ? Math.min(100, Math.max(20, h + (Math.sin(hIdx + Date.now() / 150) * 25)))
                              : isSelected ? h : 25;

                            return (
                              <div
                                key={hIdx}
                                className="flex-1 rounded-full transition-all duration-150"
                                style={{
                                  height: `${barHeight}%`,
                                  backgroundColor: isPreviewing ? '#00f0ff' : isSelected ? '#a855f7' : '#334155',
                                  boxShadow: isPreviewing ? '0 0 4px #00f0ff' : 'none'
                                }}
                              />
                            );
                          })}
                        </div>

                        {/* Preview Voice Button */}
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-[10px] font-mono text-slate-400">
                            {isPreviewing ? '▶ Auditioning 48kHz...' : 'Studio Vocal Model'}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAuditionVoice(voice.id, voice.name);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                              isPreviewing
                                ? 'bg-cyan-400 text-slate-950 font-extrabold'
                                : 'bg-slate-900 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-950'
                            }`}
                          >
                            {isPreviewing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                            {isPreviewing ? 'Stop' : 'Preview Voice'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. SUBTITLE STUDIO: TIMELINE/LIST VIEW, SUBTITLE TEXT EDITING & LANGUAGE SELECTOR */}
              <div className="p-5 rounded-3xl bg-[#080a14] border border-cyan-500/25 space-y-4 shadow-xl">
                {/* Subtitle Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-500/30">
                      <Subtitles className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">Subtitle Dialogue Track Editor</h3>
                      <p className="text-[11px] text-slate-400">Time-aligned dialogue captions, speaker metadata, and multi-language SDH tags.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    {/* View Mode Toggle: Timeline vs List View */}
                    <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
                      <button
                        type="button"
                        onClick={() => setSubtitleViewMode('timeline')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          subtitleViewMode === 'timeline'
                            ? 'bg-purple-600 text-white shadow-md'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Timeline View
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubtitleViewMode('list')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          subtitleViewMode === 'list'
                            ? 'bg-purple-600 text-white shadow-md'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        List View
                      </button>
                    </div>

                    {/* Subtitle Target Language Selector */}
                    <select
                      value={subtitlesLanguage}
                      onChange={(e) => setSubtitlesLanguage(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-xs font-bold text-cyan-300 focus:outline-hidden cursor-pointer"
                    >
                      <option value="English (SDH)">Subtitles: English (SDH)</option>
                      <option value="Japanese (Kanji/Kana)">Subtitles: Japanese (Kanji)</option>
                      <option value="Spanish (Subtítulos)">Subtitles: Spanish</option>
                      <option value="French (Sous-titres)">Subtitles: French</option>
                      <option value="German (Untertitel)">Subtitles: German</option>
                      <option value="Hindi (सबटाइटल)">Subtitles: Hindi</option>
                    </select>

                    <Button
                      size="xs"
                      variant="cyan"
                      onClick={() => {
                        setSubtitleCues([
                          ...subtitleCues,
                          {
                            id: `sub-${Date.now()}`,
                            time: '00:24.000 - 00:28.500',
                            startSec: 24.0,
                            endSec: 28.5,
                            speaker: 'NOVAK',
                            text: 'Signal synchronized. Commencing planetary extraction.'
                          }
                        ]);
                        addToast({ title: 'Subtitle Cue Row Added', description: 'New dialogue timecode created.', type: 'info' });
                      }}
                      leftIcon={<Plus className="w-3.5 h-3.5" />}
                      className="font-bold text-xs py-1.5 px-3"
                    >
                      Add Cue Row
                    </Button>
                  </div>
                </div>

                {/* Subtitle View 1: TIMELINE VIEW */}
                {subtitleViewMode === 'timeline' && (
                  <div className="space-y-3 pt-1">
                    <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-900 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>00:00.000</span>
                        <span>00:15.000</span>
                        <span>00:30.000 (Sequence End)</span>
                      </div>

                      {/* Visual Timeline Track Ruler */}
                      <div className="relative h-16 rounded-xl bg-slate-900/90 border border-slate-800 p-1 flex items-center overflow-x-auto no-scrollbar gap-2">
                        {subtitleCues.map((cue, cIdx) => (
                          <div
                            key={cue.id}
                            className="h-full rounded-lg bg-gradient-to-r from-purple-950/90 to-cyan-950/90 border border-cyan-500/40 p-2 flex flex-col justify-between shrink-0 min-w-[200px] hover:border-cyan-400 transition-all shadow-md group"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-cyan-300 uppercase">{cue.speaker}</span>
                              <span className="text-[9px] font-mono text-purple-300">{cue.time}</span>
                            </div>
                            <p className="text-[10px] text-slate-200 truncate font-mono">{cue.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Timeline Cue Editable Cards */}
                    <div className="space-y-2.5">
                      {subtitleCues.map((cue, idx) => (
                        <div
                          key={cue.id}
                          className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex flex-col md:flex-row items-start md:items-center gap-3 hover:border-cyan-500/40 transition-all"
                        >
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] font-mono font-bold text-slate-400">#{idx + 1}</span>
                            <input
                              type="text"
                              value={cue.time}
                              onChange={(e) => {
                                const updated = [...subtitleCues];
                                updated[idx].time = e.target.value;
                                setSubtitleCues(updated);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-300 w-36 focus:outline-hidden focus:border-cyan-400 font-bold"
                            />
                            <input
                              type="text"
                              value={cue.speaker}
                              onChange={(e) => {
                                const updated = [...subtitleCues];
                                updated[idx].speaker = e.target.value;
                                setSubtitleCues(updated);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-cyan-950 border border-cyan-500/30 text-xs font-bold text-white w-28 uppercase focus:outline-hidden"
                            />
                          </div>

                          <input
                            type="text"
                            value={cue.text}
                            onChange={(e) => {
                              const updated = [...subtitleCues];
                              updated[idx].text = e.target.value;
                              setSubtitleCues(updated);
                            }}
                            className="flex-1 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-hidden focus:border-cyan-400 w-full"
                          />

                          <button
                            type="button"
                            onClick={() => setSubtitleCues(subtitleCues.filter((c) => c.id !== cue.id))}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                            title="Delete Subtitle Cue"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Subtitle View 2: LIST / TABLE VIEW */}
                {subtitleViewMode === 'list' && (
                  <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/90">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-900/90 border-b border-slate-800 text-[10px] text-slate-400 uppercase font-mono tracking-wider">
                        <tr>
                          <th className="p-3">#</th>
                          <th className="p-3">Timecode Range</th>
                          <th className="p-3">Speaker</th>
                          <th className="p-3">Subtitle Dialogue Text</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/60 font-mono">
                        {subtitleCues.map((cue, idx) => (
                          <tr key={cue.id} className="hover:bg-slate-900/40 transition-colors">
                            <td className="p-3 text-slate-400 font-bold">{idx + 1}</td>
                            <td className="p-3">
                              <input
                                type="text"
                                value={cue.time}
                                onChange={(e) => {
                                  const updated = [...subtitleCues];
                                  updated[idx].time = e.target.value;
                                  setSubtitleCues(updated);
                                }}
                                className="px-2 py-1 rounded bg-slate-900 border border-slate-800 text-xs text-cyan-300 w-36"
                              />
                            </td>
                            <td className="p-3">
                              <input
                                type="text"
                                value={cue.speaker}
                                onChange={(e) => {
                                  const updated = [...subtitleCues];
                                  updated[idx].speaker = e.target.value;
                                  setSubtitleCues(updated);
                                }}
                                className="px-2 py-1 rounded bg-cyan-950 border border-cyan-500/30 text-xs font-bold text-white uppercase w-28"
                              />
                            </td>
                            <td className="p-3 font-sans">
                              <input
                                type="text"
                                value={cue.text}
                                onChange={(e) => {
                                  const updated = [...subtitleCues];
                                  updated[idx].text = e.target.value;
                                  setSubtitleCues(updated);
                                }}
                                className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-hidden focus:border-cyan-400"
                              />
                            </td>
                            <td className="p-3 text-right">
                              <button
                                type="button"
                                onClick={() => setSubtitleCues(subtitleCues.filter((c) => c.id !== cue.id))}
                                className="p-1 rounded text-slate-500 hover:text-rose-400 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STEP 8: POSTER & THUMBNAIL STUDIO */}
          {currentStep === 8 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Header & Quick Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 8: AI Poster & Key Art Studio</h2>
                  <p className="text-xs text-slate-400">Synthesize 8K theatrical posters, streaming hero banners, and social key art with Midjourney v6.</p>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  {/* Upload from Computer */}
                  <label className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl border border-purple-500/40 text-xs font-bold text-slate-200 hover:bg-purple-950/40 hover:text-cyan-300 hover:border-cyan-400/50 transition-all cursor-pointer shadow-md">
                    <Upload className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
                    Upload from Computer
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadCustomPoster}
                      className="hidden"
                    />
                  </label>

                  {/* Regenerate AI Posters */}
                  <Button
                    size="sm"
                    variant="cyan"
                    isLoading={isRegeneratingPosters}
                    onClick={handleRegeneratePosters}
                    leftIcon={<RefreshCw className={`w-3.5 h-3.5 ${isRegeneratingPosters ? 'animate-spin' : ''}`} />}
                    className="font-bold shadow-md"
                  >
                    {isRegeneratingPosters ? 'Synthesizing Midjourney Art...' : 'Regenerate Variations with Midjourney v6'}
                  </Button>
                </div>
              </div>

              {/* Aspect Ratio Filter Tabs */}
              <div className="flex items-center justify-between flex-wrap gap-3 bg-[#080a14] p-3 rounded-2xl border border-purple-500/25">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 flex items-center gap-1">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-cyan-400" /> Filter Ratio:
                  </span>
                  {(
                    [
                      { id: 'all', label: `All Artworks (${postersList.length})` },
                      { id: '2:3', label: 'Theatrical (2:3)' },
                      { id: '16:9', label: 'Streaming Banner (16:9)' },
                      { id: '1:1', label: 'Social Square (1:1)' }
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPosterAspectRatioFilter(tab.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        posterAspectRatioFilter === tab.id
                          ? 'bg-cyan-400 text-slate-950 shadow-md font-extrabold'
                          : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant="cyan" size="xs">8K LOSSLESS PNG</Badge>
                  <Badge variant="purple" size="xs">MIDJOURNEY V6.1</Badge>
                </div>
              </div>

              {/* GENERATED POSTER GALLERY GRID (30% More Compact 4-Column Layout) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-3.5">
                {postersList
                  .filter((p) => posterAspectRatioFilter === 'all' || p.aspectRatio === posterAspectRatioFilter)
                  .map((poster) => {
                    const isSelected = selectedPosterId === poster.id;

                    return (
                      <div
                        key={poster.id}
                        className={`group relative rounded-2xl overflow-hidden border-2 transition-all flex flex-col justify-between bg-[#080a14] shadow-lg ${
                          isSelected
                            ? 'border-cyan-400 ring-2 ring-cyan-400/50 shadow-cyan-950/80 scale-[1.01]'
                            : 'border-purple-500/25 hover:border-purple-500/60'
                        }`}
                      >
                        {/* Poster Artwork Image & Overlay */}
                        <div
                          className={`relative w-full overflow-hidden bg-slate-950 flex items-center justify-center ${
                            poster.aspectRatio === '2:3'
                              ? 'aspect-2/3'
                              : poster.aspectRatio === '16:9'
                              ? 'aspect-video'
                              : 'aspect-square'
                          }`}
                        >
                          <img
                            src={poster.url}
                            alt={poster.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />

                          {/* Gradient Vignette */}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                          {/* Top Badges */}
                          <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1.5 pointer-events-none">
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-slate-950/90 text-cyan-300 border border-slate-800 backdrop-blur-xs">
                              {poster.aspectRatioLabel}
                            </span>

                            {isSelected && (
                              <div className="px-2 py-0.5 rounded bg-cyan-400 text-slate-950 text-[9px] font-extrabold flex items-center gap-1 shadow-md">
                                <Check className="w-2.5 h-2.5" /> PRIMARY
                              </div>
                            )}
                          </div>

                          {/* Bottom Tagline Overlay */}
                          <div className="absolute bottom-2 left-2 right-2 pointer-events-none">
                            <p className="text-[9px] font-mono uppercase tracking-widest text-cyan-300 font-extrabold line-clamp-1 drop-shadow-md">
                              {poster.tagline}
                            </p>
                          </div>
                        </div>

                        {/* Poster Metadata & Action Bar */}
                        <div className="p-3 space-y-2 bg-[#0a0e20] border-t border-slate-800/80">
                          <div>
                            <h4 className="text-xs font-extrabold text-white truncate" title={poster.title}>
                              {poster.title}
                            </h4>
                            <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono pt-0.5">
                              <span className="truncate">{poster.dimensions.split(' ')[0]}</span>
                              <span className="text-purple-300 truncate">{poster.lutProfile.split(' ')[0]}</span>
                            </div>
                          </div>

                          {/* Action Buttons: Select, Edit, Download */}
                          <div className="grid grid-cols-3 gap-1.5 pt-1 border-t border-slate-800/60">
                            {/* Select Primary Action */}
                            <Button
                              size="xs"
                              variant={isSelected ? 'cyan' : 'secondary'}
                              onClick={() => handleSelectPoster(poster)}
                              leftIcon={isSelected ? <Check className="w-2.5 h-2.5" /> : undefined}
                              className="font-bold text-[9px] py-1 px-1.5 truncate"
                            >
                              {isSelected ? 'Set' : 'Cover'}
                            </Button>

                            {/* Edit Action */}
                            <Button
                              size="xs"
                              variant="outline"
                              onClick={() => {
                                setEditingPoster(poster);
                                setShowEditPosterModal(true);
                              }}
                              leftIcon={<Edit3 className="w-2.5 h-2.5" />}
                              className="font-bold text-[9px] py-1 px-1.5 truncate"
                            >
                              Edit
                            </Button>

                            {/* Download Mock Action */}
                            <Button
                              size="xs"
                              variant="secondary"
                              onClick={() => handleDownloadPoster(poster)}
                              leftIcon={<Download className="w-2.5 h-2.5 text-cyan-400" />}
                              className="font-bold text-[9px] py-1 px-1.5 truncate"
                            >
                              8K
                            </Button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>

              {/* 4K RealESRGAN & Color LUT Pass Status Strip */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 via-[#0e1224] to-cyan-950/60 border border-purple-500/30 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-cyan-950 border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-md">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-white block">Active Key Art Master:</span>
                    <span className="text-cyan-300 font-mono text-[11px]">
                      {postersList.find((p) => p.id === selectedPosterId)?.title || 'Primary Theatrical Key Art'} • RealESRGAN 8K Upscaled
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant="cyan" size="xs">35MM KODAK GRAIN 40%</Badge>
                  <Badge variant="green" size="xs">PRINT & THEATRICAL READY</Badge>
                </div>
              </div>
            </div>
          )}

          {/* STEP 9: MASTER CINEMA PREVIEW & SUBMISSION FOR REVIEW */}
          {currentStep === 9 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Header & Status Banner */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-xl font-extrabold text-white">Step 9: Master Cinema Preview & Pre-Flight Review</h2>
                  <p className="text-xs text-slate-400">Verify your assembled 4K production, audit neural pipeline stems, and submit for distribution.</p>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant="green" size="sm">ASSEMBLY VERIFIED • READY FOR REVIEW</Badge>
                </div>
              </div>

              {/* 1. CINEMA VIDEO PREVIEW PLAYER WITH TIMELINE SCRUBBER */}
              <div className="rounded-3xl overflow-hidden bg-[#060810] border-2 border-purple-500/30 shadow-2xl space-y-0">
                {/* Cinema Screen Frame */}
                <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden group">
                  {/* Active Scene or Poster Image Preview */}
                  <img
                    src={
                      activeDraft.scenes?.[0]?.imageUrl ||
                      postersList.find((p) => p.id === selectedPosterId)?.url ||
                      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=1200&auto=format&fit=crop&q=80'
                    }
                    alt={activeDraft.title}
                    className={`w-full h-full object-cover transition-all duration-700 ${
                      isPlayingPreview ? 'scale-105 brightness-105' : 'brightness-90'
                    }`}
                  />

                  {/* Cinema Vignette & Lighting Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/40 pointer-events-none" />

                  {/* Top Video Overlay Telemetry */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-black/80 text-cyan-400 font-mono text-xs font-bold border border-cyan-500/30 backdrop-blur-md">
                        {activeDraft.contentType || 'FEATURE FILM'} • 4K HDR
                      </span>
                      <span className="px-2 py-1 rounded-lg bg-black/80 text-purple-300 font-mono text-[11px] border border-purple-500/30 backdrop-blur-md">
                        {activeDraft.aspectRatio || '16:9'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 text-emerald-400 font-mono text-[11px] font-bold border border-emerald-500/40 flex items-center gap-1.5 backdrop-blur-md">
                        <CheckCircle2 className="w-3.5 h-3.5" /> DOLBY ATMOS 5.1
                      </span>
                    </div>
                  </div>

                  {/* Live Subtitle Overlay on Video Player */}
                  <div className="absolute bottom-16 left-6 right-6 text-center pointer-events-none">
                    <span className="inline-block px-4 py-1.5 rounded-xl bg-black/85 text-yellow-300 font-display text-sm md:text-base font-semibold border border-white/10 shadow-2xl backdrop-blur-xs tracking-wide">
                      {subtitleCues[0]?.speaker ? `[${subtitleCues[0].speaker}] ` : ''}
                      "{subtitleCues[0]?.text || 'Primary quantum reactor core breached. The entity is adapting.'}"
                    </span>
                  </div>

                  {/* Center Play/Pause Simulated Button */}
                  <button
                    type="button"
                    onClick={handleTogglePlayPreview}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-cyan-400/90 hover:bg-cyan-300 text-slate-950 flex items-center justify-center shadow-2xl shadow-cyan-950 cursor-pointer transition-transform transform hover:scale-110 active:scale-95 z-20"
                  >
                    {isPlayingPreview ? (
                      <Pause className="w-7 h-7 fill-current" />
                    ) : (
                      <Play className="w-7 h-7 fill-current ml-1" />
                    )}
                  </button>

                  {/* Player Bottom Control Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-3.5 bg-gradient-to-t from-black via-black/90 to-transparent flex items-center justify-between gap-4 text-xs font-mono text-white z-10">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleTogglePlayPreview}
                        className="text-cyan-400 hover:text-cyan-300 cursor-pointer"
                      >
                        {isPlayingPreview ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>
                      <span className="text-cyan-300 font-bold">
                        {isPlayingPreview ? '00:18' : '00:00'} / {musicDurationSeconds ? `0${Math.floor(musicDurationSeconds / 60)}:${(musicDurationSeconds % 60).toString().padStart(2, '0')}` : '01:30'}
                      </span>
                    </div>

                    {/* Fake Scrub Bar */}
                    <div className="flex-1 bg-slate-800 h-1.5 rounded-full overflow-hidden relative cursor-pointer">
                      <div
                        className="bg-cyan-400 h-full rounded-full transition-all duration-300"
                        style={{ width: isPlayingPreview ? '28%' : '0%' }}
                      />
                    </div>

                    <div className="flex items-center gap-3 text-slate-400">
                      <Volume2 className="w-4 h-4 text-cyan-400" />
                      <span className="text-[11px] text-purple-300 font-semibold">{selectedVoiceModel.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>

                {/* Keyframe Shot Scrubber Strip */}
                <div className="p-3 bg-[#0a0d1e] border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
                    <span className="font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Film className="w-3.5 h-3.5 text-cyan-400" /> Scene Shots Assembly Sequence ({activeDraft.scenes?.length || 0} Keyframes)
                    </span>
                    <span className="text-cyan-400">Click any keyframe to inspect shot</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                    {(activeDraft.scenes || []).map((sc, sIdx) => (
                      <div
                        key={sc.id}
                        onClick={() => {
                          addToast({
                            title: `Inspecting Shot #${sc.sceneNumber}`,
                            description: `${sc.title} • ${sc.cameraMovement} • ${sc.durationSeconds}s`,
                            type: 'info'
                          });
                        }}
                        className="group relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-cyan-400 transition-all cursor-pointer aspect-video"
                      >
                        <img src={sc.imageUrl} alt={sc.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-transparent transition-colors" />
                        <div className="absolute top-1 left-1 px-1.5 py-0.2 rounded bg-black/80 text-[9px] font-mono font-bold text-cyan-300">
                          #{sc.sceneNumber}
                        </div>
                        <div className="absolute bottom-1 right-1 px-1 py-0.2 rounded bg-black/80 text-[8px] font-mono text-slate-300">
                          {sc.durationSeconds}s
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 2. COMPREHENSIVE PRODUCTION METADATA CARDS */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Metadata Card 1: Story & General */}
                <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/25 space-y-2.5 shadow-md">
                  <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <Sparkles className="w-3.5 h-3.5" /> Story & Concept
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between"><span className="text-slate-400">Title:</span> <strong className="text-white truncate max-w-[140px]">{activeDraft.title}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Content Type:</span> <strong className="text-purple-300">{activeDraft.contentType}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Genre:</span> <strong className="text-white">{activeDraft.genre}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Tone:</span> <strong className="text-cyan-300">{activeDraft.tone}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Language:</span> <strong className="text-white">{activeDraft.language}</strong></div>
                  </div>
                </div>

                {/* Metadata Card 2: Casting & LoRA */}
                <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/25 space-y-2.5 shadow-md">
                  <div className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <Users className="w-3.5 h-3.5" /> Synthetic Cast & LoRA
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {(activeDraft.characters || []).slice(0, 2).map((char) => (
                      <div key={char.id} className="flex items-center gap-2">
                        <img src={char.avatarUrl} alt={char.name} className="w-6 h-6 rounded-lg object-cover border border-cyan-400" />
                        <div className="min-w-0 flex-1">
                          <span className="font-bold text-white block text-[11px] truncate">{char.name}</span>
                          <span className="text-[9px] font-mono text-cyan-300 truncate block">{char.role}</span>
                        </div>
                      </div>
                    ))}
                    <div className="text-[10px] font-mono text-emerald-400 pt-0.5">
                      ✓ LoRA Mesh Tokens Locked
                    </div>
                  </div>
                </div>

                {/* Metadata Card 3: Soundtrack & Audio */}
                <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/25 space-y-2.5 shadow-md">
                  <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <Music className="w-3.5 h-3.5" /> Soundtrack & Audio
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between"><span className="text-slate-400">Engine:</span> <strong className="text-white">Suno V3 Neural</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Master Score:</span> <strong className="text-cyan-300 truncate max-w-[130px]">{postersList[0]?.title ? 'Neon Horizon 5.1' : 'Master Mix'}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Spatial Foley:</span> <strong className="text-emerald-400">{binauralAudio ? 'Dolby 5.1' : 'Stereo'}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Voice Actor:</span> <strong className="text-purple-300 truncate max-w-[120px]">{selectedVoiceModel.split(' ')[0]}</strong></div>
                  </div>
                </div>

                {/* Metadata Card 4: Key Art & LUTs */}
                <div className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/25 space-y-2.5 shadow-md">
                  <div className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
                    <ImageIcon className="w-3.5 h-3.5" /> Key Art & Grade
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between"><span className="text-slate-400">Upscaling:</span> <strong className="text-emerald-400">RealESRGAN 8K</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Color LUT:</span> <strong className="text-cyan-300">{(postersList.find((p) => p.id === selectedPosterId)?.lutProfile || 'Blade Runner Neon Noir').split(' ')[0]}</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Film Grain:</span> <strong className="text-white">{postersList.find((p) => p.id === selectedPosterId)?.filmGrain || 40}% Kodak</strong></div>
                    <div className="flex justify-between"><span className="text-slate-400">Subtitles:</span> <strong className="text-purple-300">{subtitlesLanguage.split(' ')[0]}</strong></div>
                  </div>
                </div>
              </div>

              {/* 3. PRE-FLIGHT VALIDATION CHECKLIST */}
              <div className="p-5 rounded-3xl bg-[#080a14] border border-emerald-500/30 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                      <CheckSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">Pre-Flight Production Validation Checklist</h3>
                      <p className="text-[11px] text-slate-400">System audit verifies all multi-modal neural assets prior to cinema cluster submission.</p>
                    </div>
                  </div>

                  <Badge variant="green" size="xs">ALL 6 CHECKS PASSED</Badge>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {[
                    { label: 'Screenplay & Scene Breakdown', status: 'VALIDATED', desc: 'Fountain format dialogue parsed.' },
                    { label: 'LoRA Actor Consistency Tokens', status: 'LOCKED', desc: 'Facial identity meshes bound.' },
                    { label: '4K Storyboard Keyframe Diffusion', status: 'READY', desc: `${activeDraft.scenes?.length || 4} shot prompts synthesized.` },
                    { label: 'Suno V3 5.1 Spatial Audio', status: 'ATTACHED', desc: 'Dolby Atmos foley mix aligned.' },
                    { label: 'ElevenLabs Subtitle Cues', status: 'SYNCHRONIZED', desc: `${subtitleCues.length} dialogue timecodes aligned.` },
                    { label: 'Safety & Copyright Policy', status: 'PASSED', desc: 'Zero moderation flags detected.' }
                  ].map((chk, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h5 className="text-xs font-bold text-white truncate">{chk.label}</h5>
                          <span className="text-[9px] font-mono text-emerald-400 font-extrabold">{chk.status}</span>
                        </div>
                        <p className="text-[10px] text-slate-400">{chk.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. FINAL BIG SUBMISSION CTA STRIP */}
              <div className="p-6 rounded-3xl bg-gradient-to-r from-purple-950/90 via-[#0e1224] to-cyan-950/90 border-2 border-cyan-400/50 text-center space-y-4 shadow-2xl">
                <div className="space-y-1 max-w-xl mx-auto">
                  <h3 className="text-2xl font-extrabold text-white font-display tracking-wide">
                    Ready to Submit & Initiate Cluster Render?
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Your production will be queued onto our 128x NVIDIA H100 SXM5 render cluster. Once compiled, it will be automatically ingested and published onto the AIflix streaming catalog.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <Button
                    size="lg"
                    variant="cyan"
                    onClick={() => setShowSubmitModal(true)}
                    leftIcon={<Send className="w-5 h-5" />}
                    className="font-bold text-base px-8 py-3.5 shadow-2xl shadow-cyan-950"
                  >
                    Submit for Review & Publish Live
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* EDIT STORYBOARD SCENE MODAL */}
      <Modal
        isOpen={showEditSceneModal && !!editingScene}
        onClose={() => {
          setShowEditSceneModal(false);
          setEditingScene(null);
        }}
        title={`Edit Storyboard Shot #${editingScene?.sceneNumber || 1}`}
        maxWidth="md"
      >
        {editingScene && (
          <form onSubmit={handleSaveEditedScene} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300 uppercase">Scene Title / Identifier</label>
              <input
                type="text"
                required
                value={editingScene.title}
                onChange={(e) => setEditingScene({ ...editingScene, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300 uppercase">Visual Generation Prompt</label>
              <textarea
                rows={3}
                required
                value={editingScene.prompt}
                onChange={(e) => setEditingScene({ ...editingScene, prompt: e.target.value })}
                className="w-full p-2.5 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-slate-200 font-mono focus:outline-hidden focus:border-cyan-400 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 uppercase">Camera Movement Optics</label>
                <select
                  value={editingScene.cameraMovement}
                  onChange={(e) => setEditingScene({ ...editingScene, cameraMovement: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer"
                >
                  <option value="Orbital Track">Orbital Track (360° Arc)</option>
                  <option value="FPV Drone">FPV Drone (High Velocity)</option>
                  <option value="Slow Push-in">Slow Push-in (Dramatic Tension)</option>
                  <option value="Static Pan">Static Pan (Cinema Anamorphic)</option>
                  <option value="Hyper-lapse">Hyper-lapse (Temporal Compression)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 uppercase">Atmosphere & Lighting</label>
                <select
                  value={editingScene.lighting}
                  onChange={(e) => setEditingScene({ ...editingScene, lighting: e.target.value as any })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer"
                >
                  <option value="Neon Noir">Neon Noir (Volumetric Violet/Cyan)</option>
                  <option value="Cyberpunk Rain">Cyberpunk Rain (Wet Reflections)</option>
                  <option value="Golden Hour">Golden Hour (Warm Flare)</option>
                  <option value="Studio High-Key">Studio High-Key (Pristine 8K)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-slate-300">
                <span className="font-semibold">Shot Duration:</span>
                <span className="font-mono text-cyan-400 font-bold">{editingScene.durationSeconds} Seconds</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={editingScene.durationSeconds}
                onChange={(e) => setEditingScene({ ...editingScene, durationSeconds: parseInt(e.target.value) })}
                className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-300 uppercase">Keyframe Visual Image</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={editingScene.imageUrl}
                  onChange={(e) => setEditingScene({ ...editingScene, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs font-mono text-slate-300 focus:outline-hidden focus:border-cyan-400 flex-1"
                />

                <label className="px-3 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/30 text-xs font-bold text-cyan-300 flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors">
                  <Upload className="w-3.5 h-3.5" /> Upload File
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileUploadForModal(file);
                    }}
                  />
                </label>
              </div>

              {/* Instant Image Preview */}
              {editingScene.imageUrl && (
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-slate-800 mt-2">
                  <img src={editingScene.imageUrl} alt="Keyframe Preview" className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-cyan-300">
                    Live Keyframe Preview
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <Button
                size="sm"
                variant="outline"
                type="button"
                onClick={() => {
                  setShowEditSceneModal(false);
                  setEditingScene(null);
                }}
              >
                Cancel
              </Button>
              <Button size="sm" variant="cyan" type="submit" leftIcon={<Check className="w-3.5 h-3.5" />} className="font-bold">
                Save Shot Changes
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* CAST NEW ACTOR / LORA MESH MODAL */}
      <Modal
        isOpen={showAddCharacterModal}
        onClose={() => setShowAddCharacterModal(false)}
        title="Cast Synthetic Actor & Train LoRA Mesh"
        maxWidth="md"
      >
        <form onSubmit={handleSaveNewCharacter} className="space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Specify the actor's canonical appearance and bind an ElevenLabs neural voice model for dialogue synthesis.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300 uppercase">Actor / Character Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Valerie Novak"
                value={newCharName}
                onChange={(e) => setNewCharName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300 uppercase">Production Role</label>
              <select
                value={newCharRole}
                onChange={(e) => setNewCharRole(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer"
              >
                <option value="Lead Operative">Lead Operative / Protagonist</option>
                <option value="Antagonist / Sovereign AI">Antagonist / Sovereign AI</option>
                <option value="Supporting Engineer">Supporting Specialist</option>
                <option value="Rebel Infiltrator">Rebel Infiltrator</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300 uppercase">Visual Appearance Anchor Prompt</label>
            <textarea
              rows={2}
              required
              value={newCharAppearance}
              onChange={(e) => setNewCharAppearance(e.target.value)}
              placeholder="e.g. Augmented cybernetic left arm, polarized neon amber visor, dark tactical duster coat..."
              className="w-full p-2.5 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-slate-200 font-mono focus:outline-hidden focus:border-cyan-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300 uppercase">Traits (Comma Separated)</label>
              <input
                type="text"
                value={newCharTraits}
                onChange={(e) => setNewCharTraits(e.target.value)}
                placeholder="Tactical, Cybernetic, Visor"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-slate-200 focus:outline-hidden focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300 uppercase">ElevenLabs Voice Assignment</label>
              <select
                value={newCharVoice}
                onChange={(e) => setNewCharVoice(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer"
              >
                <option value="ElevenLabs: Adam (Deep Synth)">ElevenLabs: Adam (Deep Synth)</option>
                <option value="ElevenLabs: Rachel (Velvet Cyan)">ElevenLabs: Rachel (Velvet Cyan)</option>
                <option value="ElevenLabs: Antony (Gritty Noir)">ElevenLabs: Antony (Gritty Noir)</option>
                <option value="ElevenLabs: Bella (Ethereal AI)">ElevenLabs: Bella (Ethereal AI)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300 uppercase">LoRA Token Identifier</label>
              <input
                type="text"
                value={newCharLora}
                onChange={(e) => setNewCharLora(e.target.value)}
                placeholder="LORA_ACTOR_V1"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs font-mono text-cyan-300 focus:outline-hidden focus:border-cyan-400"
              />
            </div>

          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-300 uppercase">Actor Portrait & LoRA Mesh Source</label>
            <div className="flex gap-2">
              <select
                value={newCharAvatar}
                onChange={(e) => setNewCharAvatar(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer flex-1"
              >
                <option value="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80">Preset: Cyber Female Model #1</option>
                <option value="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80">Preset: Tactical Male Operative #2</option>
                <option value="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&auto=format&fit=crop&q=80">Preset: Neon Rogue Infiltrator #3</option>
                <option value="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&auto=format&fit=crop&q=80">Preset: Deep Orbit Navigator #4</option>
              </select>

              <label className="px-3 py-2 rounded-xl bg-purple-950/80 hover:bg-purple-900 border border-purple-500/30 text-xs font-bold text-cyan-300 flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors">
                <Upload className="w-3.5 h-3.5" /> Upload File
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFileUploadForCharacterModal(file);
                  }}
                />
              </label>
            </div>

            {/* Live Character Portrait Preview */}
            {newCharAvatar && (
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                <img
                  src={newCharAvatar}
                  alt="Actor Preview"
                  className="w-12 h-12 rounded-xl object-cover border-2 border-cyan-400 shrink-0"
                />
                <div className="space-y-0.5 min-w-0">
                  <div className="text-xs font-bold text-white truncate">{newCharName || 'Actor Portrait Preview'}</div>
                  <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> LoRA Mesh Ready for Face Lock
                  </div>
                </div>
              </div>
            )}
          </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
            <Button size="sm" variant="outline" type="button" onClick={() => setShowAddCharacterModal(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="cyan" type="submit" leftIcon={<Users className="w-3.5 h-3.5" />} className="font-bold">
              Lock LoRA & Cast Actor
            </Button>
          </div>
        </form>
      </Modal>

      {/* EDIT POSTER & TYPOGRAPHY MODAL */}
      <Modal
        isOpen={showEditPosterModal && !!editingPoster}
        onClose={() => {
          setShowEditPosterModal(false);
          setEditingPoster(null);
        }}
        title={`Edit Poster Art: ${editingPoster?.title || ''}`}
        maxWidth="lg"
      >
        {editingPoster && (
          <form onSubmit={handleSaveEditedPoster} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Left Column: Live Poster Preview */}
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-slate-300 uppercase">Live Poster Layout Preview</label>
                <div
                  className={`relative rounded-2xl overflow-hidden bg-slate-950 border-2 border-cyan-400 flex items-center justify-center shadow-lg ${
                    editingPoster.aspectRatio === '2:3'
                      ? 'aspect-2/3 max-h-[380px]'
                      : editingPoster.aspectRatio === '16:9'
                      ? 'aspect-video'
                      : 'aspect-square'
                  }`}
                >
                  <img
                    src={editingPoster.url}
                    alt={editingPoster.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between">
                    <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950/90 text-cyan-300 border border-slate-800">
                      {editingPoster.aspectRatioLabel}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-purple-950/90 text-purple-300 border border-purple-500/40">
                      {editingPoster.lutProfile}
                    </span>
                  </div>

                  {/* Bottom Tagline Overlay Preview */}
                  <div className="absolute bottom-2 left-2 right-2 text-center pointer-events-none">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-extrabold line-clamp-2 drop-shadow-md">
                      {editingPoster.tagline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Controls & Typography Form */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300 uppercase">Poster Title / Identifier</label>
                  <input
                    type="text"
                    required
                    value={editingPoster.title}
                    onChange={(e) => setEditingPoster({ ...editingPoster, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-semibold"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300 uppercase">Tagline / Logline Overlay</label>
                  <input
                    type="text"
                    required
                    value={editingPoster.tagline}
                    onChange={(e) => setEditingPoster({ ...editingPoster, tagline: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs text-cyan-300 font-mono focus:outline-hidden focus:border-cyan-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300 uppercase">Typography & Billing Preset</label>
                  <select
                    value={editingPoster.typographyStyle}
                    onChange={(e) => setEditingPoster({ ...editingPoster, typographyStyle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer"
                  >
                    <option value="Cyberpunk Neon Glow">Cyberpunk Neon Glow (Electric Cyan/Magenta)</option>
                    <option value="Anamorphic Gold Serif">Anamorphic Gold Serif (Hollywood Cinematic)</option>
                    <option value="Futuristic Bold Sans">Futuristic Bold Sans (Industrial Block)</option>
                    <option value="Minimalist Ultra-Clean">Minimalist Ultra-Clean (Nordic Noir)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300 uppercase">Color Grading LUT Filter</label>
                  <select
                    value={editingPoster.lutProfile}
                    onChange={(e) => setEditingPoster({ ...editingPoster, lutProfile: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs text-slate-200 cursor-pointer"
                  >
                    <option value="Blade Runner Neon Noir">Blade Runner Neon Noir (Cyan/Violet)</option>
                    <option value="Matrix Emerald Phosphor">Matrix Emerald Phosphor (Deep Green)</option>
                    <option value="Kubrick Symmetry Gold">Kubrick Symmetry Gold (Warm 35mm)</option>
                    <option value="Dune Desert Amber">Dune Desert Amber (Sun Bleached)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-slate-300">
                    <span className="font-semibold">35mm Kodak Grain:</span>
                    <span className="font-mono text-cyan-400 font-bold">{editingPoster.filmGrain}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={editingPoster.filmGrain}
                    onChange={(e) => setEditingPoster({ ...editingPoster, filmGrain: parseInt(e.target.value) })}
                    className="w-full accent-cyan-400 bg-slate-800 rounded-lg cursor-pointer"
                  />
                </div>

                <div className="space-y-1 pt-1">
                  <label className="text-[11px] font-bold text-slate-300 uppercase">Poster Image Source URL</label>
                  <input
                    type="text"
                    value={editingPoster.url}
                    onChange={(e) => setEditingPoster({ ...editingPoster, url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-purple-500/30 text-xs font-mono text-slate-300 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <Button
                size="sm"
                variant="outline"
                type="button"
                onClick={() => {
                  setShowEditPosterModal(false);
                  setEditingPoster(null);
                }}
              >
                Cancel
              </Button>
              <Button size="sm" variant="cyan" type="submit" leftIcon={<Check className="w-3.5 h-3.5" />} className="font-bold">
                Apply & Save Poster Art
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* SUBMISSION CONFIRMATION MODAL */}
      <Modal
        isOpen={showSubmitModal}
        onClose={() => setShowSubmitModal(false)}
        title="🚀 Confirm Production Submission & Cluster Render"
        maxWidth="md"
      >
        <div className="space-y-4">
          {/* Cluster Telemetry Banner */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-cyan-950/60 to-purple-950/60 border border-cyan-500/30 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <Server className="w-4 h-4 text-cyan-400" />
              <div>
                <span className="font-bold text-white block">Cluster Target: 128x NVIDIA H100 SXM5</span>
                <span className="text-[10px] font-mono text-cyan-300">GPU Nodes Synchronized • 0s Queue Latency</span>
              </div>
            </div>
            <Badge variant="green" size="xs">NODE ONLINE</Badge>
          </div>

          {/* Project Release Overview */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <h4 className="font-bold text-white flex items-center justify-between">
              <span>{activeDraft.title}</span>
              <span className="text-cyan-300 font-mono text-[11px]">{activeDraft.contentType}</span>
            </h4>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 font-mono pt-1 border-t border-slate-900">
              <div>Aspect Ratio: <strong className="text-white">{activeDraft.aspectRatio}</strong></div>
              <div>Audio Master: <strong className="text-white">5.1 Dolby Atmos</strong></div>
              <div>Subtitles: <strong className="text-white">{subtitlesLanguage.split(' ')[0]}</strong></div>
              <div>Shots Rendered: <strong className="text-emerald-400">{activeDraft.scenes?.length || 4} at 4K</strong></div>
            </div>
          </div>

          {/* Distribution Target Channel Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-300 uppercase">Distribution Target Channel</label>
            <select
              value={distributionChannel}
              onChange={(e) => setDistributionChannel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-purple-500/30 text-xs font-semibold text-white focus:outline-hidden focus:border-cyan-400 cursor-pointer"
            >
              <option value="AIflix Public Catalog (Worldwide Streaming)">AIflix Public Catalog (Worldwide Streaming)</option>
              <option value="Creator Private Screening (Unlisted Link)">Creator Private Screening (Unlisted Link)</option>
              <option value="Early Access VIP Lounge (Subscriber Tier)">Early Access VIP Lounge (Subscriber Tier)</option>
            </select>
          </div>

          {/* Auto-Publish Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-900">
            <div className="space-y-0.5 pr-3">
              <span className="text-xs font-bold text-white block">Auto-Publish Live on Completion</span>
              <p className="text-[10px] text-slate-400">Release immediately to AIflix streaming catalog once 4K render passes final checks.</p>
            </div>
            <input
              type="checkbox"
              checked={autoPublishLive}
              onChange={(e) => setAutoPublishLive(e.target.checked)}
              className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
            />
          </div>

          {/* Legal Compliance Declaration Checkbox */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-purple-950/30 border border-purple-500/30">
            <input
              type="checkbox"
              id="agreement"
              checked={confirmAgreement}
              onChange={(e) => setConfirmAgreement(e.target.checked)}
              className="w-4 h-4 accent-cyan-400 rounded mt-0.5 cursor-pointer"
            />
            <label htmlFor="agreement" className="text-[11px] text-slate-300 leading-relaxed cursor-pointer select-none">
              I certify that all neural prompts, synthetic cast avatars, and audio stems comply with the <strong className="text-cyan-300 font-semibold">AIflix Creator Guidelines</strong> and copyright safety policies.
            </label>
          </div>

          {/* Modal Action Buttons */}
          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-800">
            <Button
              size="sm"
              variant="outline"
              type="button"
              onClick={() => setShowSubmitModal(false)}
            >
              Cancel
            </Button>
            <Button
              size="sm"
              variant="cyan"
              disabled={!confirmAgreement}
              onClick={handleConfirmFinalSubmission}
              leftIcon={<Send className="w-4 h-4" />}
              className="font-bold shadow-md"
            >
              Confirm & Launch Cluster Render
            </Button>
          </div>
        </div>
      </Modal>

      {/* CELEBRATION & RELEASE MODAL */}
      <Modal
        isOpen={showCelebrationModal}
        onClose={() => setShowCelebrationModal(false)}
        title="🎉 Film Released Successfully!"
        maxWidth="md"
      >
        <div className="space-y-5 text-center">
          <div className="w-16 h-16 rounded-3xl bg-cyan-950/80 border border-cyan-400 flex items-center justify-center mx-auto text-cyan-400 shadow-xl shadow-cyan-950/80">
            <Film className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xl font-extrabold text-white font-display">
              "{activeDraft.title}" is Now Live!
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your 4K AI production has been ingested into the global streaming CDN. Subscribers can now discover and stream your work.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <Button
              size="md"
              variant="outline"
              onClick={() => {
                setShowCelebrationModal(false);
                navigate('/creator');
              }}
              className="w-full sm:flex-1 justify-center"
            >
              Back to Studio
            </Button>
            <Button
              size="md"
              variant="cyan"
              onClick={() => {
                setShowCelebrationModal(false);
                navigate('/movies');
              }}
              leftIcon={<Play className="w-4 h-4 fill-current" />}
              className="w-full sm:flex-1 justify-center font-bold"
            >
              View in Catalog
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
