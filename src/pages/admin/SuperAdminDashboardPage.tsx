import React, { useState } from 'react';
import { useAdminStore } from '../../store/adminStore';
import { useToastStore } from '../../store/toastStore';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import { 
  MOCK_AI_PROVIDERS, 
  MOCK_AI_JOBS, 
  MOCK_SECURITY_LOGS 
} from '../../data/mockData';
import { 
  Cpu, 
  Server, 
  ToggleLeft, 
  ToggleRight, 
  ShieldAlert, 
  Lock, 
  Activity, 
  Database, 
  Globe, 
  Download, 
  AlertCircle, 
  Zap, 
  Check, 
  X, 
  Key, 
  Clock, 
  SlidersHorizontal,
  RefreshCw,
  Plus
} from 'lucide-react';

type SuperAdminTab = 'cluster' | 'flags' | 'rbac' | 'audit' | 'emergency';

export const SuperAdminDashboardPage: React.FC = () => {
  const { featureFlags, toggleFeatureFlag } = useAdminStore();
  const { addToast } = useToastStore();

  const [activeTab, setActiveTab] = useState<SuperAdminTab>('cluster');
  const [maintenanceMode, setMaintenanceMode] = useState<boolean>(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState<boolean>(false);
  const [showAddFlagModal, setShowAddFlagModal] = useState<boolean>(false);
  const [newFlagName, setNewFlagName] = useState<string>('');
  const [newFlagKey, setNewFlagKey] = useState<string>('');
  const [newFlagDesc, setNewFlagDesc] = useState<string>('');

  const handleToggleMaintenance = () => {
    setMaintenanceMode(!maintenanceMode);
    setShowMaintenanceModal(false);
    addToast({
      title: maintenanceMode ? 'Platform Restored' : 'Emergency Maintenance Activated',
      description: maintenanceMode ? 'Streaming cluster is now public.' : 'Public traffic redirected to maintenance splash screen.',
      type: maintenanceMode ? 'success' : 'warning'
    });
  };

  const handleExportAuditLogs = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(MOCK_SECURITY_LOGS, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `aiflix_security_audit_logs_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addToast({
      title: 'Audit Logs Exported',
      description: 'Tamper-proof JSON event ledger downloaded.',
      type: 'info'
    });
  };

  return (
    <div className="min-h-screen bg-[#07080e] pt-28 pb-28 text-slate-100 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-8">
        {/* 1. SUPER ADMIN HERO HEADER */}
        <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#1c102a] via-[#0e1224] to-[#0d1e2e] border border-cyan-500/30 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-xs font-bold text-cyan-300">
                <Lock className="w-3.5 h-3.5" /> Super Admin Root Core (Level 5 Clearance)
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
                Global Infrastructure & RBAC Matrix
              </h1>
              <p className="text-xs sm:text-sm text-slate-400">
                Monitor multi-region H100 compute nodes, toggle platform kill-switches, and inspect security logs.
              </p>
            </div>

            {/* Emergency Status Pill & Action */}
            <div className="flex items-center gap-3">
              {maintenanceMode && (
                <Badge variant="solid-dark" size="md">
                  MAINTENANCE ACTIVE
                </Badge>
              )}
              <Button
                size="sm"
                variant={maintenanceMode ? 'danger' : 'outline'}
                onClick={() => setShowMaintenanceModal(true)}
                leftIcon={<AlertCircle className="w-4 h-4 text-rose-400" />}
              >
                {maintenanceMode ? 'Disable Lockdown' : 'Emergency Lockdown'}
              </Button>
            </div>
          </div>

          {/* Real-time Infrastructure Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#080a14] border border-cyan-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>GPU Node Cluster</span>
                <Cpu className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">128 H100s</div>
              <div className="text-[11px] text-emerald-400 font-semibold">99.98% Uptime</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14] border border-cyan-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>Global API Latency</span>
                <Activity className="w-4 h-4 text-purple-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-cyan-300 font-mono">32 ms</div>
              <div className="text-[11px] text-slate-400">Edge CDN 14 Regions</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14] border border-cyan-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>Active Feature Flags</span>
                <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">
                {featureFlags.filter((f) => f.enabled).length} / {featureFlags.length}
              </div>
              <div className="text-[11px] text-emerald-400 font-semibold">All Systems Nominal</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#080a14] border border-cyan-500/20 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
                <span>Security Events (24h)</span>
                <ShieldAlert className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-xl sm:text-2xl font-extrabold text-white font-mono">
                {MOCK_SECURITY_LOGS.length}
              </div>
              <div className="text-[11px] text-emerald-400 font-semibold">0 Critical Breaches</div>
            </div>
          </div>
        </div>

        {/* 2. SUPER ADMIN TABS */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {[
            { id: 'cluster', label: 'AI Compute & Cluster Health', icon: <Server className="w-4 h-4" /> },
            { id: 'flags', label: 'Global Feature Flags & Kill-Switches', icon: <SlidersHorizontal className="w-4 h-4" />, count: featureFlags.length },
            { id: 'rbac', label: 'RBAC Permission Matrix', icon: <Key className="w-4 h-4" /> },
            { id: 'audit', label: 'Security Event Ledger', icon: <ShieldAlert className="w-4 h-4" />, count: MOCK_SECURITY_LOGS.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SuperAdminTab)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
                activeTab === tab.id
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-950/80 font-extrabold'
                  : 'bg-[#0e1224] text-slate-400 hover:text-white border border-purple-500/20'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono font-extrabold ${
                  activeTab === tab.id ? 'bg-black/40 text-cyan-200' : 'bg-slate-800 text-slate-400'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* 3. TAB CONTENT PANELS */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 border border-purple-500/30 shadow-2xl space-y-6">
          {/* TAB 1: AI COMPUTE & CLUSTER TELEMETRY */}
          {activeTab === 'cluster' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-lg font-extrabold text-white">AI Foundation Model Provider Telemetry</h3>
                <p className="text-xs text-slate-400">Live operational status, API latency, and monthly compute burn rates.</p>
              </div>

              {/* Provider Health Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_AI_PROVIDERS.map((prov) => (
                  <div
                    key={prov.id}
                    className="p-5 rounded-2xl bg-[#080a14] border border-purple-500/25 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-extrabold text-white">{prov.name}</h4>
                          <Badge variant={prov.status === 'operational' ? 'green' : 'amber'} size="xs">
                            {prov.status.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-xs text-purple-400 font-mono mt-0.5">{prov.modelName}</p>
                      </div>

                      <div className="text-right font-mono">
                        <div className="text-xs font-bold text-cyan-400">{prov.latencyMs} ms</div>
                        <div className="text-[10px] text-slate-500">API Latency</div>
                      </div>
                    </div>

                    {/* Quota Progress */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Cluster Quota Utilization</span>
                        <span className="font-mono text-white font-bold">{prov.quotaUsedPercentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-cyan-400 rounded-full shadow-[0_0_6px_#00f0ff]"
                          style={{ width: `${prov.quotaUsedPercentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Live Render Jobs Queue */}
              <div className="space-y-3 pt-2">
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Active Generative Render Queue</h4>
                <div className="space-y-2">
                  {MOCK_AI_JOBS.map((job) => (
                    <div
                      key={job.id}
                      className="p-3.5 rounded-2xl bg-[#080a14] border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <Badge variant="cyan" size="xs">{job.jobType}</Badge>
                          <span className="font-bold text-white">{job.projectTitle}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-mono">
                          {job.gpuCluster} • Provider: {job.provider}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <Badge variant={job.status === 'completed' ? 'green' : 'purple'} size="xs">
                          {job.status.toUpperCase()} ({job.progress}%)
                        </Badge>
                        <span className="font-mono text-slate-400">{job.startedAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GLOBAL FEATURE FLAGS */}
          {activeTab === 'flags' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-white">Global Feature Flags & Kill-Switches</h3>
                  <p className="text-xs text-slate-400">Toggle streaming capabilities and AI generation engines across user cohorts in real time.</p>
                </div>

                <Button
                  size="sm"
                  variant="cyan"
                  onClick={() => setShowAddFlagModal(true)}
                  leftIcon={<Plus className="w-4 h-4" />}
                >
                  Create Feature Flag
                </Button>
              </div>

              <div className="space-y-3">
                {featureFlags.map((flag) => (
                  <div
                    key={flag.id}
                    className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-extrabold text-white">{flag.name}</h4>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 border border-purple-500/30 text-purple-300">
                          {flag.key}
                        </span>
                        <Badge variant="cyan" size="xs">
                          Target: {flag.targetGroup.replace('_', ' ').toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">{flag.description}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                      <span className={`text-xs font-bold ${flag.enabled ? 'text-emerald-400' : 'text-slate-500'}`}>
                        {flag.enabled ? 'ENABLED' : 'DISABLED'}
                      </span>

                      <button
                        onClick={() => {
                          toggleFeatureFlag(flag.id);
                          addToast({
                            title: 'Flag State Updated',
                            description: `"${flag.name}" is now ${!flag.enabled ? 'ENABLED' : 'DISABLED'}.`,
                            type: 'info'
                          });
                        }}
                        className="cursor-pointer"
                        title={flag.enabled ? 'Disable Flag' : 'Enable Flag'}
                      >
                        {flag.enabled ? (
                          <ToggleRight className="w-8 h-8 text-cyan-400" />
                        ) : (
                          <ToggleLeft className="w-8 h-8 text-slate-600" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: RBAC MATRIX */}
          {activeTab === 'rbac' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="border-b border-slate-800 pb-4">
                <h3 className="text-lg font-extrabold text-white">Role-Based Access Control (RBAC) Permission Matrix</h3>
                <p className="text-xs text-slate-400">System authorization boundaries across platform tiers.</p>
              </div>

              {/* RBAC Table */}
              <div className="overflow-x-auto rounded-2xl border border-purple-500/20 bg-[#080a14]">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#0e1224] text-slate-400 uppercase font-bold text-[10px] tracking-wider border-b border-slate-800">
                    <tr>
                      <th className="p-4">Platform Capability / Action</th>
                      <th className="p-4 text-center">Viewer</th>
                      <th className="p-4 text-center">Studio Creator</th>
                      <th className="p-4 text-center">Content Admin</th>
                      <th className="p-4 text-center text-cyan-400">Super Admin</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-semibold">
                    {[
                      { action: 'Stream 4K UHD & Dolby Atmos AI Cinema', viewer: true, creator: true, admin: true, superadmin: true },
                      { action: 'Offline Downloads & Mobile Sync', viewer: true, creator: true, admin: true, superadmin: true },
                      { action: 'Launch 9-Step AI Filmmaking Pipeline Wizard', viewer: false, creator: true, admin: true, superadmin: true },
                      { action: 'Submit Productions for Revenue Share Monetization', viewer: false, creator: true, admin: true, superadmin: true },
                      { action: 'Approve & Curation Catalog Releases', viewer: false, creator: false, admin: true, superadmin: true },
                      { action: 'AI Safety & Prompt Moderation Queue Access', viewer: false, creator: false, admin: true, superadmin: true },
                      { action: 'Approve & Disburse Creator Revenue Payouts', viewer: false, creator: false, admin: true, superadmin: true },
                      { action: 'Toggle Global Feature Flags & Kill-Switches', viewer: false, creator: false, creatorAdmin: false, admin: false, superadmin: true },
                      { action: 'Export Tamper-Proof Security Audit Event Ledgers', viewer: false, creator: false, admin: false, superadmin: true }
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-900/40 transition-colors">
                        <td className="p-4 text-white font-bold">{row.action}</td>
                        <td className="p-4 text-center">
                          {row.viewer ? <Check className="w-4 h-4 text-emerald-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />}
                        </td>
                        <td className="p-4 text-center">
                          {row.creator ? <Check className="w-4 h-4 text-emerald-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />}
                        </td>
                        <td className="p-4 text-center">
                          {row.admin ? <Check className="w-4 h-4 text-emerald-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />}
                        </td>
                        <td className="p-4 text-center">
                          {row.superadmin ? <Check className="w-4 h-4 text-cyan-400 mx-auto" /> : <X className="w-4 h-4 text-slate-600 mx-auto" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: AUDIT LOGS */}
          {activeTab === 'audit' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-extrabold text-white">Immutable Security Audit Event Ledger</h3>
                  <p className="text-xs text-slate-400">Cryptographically verifiable log of all administrative actions and parameter changes.</p>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleExportAuditLogs}
                  leftIcon={<Download className="w-4 h-4 text-cyan-400" />}
                >
                  Export Audit JSON
                </Button>
              </div>

              <div className="space-y-2.5">
                {MOCK_SECURITY_LOGS.map((log) => (
                  <div
                    key={log.id}
                    className="p-4 rounded-2xl bg-[#080a14] border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="green" size="xs">{log.status}</Badge>
                        <span className="font-bold text-white font-mono">{log.action}</span>
                      </div>
                      <p className="text-slate-400">{log.resource}</p>
                      <p className="text-[11px] text-purple-300">
                        Actor: {log.actor} ({log.actorRole}) • IP: {log.ipAddress}
                      </p>
                    </div>

                    <span className="font-mono text-slate-500 text-[11px] shrink-0">
                      {log.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: EMERGENCY LOCKDOWN CONFIRMATION */}
      <Modal
        isOpen={showMaintenanceModal}
        onClose={() => setShowMaintenanceModal(false)}
        title="Emergency Lockdown Confirmation"
        maxWidth="md"
      >
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-rose-950 border border-rose-500 flex items-center justify-center mx-auto text-rose-400">
            <ShieldAlert className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <h4 className="text-base font-bold text-white">
              {maintenanceMode ? 'Disable Emergency Maintenance?' : 'Engage Emergency Platform Lockdown?'}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {maintenanceMode
                ? 'This will resume normal 4K video playback and AI Creator Studio generation queues globally.'
                : 'This will instantly pause all public streaming, lock creation compute queues, and display a maintenance screen to subscribers.'}
            </p>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button
              size="md"
              variant="outline"
              onClick={() => setShowMaintenanceModal(false)}
              className="flex-1 justify-center"
            >
              Cancel
            </Button>
            <Button
              size="md"
              variant="danger"
              onClick={handleToggleMaintenance}
              className="flex-1 justify-center font-bold"
            >
              {maintenanceMode ? 'Restore Platform' : 'Confirm Lockdown'}
            </Button>
          </div>
        </div>
      </Modal>

      {/* MODAL 2: CREATE FEATURE FLAG */}
      <Modal
        isOpen={showAddFlagModal}
        onClose={() => setShowAddFlagModal(false)}
        title="Create New Feature Flag"
        maxWidth="md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setShowAddFlagModal(false);
            setNewFlagName('');
            setNewFlagKey('');
            setNewFlagDesc('');
            addToast({ title: 'Feature Flag Created', description: `Flag "${newFlagName}" registered in global matrix.`, type: 'success' });
          }}
          className="space-y-4"
        >
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Feature Flag Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Real-Time 8K HDR Neural Pass"
              value={newFlagName}
              onChange={(e) => setNewFlagName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Flag Identifier Key</label>
            <input
              type="text"
              required
              placeholder="ENABLE_8K_HDR_PASS"
              value={newFlagKey}
              onChange={(e) => setNewFlagKey(e.target.value.toUpperCase().replace(/\s+/g, '_'))}
              className="w-full px-3 py-2 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs font-mono text-cyan-300 focus:outline-hidden focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Description</label>
            <textarea
              rows={3}
              required
              placeholder="Technical description of what this flag enables..."
              value={newFlagDesc}
              onChange={(e) => setNewFlagDesc(e.target.value)}
              className="w-full p-2.5 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs text-white focus:outline-hidden focus:border-cyan-400 leading-relaxed"
            />
          </div>

          <Button type="submit" size="md" variant="cyan" className="w-full justify-center font-bold">
            Deploy Feature Flag
          </Button>
        </form>
      </Modal>
    </div>
  );
};

