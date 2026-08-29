import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useToastStore } from '../../store/toastStore';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle,
  Check
} from 'lucide-react';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { addToast } = useToastStore();

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [acceptTerms, setAcceptTerms] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSocialLoading, setIsSocialLoading] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Touched states for validation
  const [nameTouched, setNameTouched] = useState<boolean>(false);
  const [emailTouched, setEmailTouched] = useState<boolean>(false);
  const [passwordTouched, setPasswordTouched] = useState<boolean>(false);
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState<boolean>(false);

  // Field validity calculations
  const isNameValid = name.trim().length >= 2;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 8;
  const isConfirmValid = confirmPassword.length > 0 && confirmPassword === password;

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: 'None', color: 'bg-slate-700' };
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 1) return { score: 25, label: 'Weak', color: 'bg-rose-500' };
    if (score <= 2) return { score: 50, label: 'Fair', color: 'bg-amber-500' };
    if (score === 3) return { score: 75, label: 'Good', color: 'bg-cyan-400' };
    return { score: 100, label: 'Strong (Neural-grade)', color: 'bg-emerald-400' };
  };

  const strength = getPasswordStrength();

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNameTouched(true);
    setEmailTouched(true);
    setPasswordTouched(true);
    setConfirmPasswordTouched(true);
    setErrorMessage('');

    if (!isNameValid) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }

    if (!isEmailValid) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!isPasswordValid) {
      setErrorMessage('Password must be at least 8 characters long.');
      return;
    }

    if (!isConfirmValid) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    if (!acceptTerms) {
      setErrorMessage('You must agree to the Terms of Service & Privacy Policy.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      login(email, name);
      setIsLoading(false);
      setIsSuccess(true);
      addToast({
        title: 'Account Initialized!',
        description: 'Welcome to AIflix. 100 free neural GPU credits credited.',
        type: 'success'
      });
    }, 850);
  };

  const handleSocialSignup = (provider: 'google' | 'apple' | 'discord' | 'github') => {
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
      setIsSuccess(true);
      addToast({
        title: `Account Linked via ${provider.toUpperCase()}`,
        description: providerNames[provider],
        type: 'success'
      });
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#07080e] relative flex items-center justify-center p-4 py-16 overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,50,220,0.25),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute -left-40 -top-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Glassmorphic Card Container */}
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 backdrop-blur-2xl border border-purple-500/30 shadow-2xl shadow-purple-950/80 z-10 space-y-5">
        {isSuccess ? (
          /* SUCCESS STATE */
          <div className="text-center space-y-5 py-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-xl shadow-emerald-950/80">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white font-display">Account Created!</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Welcome to AIflix, <strong className="text-cyan-400">{name || 'Alex'}</strong>. Your account has been initialized with <strong className="text-purple-300">100 GPU Render Credits</strong> and full streaming access.
              </p>
            </div>

            <div className="space-y-3 pt-3">
              <Button
                size="lg"
                variant="cyan"
                onClick={() => navigate('/')}
                className="w-full justify-center font-bold shadow-lg"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                Start Streaming Now
              </Button>

              <Button
                size="md"
                variant="outline"
                onClick={() => navigate('/pricing')}
                className="w-full justify-center"
              >
                Explore Subscription Plans
              </Button>
            </div>
          </div>
        ) : (
          /* SIGNUP FORM */
          <>
            <div className="text-center space-y-2">
              <div className="inline-flex justify-center mb-1">
                <Logo size="md" showTagline={false} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
                Create Your <span className="gradient-aiflix-text">Account</span>
              </h1>
              <p className="text-xs text-slate-400">
                Join thousands of AI cinema viewers and generative creators
              </p>
            </div>

            {/* Social Signup Placeholders */}
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-2">
                {/* Google */}
                <button
                  type="button"
                  disabled={!!isSocialLoading}
                  onClick={() => handleSocialSignup('google')}
                  className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
                  title="Sign up with Google"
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
                  onClick={() => handleSocialSignup('apple')}
                  className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
                  title="Sign up with Apple"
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
                  onClick={() => handleSocialSignup('discord')}
                  className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
                  title="Sign up with Discord"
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
                  onClick={() => handleSocialSignup('github')}
                  className="p-2.5 rounded-2xl bg-[#080a14] border border-purple-500/30 hover:border-cyan-400 hover:bg-[#12162a] flex items-center justify-center text-white transition-all cursor-pointer shadow-md disabled:opacity-50 group"
                  title="Sign up with GitHub"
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
                Or Register With Email
              </span>
            </div>

            {/* Error Message Alert */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSignupSubmit} className="space-y-3">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="Alex Vance"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onBlur={() => setNameTouched(true)}
                    className={`w-full pl-10 pr-9 py-2 rounded-xl bg-[#080a14] border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden transition-colors ${
                      nameTouched
                        ? isNameValid
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-rose-500/60 focus:border-rose-400'
                        : 'border-purple-500/30 focus:border-cyan-400'
                    }`}
                  />
                  {nameTouched && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isNameValid ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      )}
                    </div>
                  )}
                </div>
                {nameTouched && !isNameValid && (
                  <p className="text-[10px] text-rose-400 pl-1">Name must be at least 2 characters.</p>
                )}
              </div>

              {/* Email Address */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="alex@neuralstream.ai"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onBlur={() => setEmailTouched(true)}
                    className={`w-full pl-10 pr-9 py-2 rounded-xl bg-[#080a14] border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden transition-colors ${
                      emailTouched
                        ? isEmailValid
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-rose-500/60 focus:border-rose-400'
                        : 'border-purple-500/30 focus:border-cyan-400'
                    }`}
                  />
                  {emailTouched && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isEmailValid ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      )}
                    </div>
                  )}
                </div>
                {emailTouched && !isEmailValid && (
                  <p className="text-[10px] text-rose-400 pl-1">Please enter a valid email address.</p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onBlur={() => setPasswordTouched(true)}
                    className={`w-full pl-10 pr-10 py-2 rounded-xl bg-[#080a14] border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden transition-colors font-mono ${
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

                {/* Password Strength Meter */}
                {password && (
                  <div className="pt-1 space-y-1">
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>Strength: <strong className="text-white">{strength.label}</strong></span>
                      <span>{strength.score}%</span>
                    </div>
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${strength.color} transition-all duration-300`}
                        style={{ width: `${strength.score}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    onBlur={() => setConfirmPasswordTouched(true)}
                    className={`w-full pl-10 pr-9 py-2 rounded-xl bg-[#080a14] border text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden transition-colors font-mono ${
                      confirmPasswordTouched
                        ? isConfirmValid
                          ? 'border-emerald-500/60 focus:border-emerald-400'
                          : 'border-rose-500/60 focus:border-rose-400'
                        : 'border-purple-500/30 focus:border-cyan-400'
                    }`}
                  />
                  {confirmPasswordTouched && (
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      {isConfirmValid ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                      )}
                    </div>
                  )}
                </div>
                {confirmPasswordTouched && !isConfirmValid && (
                  <p className="text-[10px] text-rose-400 pl-1">Passwords do not match.</p>
                )}
              </div>

              {/* Terms Checkbox */}
              <label className="flex items-start gap-2 text-xs text-slate-400 cursor-pointer pt-0.5 select-none">
                <input
                  type="checkbox"
                  required
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-0.5 rounded-md border-purple-500/40 bg-slate-900 text-purple-600 focus:ring-0 accent-purple-600 cursor-pointer"
                />
                <span>
                  I agree to the{' '}
                  <span className="text-cyan-400 hover:underline">Terms of Service</span> and{' '}
                  <span className="text-cyan-400 hover:underline">Privacy Policy</span>.
                </span>
              </label>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                variant="cyan"
                isLoading={isLoading}
                className="w-full justify-center font-bold shadow-lg shadow-cyan-950/70"
                rightIcon={<ArrowRight className="w-4 h-4" />}
              >
                {isLoading ? 'Creating Quantum Identity...' : 'Complete Registration'}
              </Button>
            </form>

            {/* Footer */}
            <div className="text-center text-xs text-slate-400 pt-1">
              Already have an account?{' '}
              <Link to="/login" className="text-cyan-400 font-bold hover:underline">
                Sign In
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
