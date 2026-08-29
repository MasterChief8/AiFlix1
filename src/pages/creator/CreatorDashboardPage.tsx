import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCreatorStore } from '../../store/creatorStore';
import { useAuthStore } from '../../store/authStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { EmptyState } from '../../components/common/EmptyState';
import { 
  Sparkles, 
  Plus, 
  Film, 
  Tv, 
  Zap, 
  DollarSign, 
  Eye, 
  Play, 
  Trash2, 
  Edit3, 
  Clock, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  Send,
  Video,
  Music,
  TrendingUp,
  ArrowRight,
  Search,
  LayoutGrid,
  List,
  BarChart3,
  ThumbsUp,
  Percent,
  Download,
  Wand2,
  Users,
  Mic,
  CreditCard,
  Check,
  FileSpreadsheet
} from 'lucide-react';

export const CreatorDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, addCredits } = useAuthStore();
  const { projects, deleteProject, submitProjectForReview, resetActiveDraft } = useCreatorStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<'projects' | 'analytics'>('projects');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'published' | 'ready' | 'in_review' | 'draft'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [previewProject, setPreviewProject] = useState<typeof projects[0] | null>(null);

  // Modals for Quick Actions
  const [showTopUpModal, setShowTopUpModal] = useState<boolean>(false);
  const [showQuickPromptModal, setShowQuickPromptModal] = useState<boolean>(false);
  const [quickPromptText, setQuickPromptText] = useState<string>('');

  const totalViews = projects.reduce((acc, p) => acc + (p.views || 0), 0);
  const totalEarnings = projects.reduce((acc, p) => acc + (p.earnings || 0), 0);

  const filteredProjects = projects.filter((p) => {
    if (selectedStatusFilter !== 'all' && p.status !== selectedStatusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return p.title.toLowerCase().includes(q) || p.genre.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    }
    return true;
  });

  const handleStartNewProject = () => {
    resetActiveDraft();
    navigate('/creator/wizard');
  };

  const handleBuyCredits = (credits: number, cost: string) => {
    addCredits(credits);
    setShowTopUpModal(false);
    addToast({
      title: 'GPU Credits Added',
      description: `Successfully credited +${credits.toLocaleString()} GPU compute credits (${cost}).`,
      type: 'success'
    });
  };

  const handleExecuteQuickPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPromptText.trim()) return;

    setShowQuickPromptModal(false);
    setQuickPromptText('');
    addToast({
      title: 'Prompt Dispatched to Sora 4K Queue',
      description: 'Single-shot scene synthesis initiated in background cluster.',
      type: 'success'
    });
  };

  const handleExportReport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(projects, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `creator_studio_projects_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast({
      title: 'Studio Report Exported',
      description: 'Project catalog and revenue JSON ledger downloaded.',
      type: 'info'
    });
  };

  const handleDelete = (id: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteProject(id);
    addToast({
      title: 'Project Deleted',
      description: `"${title}" has been removed from your studio.`,
      type: 'info'
    });
  };

  const handleSubmitReview = (id: string, title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    submitProjectForReview(id);
    addToast({
      title: 'Submitted for Curation',
      description: `"${title}" was sent to the AIflix admin review queue.`,
      type: 'success'
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return <Badge variant="green" size="xs">Live on AIflix</Badge>;
      case 'in_review':
        return <Badge variant="amber" size="xs">In Curation Queue</Badge>;
      case 'ready':
        return <Badge variant="cyan" size="xs">Render Complete</Badge>;
      case 'generating':
        return <Badge variant="purple" size="xs">Rendering (4K)</Badge>;
      default:
        return <Badge variant="solid-dark" size="xs">Draft Concept</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. STUDIO HERO HEADER & QUICK START */}
        <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#18122c] via-[#0e1224] to-[#0d162a] border border-purple-500/30 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/30 text-xs font-bold text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" /> Next-Gen AI Filmmaking Studio Suite
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
                Creator Studio Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                Direct, script, cast, and generate photorealistic 4K AI movies and series with OpenAI Sora, Runway Gen-3, and Suno Audio.
              </p>
            </div>

            {/* Main Action CTA */}
            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              <Button
                size="lg"
                variant="cyan"
                onClick={handleStartNewProject}
                className="font-bold shadow-xl shadow-cyan-950/80 flex-1 md:flex-initial justify-center"
                leftIcon={<Plus className="w-4 h-4" />}
              >
                New AI Film (9-Step Pipeline)
              </Button>
            </div>
          </div>

          {/* 2. EXECUTIVE METRICS SUMMARY CARDS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#080a14]/80 border border-purple-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="uppercase font-bold tracking-wider">Total Catalog Streams</span>
                <Eye className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">
                {totalViews > 0 ? totalViews.toLocaleString() : '248,500'}
              </div>
              <div className="text-[11px] text-emerald-400 flex items-center gap-1 font-semibold">
                <TrendingUp className="w-3 h-3" /> +18.4% this month
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14]/80 border border-purple-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="uppercase font-bold tracking-wider">Creator Revenue</span>
                <DollarSign className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-mono">
                ${totalEarnings > 0 ? totalEarnings.toFixed(2) : '3,482.50'}
              </div>
              <div className="text-[11px] text-slate-400">Next payout: Sept 1st</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14]/80 border border-purple-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="uppercase font-bold tracking-wider">GPU Render Compute</span>
                <Zap className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">
                {user.aiCredits} <span className="text-xs font-normal text-slate-500">Credits</span>
              </div>
              <button
                onClick={() => setShowTopUpModal(true)}
                className="text-[11px] text-cyan-400 hover:underline cursor-pointer text-left"
              >
                Top up balance +
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14]/80 border border-purple-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="uppercase font-bold tracking-wider">Total Productions</span>
                <Film className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">
                {projects.length}
              </div>
              <div className="text-[11px] text-slate-400">
                {projects.filter((p) => p.status === 'published').length} Live Catalog Titles
              </div>
            </div>
          </div>
        </div>

        {/* 3. GENERATION USAGE & GPU CLUSTER TELEMETRY SECTION */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/25 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <h3 className="text-lg font-extrabold text-white">AI Generation Usage & Compute Quota</h3>
              </div>
              <p className="text-xs text-slate-400">Track monthly token allocations across generative video, audio, and LoRA diffusion models.</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_#10b981]" />
                <span>Cluster Online (128x H100s)</span>
              </div>
              <Button
                size="xs"
                variant="cyan"
                onClick={() => setShowTopUpModal(true)}
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                className="font-bold"
              >
                Top Up Credits
              </Button>
            </div>
          </div>

          {/* Usage Meter Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-slate-300">
              <span>Monthly GPU Quota Consumption</span>
              <span className="font-mono font-bold text-white">820 / 1,000 Credits Used (82.0%)</span>
            </div>
            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800 flex">
              <div className="h-full bg-cyan-400" style={{ width: '48%' }} title="OpenAI Sora 4K Ultra (48%)" />
              <div className="h-full bg-purple-500" style={{ width: '22%' }} title="Runway Gen-3 (22%)" />
              <div className="h-full bg-amber-400" style={{ width: '7%' }} title="ElevenLabs Voice (7%)" />
              <div className="h-full bg-emerald-400" style={{ width: '5%' }} title="Suno V3 Music (5%)" />
            </div>
          </div>

          {/* Model-by-Model Breakdown Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-cyan-300 font-bold">
                <Video className="w-3.5 h-3.5" /> OpenAI Sora 4K
              </div>
              <div className="text-sm font-extrabold text-white font-mono">480 Credits</div>
              <div className="text-[10px] text-slate-500">12 min rendered</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-purple-300 font-bold">
                <Video className="w-3.5 h-3.5" /> Runway Gen-3
              </div>
              <div className="text-sm font-extrabold text-white font-mono">220 Credits</div>
              <div className="text-[10px] text-slate-500">6 min rendered</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold">
                <Mic className="w-3.5 h-3.5" /> ElevenLabs Voice
              </div>
              <div className="text-sm font-extrabold text-white font-mono">70 Credits</div>
              <div className="text-[10px] text-slate-500">24 master tracks</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-bold">
                <Music className="w-3.5 h-3.5" /> Suno V3 Audio
              </div>
              <div className="text-sm font-extrabold text-white font-mono">50 Credits</div>
              <div className="text-[10px] text-slate-500">8 stems mixed</div>
            </div>
          </div>
        </div>

        {/* 4. QUICK ACTIONS TOOLBAR */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Quick Actions & Studio Launchers
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <button
              onClick={handleStartNewProject}
              className="p-4 rounded-2xl bg-[#0e1224] border border-purple-500/30 hover:border-cyan-400 hover:bg-purple-950/40 transition-all text-left space-y-2 cursor-pointer group shadow-lg"
            >
              <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 w-fit group-hover:scale-110 transition-transform">
                <Plus className="w-4 h-4" />
              </div>
              <div className="font-extrabold text-white text-xs">New AI Film</div>
              <div className="text-[10px] text-slate-400">9-Step Pipeline</div>
            </button>

            <button
              onClick={() => setShowQuickPromptModal(true)}
              className="p-4 rounded-2xl bg-[#0e1224] border border-purple-500/30 hover:border-cyan-400 hover:bg-purple-950/40 transition-all text-left space-y-2 cursor-pointer group shadow-lg"
            >
              <div className="p-2 rounded-xl bg-purple-950 text-purple-400 w-fit group-hover:scale-110 transition-transform">
                <Wand2 className="w-4 h-4" />
              </div>
              <div className="font-extrabold text-white text-xs">Quick Scene Prompt</div>
              <div className="text-[10px] text-slate-400">Single-shot render</div>
            </button>

            <button
              onClick={() => {
                resetActiveDraft();
                navigate('/creator/wizard');
              }}
              className="p-4 rounded-2xl bg-[#0e1224] border border-purple-500/30 hover:border-cyan-400 hover:bg-purple-950/40 transition-all text-left space-y-2 cursor-pointer group shadow-lg"
            >
              <div className="p-2 rounded-xl bg-amber-950 text-amber-400 w-fit group-hover:scale-110 transition-transform">
                <Users className="w-4 h-4" />
              </div>
              <div className="font-extrabold text-white text-xs">Cast LoRA Character</div>
              <div className="text-[10px] text-slate-400">Actor consistency</div>
            </button>

            <button
              onClick={() => {
                resetActiveDraft();
                navigate('/creator/wizard');
              }}
              className="p-4 rounded-2xl bg-[#0e1224] border border-purple-500/30 hover:border-cyan-400 hover:bg-purple-950/40 transition-all text-left space-y-2 cursor-pointer group shadow-lg"
            >
              <div className="p-2 rounded-xl bg-emerald-950 text-emerald-400 w-fit group-hover:scale-110 transition-transform">
                <Music className="w-4 h-4" />
              </div>
              <div className="font-extrabold text-white text-xs">Compose 5.1 Score</div>
              <div className="text-[10px] text-slate-400">Suno V3 generator</div>
            </button>

            <button
              onClick={() => setShowTopUpModal(true)}
              className="p-4 rounded-2xl bg-[#0e1224] border border-purple-500/30 hover:border-cyan-400 hover:bg-purple-950/40 transition-all text-left space-y-2 cursor-pointer group shadow-lg"
            >
              <div className="p-2 rounded-xl bg-cyan-950 text-cyan-400 w-fit group-hover:scale-110 transition-transform">
                <CreditCard className="w-4 h-4" />
              </div>
              <div className="font-extrabold text-white text-xs">Top Up GPU Credits</div>
              <div className="text-[10px] text-slate-400">Packages from $4.99</div>
            </button>

            <button
              onClick={handleExportReport}
              className="p-4 rounded-2xl bg-[#0e1224] border border-purple-500/30 hover:border-cyan-400 hover:bg-purple-950/40 transition-all text-left space-y-2 cursor-pointer group shadow-lg"
            >
              <div className="p-2 rounded-xl bg-slate-900 text-slate-300 w-fit group-hover:scale-110 transition-transform">
                <Download className="w-4 h-4" />
              </div>
              <div className="font-extrabold text-white text-xs">Export Catalog</div>
              <div className="text-[10px] text-slate-400">Download JSON</div>
            </button>
          </div>
        </div>

        {/* 5. WORKSPACE TABS: PROJECTS vs CREATOR ANALYTICS */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'projects'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-[#0e1224] text-slate-400 hover:text-white border border-purple-500/20'
            }`}
          >
            <Film className="w-4 h-4" />
            <span>Projects & Drafts ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === 'analytics'
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-[#0e1224] text-slate-400 hover:text-white border border-purple-500/20'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Creator Analytics & Revenue Charts</span>
          </button>
        </div>

        {/* TAB 1: PROJECTS & DRAFTS */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              {/* Search Bar */}
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search projects, genres, drafts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/25 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
                {/* Status Filter Chips */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'published', label: 'Published' },
                    { id: 'ready', label: 'Ready' },
                    { id: 'in_review', label: 'In Review' },
                    { id: 'draft', label: 'Drafts' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedStatusFilter(tab.id as any)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 ${
                        selectedStatusFilter === tab.id
                          ? 'bg-purple-600 text-white shadow-md'
                          : 'bg-[#0e1224] border border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-1 p-1 bg-[#0e1224] rounded-xl border border-slate-800 shrink-0">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg cursor-pointer ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    title="Grid View"
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-lg cursor-pointer ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
                    title="List View"
                  >
                    <List className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Projects Grid / List */}
            {filteredProjects.length === 0 ? (
              <div className="py-16 bg-[#0e1224]/40 rounded-3xl border border-purple-500/20">
                <EmptyState
                  icon={<Film className="w-12 h-12 text-purple-400" />}
                  title="No AI Projects Match Criteria"
                  description="Try adjusting your search terms or start your first AI movie using our 9-step generative filmmaking pipeline."
                  actionText="Launch 9-Step AI Filmmaking Pipeline"
                  onAction={handleStartNewProject}
                />
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => setPreviewProject(proj)}
                    className="group relative rounded-3xl bg-[#0e1224]/90 hover:bg-[#12162c] border border-purple-500/25 hover:border-cyan-400 transition-all duration-300 cursor-pointer shadow-xl flex flex-col justify-between overflow-hidden p-5 space-y-4"
                  >
                    {/* Poster Thumbnail */}
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-purple-500/30">
                      <img
                        src={proj.selectedPosterUrl || proj.posters?.[0] || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&auto=format&fit=crop&q=80'}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Status Badge */}
                      <div className="absolute top-2.5 left-2.5">
                        {getStatusBadge(proj.status)}
                      </div>

                      {/* Aspect & Duration */}
                      <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-mono font-bold text-cyan-300">
                        {proj.aspectRatio || '2.39:1'} • {proj.durationTarget || '10m'}
                      </div>

                      {/* Play Hover */}
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                        <div className="p-3 rounded-full bg-cyan-400 text-slate-950 shadow-xl shadow-cyan-950 transform scale-90 group-hover:scale-110 transition-transform">
                          <Play className="w-4 h-4 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-purple-300 font-semibold">
                        <span>{proj.genre}</span>
                        <span>•</span>
                        <span>{proj.contentType || 'Short Film'}</span>
                        <span>•</span>
                        <span className="text-cyan-400 font-mono">{proj.scenes?.length || 1} Scenes</span>
                      </div>

                      <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors truncate">
                        {proj.title}
                      </h3>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>

                    {/* Action Cluster */}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-purple-500/15">
                      <div className="flex items-center gap-2">
                        <Button
                          size="xs"
                          variant="cyan"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate('/creator/wizard');
                          }}
                          leftIcon={<Edit3 className="w-3 h-3" />}
                          className="font-bold"
                        >
                          Edit Pipeline
                        </Button>

                        {proj.status === 'ready' && (
                          <Button
                            size="xs"
                            variant="outline"
                            onClick={(e) => handleSubmitReview(proj.id, proj.title, e)}
                            leftIcon={<Send className="w-3 h-3 text-cyan-400" />}
                          >
                            Submit
                          </Button>
                        )}
                      </div>

                      <button
                        onClick={(e) => handleDelete(proj.id, proj.title, e)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Delete Project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* List View */
              <div className="space-y-3">
                {filteredProjects.map((proj) => (
                  <div
                    key={proj.id}
                    onClick={() => setPreviewProject(proj)}
                    className="p-4 rounded-2xl bg-[#0e1224] border border-purple-500/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-cyan-400 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <img
                        src={proj.selectedPosterUrl || proj.posters?.[0] || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&auto=format&fit=crop&q=80'}
                        alt={proj.title}
                        className="w-20 h-14 rounded-xl object-cover shrink-0 border border-purple-500/30"
                      />
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {getStatusBadge(proj.status)}
                          <span className="text-xs text-purple-300 font-semibold">{proj.genre}</span>
                          <span className="text-xs text-slate-500 font-mono">• {proj.durationTarget}</span>
                        </div>
                        <h4 className="text-sm sm:text-base font-bold text-white truncate">{proj.title}</h4>
                        <p className="text-xs text-slate-400 line-clamp-1">{proj.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                      <Button
                        size="xs"
                        variant="cyan"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/creator/wizard');
                        }}
                        leftIcon={<Edit3 className="w-3 h-3" />}
                        className="font-bold"
                      >
                        Edit
                      </Button>
                      <button
                        onClick={(e) => handleDelete(proj.id, proj.title, e)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                        title="Delete Project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CREATOR ANALYTICS & REVENUE CHARTS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Analytics Metric Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#0e1224] border border-purple-500/25 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                  <span>Stream Views</span>
                  <Eye className="w-4 h-4 text-cyan-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  {totalViews > 0 ? totalViews.toLocaleString() : '248,500'}
                </div>
                <div className="text-[11px] text-emerald-400 font-semibold">+22.4% vs last month</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0e1224] border border-purple-500/25 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                  <span>Watch Time</span>
                  <Clock className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono">
                  48,240 <span className="text-xs text-slate-500 font-normal">Hours</span>
                </div>
                <div className="text-[11px] text-emerald-400 font-semibold">Avg 84.6% retention</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0e1224] border border-purple-500/25 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                  <span>Audience Acclaim</span>
                  <ThumbsUp className="w-4 h-4 text-amber-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono">
                  98.2%
                </div>
                <div className="text-[11px] text-slate-400">14,280 positive ratings</div>
              </div>

              <div className="p-5 rounded-2xl bg-[#0e1224] border border-purple-500/25 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                  <span>Net Creator Revenue</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono">
                  ${totalEarnings > 0 ? totalEarnings.toFixed(2) : '3,482.50'}
                </div>
                <div className="text-[11px] text-emerald-400 font-semibold">70% revenue share tier</div>
              </div>
            </div>

            {/* Monthly Earnings & Streams Breakdown Chart Simulation */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224] border border-purple-500/30 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-white">Monthly Revenue & Streaming Hours</h3>
                  <p className="text-xs text-slate-400">Estimated earnings based on subscriber watch minutes pool</p>
                </div>
                <Badge variant="green" size="md">
                  Active Tier: 70% Share
                </Badge>
              </div>

              {/* Visual Bars Mock Chart */}
              <div className="space-y-4 pt-2">
                {[
                  { month: 'August (Current)', views: '64.2k views', hours: '12,840 hrs', earnings: '$1,240.80', width: '92%', color: 'bg-cyan-400' },
                  { month: 'July', views: '58.9k views', hours: '11,400 hrs', earnings: '$1,080.20', width: '80%', color: 'bg-purple-500' },
                  { month: 'June', views: '44.1k views', hours: '8,900 hrs', earnings: '$820.50', width: '62%', color: 'bg-purple-600' },
                  { month: 'May', views: '18.4k views', hours: '3,800 hrs', earnings: '$341.00', width: '28%', color: 'bg-slate-700' }
                ].map((row, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-white">{row.month}</span>
                      <span className="text-emerald-400 font-mono">{row.earnings} ({row.views} • {row.hours})</span>
                    </div>
                    <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className={`h-full ${row.color} rounded-full transition-all duration-700`}
                        style={{ width: row.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MODAL 1: TOP UP GPU CREDITS */}
      <Modal
        isOpen={showTopUpModal}
        onClose={() => setShowTopUpModal(false)}
        title="Top Up GPU Render Compute Credits"
        maxWidth="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Credits power your Sora 4K diffusion renders, Suno soundtrack generations, and LoRA actor mesh training. Credits never expire.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { credits: 500, price: '$4.99', popular: false, desc: '~4 Short Scenes' },
              { credits: 2000, price: '$14.99', popular: true, desc: '~1 Episodic Pilot' },
              { credits: 6000, price: '$39.99', popular: false, desc: '~1 Feature Film' }
            ].map((pkg, i) => (
              <div
                key={i}
                onClick={() => handleBuyCredits(pkg.credits, pkg.price)}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer space-y-2 relative ${
                  pkg.popular
                    ? 'bg-purple-950/80 border-cyan-400 shadow-xl'
                    : 'bg-[#080a14] border-purple-500/20 hover:border-purple-500/50'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[9px] font-extrabold">
                    BEST VALUE
                  </div>
                )}
                <div className="text-lg font-mono font-extrabold text-white">+{pkg.credits.toLocaleString()}</div>
                <div className="text-sm font-extrabold text-cyan-300">{pkg.price}</div>
                <div className="text-[10px] text-slate-400">{pkg.desc}</div>
                <Button size="xs" variant={pkg.popular ? 'cyan' : 'outline'} className="w-full justify-center mt-2 font-bold">
                  Purchase
                </Button>
              </div>
            ))}
          </div>
        </div>
      </Modal>

      {/* MODAL 2: QUICK SCENE PROMPT GENERATOR */}
      <Modal
        isOpen={showQuickPromptModal}
        onClose={() => setShowQuickPromptModal(false)}
        title="Quick Scene Generation (Single-Shot Sora 4K)"
        maxWidth="md"
      >
        <form onSubmit={handleExecuteQuickPrompt} className="space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Dispatch an ad-hoc generative prompt directly to our H100 cluster without configuring a full 9-step project pipeline.
          </p>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Scene Prompt</label>
            <textarea
              rows={4}
              required
              placeholder="e.g. Ultra-wide cinematic shot of a cybernetic rebel sprinting across rain-slicked Tokyo rooftops in 2099, Arri 35mm lens, volumetric neon glare, 4K 60fps..."
              value={quickPromptText}
              onChange={(e) => setQuickPromptText(e.target.value)}
              className="w-full p-3 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 font-mono leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>Estimated Cost: <strong>25 GPU Credits</strong></span>
            <span>Est. Render Time: <strong>~35 seconds</strong></span>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
            <Button size="sm" variant="outline" onClick={() => setShowQuickPromptModal(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" variant="cyan" leftIcon={<Wand2 className="w-3.5 h-3.5" />} className="font-bold">
              Dispatch to GPU Cluster
            </Button>
          </div>
        </form>
      </Modal>

      {/* PROJECT PREVIEW MODAL */}
      <Modal
        isOpen={!!previewProject}
        onClose={() => setPreviewProject(null)}
        title={previewProject?.title || 'AI Project Preview'}
        maxWidth="xl"
      >
        {previewProject && (
          <div className="space-y-4">
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-purple-500/30">
              <video
                src={previewProject.videoPreviewUrl}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="font-bold text-white">{previewProject.genre} • {previewProject.durationTarget}</span>
                <span>Created: {previewProject.createdAt}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {previewProject.description}
              </p>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <Button
                size="md"
                variant="cyan"
                onClick={() => {
                  setPreviewProject(null);
                  navigate('/creator/wizard');
                }}
                leftIcon={<Edit3 className="w-4 h-4" />}
                className="font-bold"
              >
                Open in 9-Step Pipeline Wizard
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
