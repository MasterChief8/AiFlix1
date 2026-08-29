import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Logo } from '../common/Logo';
import { useAuthStore } from '../../store/authStore';
import { useAdminStore } from '../../store/adminStore';
import { 
  LayoutDashboard, 
  Film, 
  CheckSquare, 
  FolderTree, 
  AlertTriangle, 
  Users, 
  Sparkles, 
  CreditCard, 
  DollarSign, 
  Headphones, 
  Bell, 
  BarChart3, 
  Settings, 
  Cpu, 
  Activity, 
  Flag, 
  ShieldAlert, 
  ArrowLeft,
  Server
} from 'lucide-react';

interface SidebarLink {
  label: string;
  path: string;
  icon: React.ReactNode;
  counter?: number;
  counterColor?: string;
  badge?: string;
}

export const AdminSidebar: React.FC = () => {
  const { user } = useAuthStore();
  const { moderationQueue, supportTickets } = useAdminStore();
  const location = useLocation();

  const isSuperAdmin = location.pathname.startsWith('/superadmin');

  const pendingModeration = moderationQueue.filter((m) => m.status === 'pending').length;
  const openTickets = supportTickets.filter((t) => t.status === 'open').length;

  const adminLinks: SidebarLink[] = [
    { label: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { 
      label: 'Content Review', 
      path: '/admin/review', 
      icon: <CheckSquare className="w-4 h-4" />,
      badge: 'Review'
    },
    { label: 'All Content', path: '/admin/content', icon: <Film className="w-4 h-4" /> },
    { 
      label: 'AI Moderation Queue', 
      path: '/admin/moderation', 
      icon: <AlertTriangle className="w-4 h-4" />,
      counter: pendingModeration,
      counterColor: 'bg-rose-600 text-white'
    },
    { label: 'Categories & Genres', path: '/admin/categories', icon: <FolderTree className="w-4 h-4" /> },
    { label: 'Users Directory', path: '/admin/users', icon: <Users className="w-4 h-4" /> },
    { label: 'Creator Network', path: '/admin/creators', icon: <Sparkles className="w-4 h-4" /> },
    { label: 'Subscriptions & Tx', path: '/admin/payments', icon: <CreditCard className="w-4 h-4" /> },
    { label: 'Creator Payouts', path: '/admin/payouts', icon: <DollarSign className="w-4 h-4" /> },
    { 
      label: 'Support Tickets', 
      path: '/admin/support', 
      icon: <Headphones className="w-4 h-4" />,
      counter: openTickets,
      counterColor: 'bg-amber-600 text-white'
    },
    { label: 'Broadcast Alerts', path: '/admin/notifications', icon: <Bell className="w-4 h-4" /> },
    { label: 'Admin Settings', path: '/admin/settings', icon: <Settings className="w-4 h-4" /> }
  ];

  const superAdminLinks: SidebarLink[] = [
    { label: 'Global Infrastructure', path: '/superadmin', icon: <Activity className="w-4 h-4" /> },
    { label: 'Admin RBAC Matrix', path: '/superadmin/admins', icon: <Users className="w-4 h-4" /> },
    { label: 'AI Provider APIs', path: '/superadmin/ai', icon: <Cpu className="w-4 h-4" /> },
    { label: 'AI Job Queue Monitor', path: '/superadmin/jobs', icon: <Server className="w-4 h-4" /> },
    { label: 'CDN & Storage Health', path: '/superadmin/system', icon: <Activity className="w-4 h-4" /> },
    { label: 'Feature Flags', path: '/superadmin/features', icon: <Flag className="w-4 h-4" /> },
    { label: 'Security & Audit Logs', path: '/superadmin/security', icon: <ShieldAlert className="w-4 h-4" /> },
    { label: 'Cluster Settings', path: '/superadmin/settings', icon: <Settings className="w-4 h-4" /> }
  ];

  const activeLinks = isSuperAdmin ? superAdminLinks : adminLinks;

  return (
    <aside className="w-64 bg-[#0a0d1a] border-r border-purple-500/15 flex flex-col shrink-0 h-screen sticky top-0 overflow-y-auto">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between">
        <Logo size="sm" showTagline={false} />
        <Link
          to="/"
          className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 p-1 rounded-md hover:bg-slate-800 transition-colors"
          title="Exit to Viewer Portal"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> <span className="hidden sm:inline">OTT</span>
        </Link>
      </div>

      <div className="px-5 py-3 bg-[#0f1426] border-b border-purple-500/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${isSuperAdmin ? 'bg-rose-500 animate-pulse' : 'bg-amber-500'}`} />
          <span className="text-xs font-bold text-slate-200">
            {isSuperAdmin ? 'Super Admin Node' : 'Admin Operations'}
          </span>
        </div>
        <Link
          to={isSuperAdmin ? '/admin' : '/superadmin'}
          className="text-[10px] uppercase font-bold text-cyan-400 hover:underline"
        >
          {isSuperAdmin ? 'Switch to Admin' : 'Super Admin'}
        </Link>
      </div>

      <div className="flex-1 p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {isSuperAdmin ? 'Platform Governance' : 'Management Console'}
        </div>

        {activeLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/admin' || link.path === '/superadmin'}
            className={({ isActive }) =>
              `flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600/30 to-cyan-500/20 text-white border border-purple-500/40 font-semibold shadow-sm'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`
            }
          >
            <div className="flex items-center gap-2.5">
              <span className="text-purple-400">{link.icon}</span>
              <span>{link.label}</span>
            </div>

            {link.counter !== undefined && link.counter > 0 && (
              <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${link.counterColor}`}>
                {link.counter}
              </span>
            )}
            {link.badge && (
              <span className="text-[9px] uppercase font-extrabold px-1.5 py-0.2 rounded-xs bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                {link.badge}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-slate-800 bg-[#080b14] flex items-center justify-between">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover border border-purple-500/40"
          />
          <div className="overflow-hidden">
            <div className="text-xs font-bold text-white truncate">{user.name}</div>
            <div className="text-[10px] text-slate-400 capitalize">{user.role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

