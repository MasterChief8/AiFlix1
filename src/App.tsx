import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/ToastContainer';
import { HomePage } from './pages/public/HomePage';
import { MoviesPage } from './pages/public/MoviesPage';
import { SeriesPage } from './pages/public/SeriesPage';
import { SearchPage } from './pages/public/SearchPage';
import { MovieDetailsPage } from './pages/public/MovieDetailsPage';
import { SeriesDetailsPage } from './pages/public/SeriesDetailsPage';
import { WatchPlayerPage } from './pages/streaming/WatchPlayerPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { PricingPage } from './pages/public/PricingPage';
import { ProfilePage } from './pages/user/ProfilePage';
import { SettingsPage } from './pages/user/SettingsPage';
import { NotificationsPage } from './pages/user/NotificationsPage';
import { MyListPage } from './pages/user/MyListPage';
import { HistoryPage } from './pages/user/HistoryPage';
import { DownloadsPage } from './pages/user/DownloadsPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { SuperAdminDashboardPage } from './pages/admin/SuperAdminDashboardPage';
import { CreatorDashboardPage } from './pages/creator/CreatorDashboardPage';
import { CreatorWizardPage } from './pages/creator/CreatorWizardPage';
import { HelpContactPage } from './pages/public/HelpContactPage';
import { AboutPage } from './pages/public/AboutPage';
import { TermsPage } from './pages/public/TermsPage';
import { PrivacyPage } from './pages/public/PrivacyPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#07080e] text-slate-100 selection:bg-purple-600 selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

const ScreenPlaceholder: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-4 max-w-lg mx-auto pt-28">
    <div className="w-16 h-16 rounded-3xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400 font-mono text-xl font-bold">
      AI
    </div>
    <div className="space-y-1">
      <h2 className="text-2xl font-extrabold text-white">{title}</h2>
      <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ToastContainer />
      <Routes>
        <Route element={<MainLayout />}>
          {/* SCREEN 1: Landing / Home Page */}
          <Route path="/" element={<HomePage />} />

          {/* SCREEN 2: Browse Movies */}
          <Route path="/movies" element={<MoviesPage />} />

          {/* SCREEN 3: Web Series */}
          <Route path="/series" element={<SeriesPage />} />

          {/* SCREEN 4: Search & Discovery */}
          <Route path="/search" element={<SearchPage />} />

          {/* SCREEN 5: Movie Details */}
          <Route path="/movie/:id" element={<MovieDetailsPage />} />

          {/* SCREEN 6: Series Details */}
          <Route path="/series/:id" element={<SeriesDetailsPage />} />

          {/* SCREEN 8: Subscription & Pricing */}
          <Route path="/pricing" element={<PricingPage />} />

          {/* SCREEN 12: My List */}
          <Route path="/my-list" element={<MyListPage />} />

          {/* SCREEN 13: Watch History */}
          <Route path="/history" element={<HistoryPage />} />

          {/* SCREEN 14: Offline Downloads */}
          <Route path="/downloads" element={<DownloadsPage />} />

          {/* SCREEN 9: User Profile & Account */}
          <Route path="/profile" element={<ProfilePage />} />

          {/* SCREEN 10: Platform Settings */}
          <Route path="/settings" element={<SettingsPage />} />

          {/* SCREEN 11: Notifications Center */}
          <Route path="/notifications" element={<NotificationsPage />} />

          {/* SCREEN 15: AI Creator Studio Suite */}
          <Route path="/creator" element={<CreatorDashboardPage />} />
          <Route path="/creator/wizard" element={<CreatorWizardPage />} />
          <Route path="/creator/new" element={<CreatorWizardPage />} />
          
          {/* SCREEN 16: Admin Command Center */}
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/*" element={<AdminDashboardPage />} />

          {/* SCREEN 17: Super Admin Core */}
          <Route path="/superadmin" element={<SuperAdminDashboardPage />} />
          <Route path="/superadmin/*" element={<SuperAdminDashboardPage />} />

          {/* PUBLIC SUPPORT & CONTENT PAGES */}
          <Route path="/faq" element={<HelpContactPage />} />
          <Route path="/help" element={<HelpContactPage />} />
          <Route path="/contact" element={<HelpContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
        </Route>

        {/* SCREEN 7: Fullscreen Watch Player (Dedicated Fullscreen) */}
        <Route path="/watch/:id" element={<WatchPlayerPage />} />

        {/* AUTHENTICATION SUITE */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

