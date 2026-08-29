import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useToastStore } from '../../store/toastStore';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { UserRole } from '../../types';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Phone, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle,
  Check
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, setRole } = useAuthStore();
  const { addToast } = useToastStore();

  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [identifier, setIdentifier] = useState<string>('alex.vance@neuralstream.ai');
  const [phone, setPhone] = useState<string>('+1 (555) 019-2834');
  const [password, setPassword] = useState<string>('NeuralPass2099!');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSocialLoading, setIsSocialLoading] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Touched state for inline validation
  const [identifierTouched, setIdentifierTouched] = useState<boolean>(false);
  const [passwordTouched, setPasswordTouched] = useState<boolean>(false);

  // Field validity calculations
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
  const isPhoneValid = phone.replace(/\D/g, '').length >= 10;
  const isPasswordValid = password.length >= 6;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIdentifierTouched(true);
    setPasswordTouched(true);
    setErrorMessage('');

    if (authMethod === 'email' && !isEmailValid) {
      setErrorMessage('Please provide a valid email address (e.g. name@domain.com).');
      return;
    }

    if (authMethod === 'phone' && !isPhoneValid) {
      setErrorMessage('Please enter a valid 10-digit phone number.');
      return;
    }

    if (!isPasswordValid) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      login(authMethod === 'email' ? identifier : `${phone.replace(/\D/g, '')}@sms.aiflix.com`);
      setIsLoading(false);
      addToast({
        title: 'Welcome Back!',
        description: 'Successfully authenticated to AIflix neural cluster.',
        type: 'success'
      });
      navigate('/');
    }, 700);
  };

  const handleSocialLogin = (provider: 'google' | 'apple' | 'discord' | 'github') => {
    setIsSocialLoading(provider);
    setTimeout(() => {
      const providerNames = {
        google: 'Google Account (alex.vance@gmail.com)',
        apple: 'Apple ID (alex.vance@icloud.com)',
        discord: 'Discord OAuth (CyberVance#2099)',
        github: 'GitHub OAuth (@neural-alex)'
      };

      login(`alex.${provider}@social.aiflix.com`, `Alex (${provider.toUpperCase()})`);
      setIsSocialLoading(null);
      addToast({
        title: `Connected via ${provider.toUpperCase()}`,
        description: providerNames[provider],
        type: 'success'
      });
      navigate('/');
    }, 800);
  };

  const handleQuickRoleLogin = (role: UserRole, email: string) => {
    setRole(role);
    login(email);
    addToast({
      title: `Logged in as ${role.toUpperCase()}`,
      description: `Persona active: ${email}`,
      type: 'info'
    });
    navigate(role === 'creator' ? '/creator' : role === 'admin' || role === 'superadmin' ? '/admin' : '/');
  };

  return (
    <div className="min-h-screen bg-[#07080e] relative flex items-center justify-center p-4 py-16 overflow-hidden">
      {/* Dynamic Background Mesh & Vignettes */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,50,220,0.25),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute -left-40 -top-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Glassmorphic Card Container */}
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 backdrop-blur-2xl border border-purple-500/30 shadow-2xl shadow-purple-950/80 z-10 space-y-5">
        {/* Logo and Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex justify-center mb-1">
            <Logo size="md" showTagline={false} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
            Sign In to <span className="gradient-aiflix-text">AIflix</span>
          </h1>
          <p className="text-xs text-slate-400">
            Stream 4K AI cinema, direct movies, and manage creations
          </p>
        </div>

        {/* 1. SOCIAL LOGIN PLACEHOLDERS & FAST CONNECT */}
        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-2">
            {/* Google */}
            <button
              type="button"
              disabled={!!isSocialLoading}
              onClick={() => handleSocialLogin('google')}
              className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
              title="Sign in with Google"
            >
              {isSocialLoading === 'google' ? (
                <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" />
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z" />
                  <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.8s.2-2.1.4-2.8L1.9 6.3C.7 8.7 0 10.3 0 12s.7 3.3 1.9 5.7l3.7-2.9z" />
                  <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 20.4 7.5 23 12 23z" />
                </svg>
              )}
            </button>

            {/* Apple */}
            <button
              type="button"
              disabled={!!isSocialLoading}
              onClick={() => handleSocialLogin('apple')}
              className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
              title="Sign in with Apple"
            >
              {isSocialLoading === 'apple' ? (
                <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.85c.62-.76 1.04-1.82.93-2.85-.9.04-1.98.6-2.62 1.36-.57.65-1.06 1.73-.93 2.74 1.01.08 2-.49 2.62-1.25z"/>
                </svg>
              )}
            </button>

            {/* Discord */}
            <button
              type="button"
              disabled={!!isSocialLoading}
              onClick={() => handleSocialLogin('discord')}
              className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
              title="Sign in with Discord"
            >
              {isSocialLoading === 'discord' ? (
                <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4 fill-[#5865F2]" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              )}
            </button>

            {/* GitHub */}
            <button
              type="button"
              disabled={!!isSocialLoading}
              onClick={() => handleSocialLogin('github')}
              className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
              title="Sign in with GitHub"
            >
              {isSocialLoading === 'github' ? (
                <div className="w-4 h-4 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-800 w-full" />
          <span className="bg-[#0e1224] px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest absolute">
            Or With Credentials
          </span>
        </div>

        {/* Auth Method Switcher (Email vs Phone) */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-[#080a14] rounded-2xl border border-purple-500/25">
          <button
            type="button"
            onClick={() => {
              setAuthMethod('email');
              setErrorMessage('');
            }}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              authMethod === 'email'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" /> Email
          </button>

          <button
            type="button"
            onClick={() => {
              setAuthMethod('phone');
              setErrorMessage('');
            }}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              authMethod === 'phone'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Phone className="w-3.5 h-3.5" /> Phone
          </button>
        </div>

        {/* Error Alert Box */}
        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Main Login Form with Real-Time Field Validation */}
        <form onSubmit={handleLoginSubmit} className="space-y-3.5">
          {/* Email / Phone Field */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              {authMethod === 'email' ? 'Email Address' : 'Phone Number'}
            </label>
            <div className="relative">
              {authMethod === 'email' ? (
                <>
                  <Mail className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="you@neuralstream.ai"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onBlur={() => setIdentifierTouched(true)}
                    className={`w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#080a14] border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden transition-colors ${
                      identifierTouched
                        ? isEmailValid
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-rose-500/60 focus:border-rose-400'
                        : 'border-purple-500/30 focus:border-cyan-400'
                    }`}
                  />
                  {identifierTouched && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isEmailValid ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      )}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <Phone className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onBlur={() => setIdentifierTouched(true)}
                    className={`w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#080a14] border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden transition-colors ${
                      identifierTouched
                        ? isPhoneValid
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-rose-500/60 focus:border-rose-400'
                        : 'border-purple-500/30 focus:border-cyan-400'
                    }`}
                  />
                  {identifierTouched && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isPhoneValid ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
            {identifierTouched && authMethod === 'email' && !isEmailValid && (
              <p className="text-[10px] text-rose-400 pl-1">Please enter a valid email address.</p>
            )}
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                onBlur={() => setPasswordTouched(true)}
                className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#080a14] border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden transition-colors font-mono ${
                  passwordTouched
                    ? isPasswordValid
                      ? 'border-emerald-500/60 focus:border-emerald-400'
                      : 'border-rose-500/60 focus:border-rose-400'
                    : 'border-purple-500/30 focus:border-cyan-400'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordTouched && !isPasswordValid && (
              <p className="text-[10px] text-rose-400 pl-1">Password must be at least 6 characters.</p>
            )}
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center justify-between pt-0.5">
            <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded-md border-purple-500/40 bg-slate-900 text-purple-600 focus:ring-0 accent-purple-600 cursor-pointer"
              />
              <span>Remember me on this device</span>
            </label>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            size="lg"
            variant="cyan"
            isLoading={isLoading}
            className="w-full justify-center font-bold shadow-lg shadow-cyan-950/70"
            rightIcon={<ArrowRight className="w-4 h-4" />}
          >
            {isLoading ? 'Authenticating...' : 'Sign In'}
          </Button>
        </form>

        {/* 1-Click Quick Persona Demo Selector */}
        <div className="pt-2 space-y-2 border-t border-slate-800/80">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">
            Demo Persona Quick-Access
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleQuickRoleLogin('viewer', 'alex.vance@neuralstream.ai')}
              className="p-2.5 rounded-xl bg-[#080a14] border border-purple-500/20 hover:border-cyan-400 text-left transition-all cursor-pointer group"
            >
              <div className="text-[11px] font-bold text-cyan-400 group-hover:text-cyan-300">👤 Viewer</div>
              <div className="text-[10px] text-slate-400">Stream & Watchlist</div>
            </button>

            <button
              type="button"
              onClick={() => handleQuickRoleLogin('creator', 'creator.lead@neuralcraft.studio')}
              className="p-2.5 rounded-xl bg-[#080a14] border border-purple-500/20 hover:border-purple-400 text-left transition-all cursor-pointer group"
            >
              <div className="text-[11px] font-bold text-purple-400 group-hover:text-purple-300">🎬 Studio Creator</div>
              <div className="text-[10px] text-slate-400">AI Creator Studio</div>
            </button>
          </div>
        </div>

        {/* Footer Link */}
        <div className="text-center text-xs text-slate-400 pt-1">
          Don’t have an AIflix account?{' '}
          <Link to="/signup" className="text-cyan-400 font-bold hover:underline">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};
