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
import { HelpContactPage } from './pages/public/HelpContactPage';
import { AboutPage } from './pages/public/AboutPage';
import { TermsPage } from './pages/public/TermsPage';
import { PrivacyPage } from './pages/public/PrivacyPage';
import { NotFoundPage } from './pages/public/NotFoundPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#06070a] text-slate-100 selection:bg-cyan-500 selection:text-black">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ToastContainer />
      <Routes>
        <Route element={<MainLayout />}>
          {/* Consumer OTT Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/series" element={<SeriesPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/series/:id" element={<SeriesDetailsPage />} />
          <Route path="/pricing" element={<PricingPage />} />

          {/* User Account & Library */}
          <Route path="/my-list" element={<MyListPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />

          {/* Public Information Pages */}
          <Route path="/faq" element={<HelpContactPage />} />
          <Route path="/help" element={<HelpContactPage />} />
          <Route path="/contact" element={<HelpContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Fullscreen Video Player */}
        <Route path="/watch/:id" element={<WatchPlayerPage />} />

        {/* Authentication Suite */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
