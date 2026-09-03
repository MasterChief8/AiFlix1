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
  AlertCircle,
  Loader2
} from 'lucide-react';

// Social Provider SVG Icons
const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
  </svg>
);

const AppleIcon = () => (
  <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.65 1.35-.56.65-.96 1.7-0.83 2.72.99.08 2-.51 2.56-1.22z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-[#1877F2] shrink-0" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const XIcon = () => (
  <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const { addToast } = useToastStore();

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [acceptTerms, setAcceptTerms] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSocialLoading, setIsSocialLoading] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 6;
  const isConfirmValid = confirmPassword === password;

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!isEmailValid) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!isPasswordValid) {
      setErrorMessage('Password must be at least 6 characters.');
      return;
    }
    if (!isConfirmValid) {
      setErrorMessage('Passwords do not match.');
      return;
    }
    if (!acceptTerms) {
      setErrorMessage('You must accept the Terms of Service to continue.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      login(email, name);
      setIsLoading(false);
      setIsSuccess(true);
      addToast({
        title: 'Account Created!',
        description: `Welcome to AIPHLIX, ${name}.`,
        type: 'success'
      });
    }, 800);
  };

  const handleSocialSignup = (provider: 'Google' | 'Apple' | 'Facebook' | 'X') => {
    setIsSocialLoading(provider);
    setTimeout(() => {
      const socialEmail = `alex.${provider.toLowerCase()}@social.aiphlix.com`;
      const socialName = `Alex (${provider})`;
      setName(socialName);
      login(socialEmail, socialName);
      setIsSocialLoading(null);
      setIsSuccess(true);
      addToast({
        title: `Account Linked via ${provider}`,
        description: `Successfully authenticated with your ${provider} account.`,
        type: 'success'
      });
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#06070a] relative flex items-center justify-center p-4 py-16 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -left-40 -top-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-[#12141e] border border-white/10 shadow-2xl z-10 space-y-5">
        {isSuccess ? (
          <div className="text-center space-y-5 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">Welcome to AIPHLIX!</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your account is ready, <strong className="text-cyan-400">{name}</strong>. Enjoy unlimited streaming across all your devices.
              </p>
            </div>

            <div className="pt-2">
              <Button
                size="md"
                variant="primary"
                onClick={() => navigate('/')}
                className="w-full justify-center font-bold cursor-pointer"
              >
                Start Watching Now
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="text-center space-y-2">
              <div className="inline-flex justify-center mb-1">
                <Logo size="md" showTagline={false} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Create Your Account
              </h1>
              <p className="text-xs text-slate-400">
                Unlimited movies, series, and 4K cinema
              </p>
            </div>

            {/* Social Media Sign-Up Buttons */}
            <div className="space-y-2 pt-1">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSocialSignup('Google')}
                  disabled={isLoading || isSocialLoading !== null}
                  className="flex items-center justify-center gap-2.5 py-2 px-3 rounded-xl bg-[#090a0f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer hover:border-white/20 active:scale-98"
                >
                  {isSocialLoading === 'Google' ? <Loader2 className="w-4 h-4 animate-spin text-cyan-400" /> : <GoogleIcon />}
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialSignup('Apple')}
                  disabled={isLoading || isSocialLoading !== null}
                  className="flex items-center justify-center gap-2.5 py-2 px-3 rounded-xl bg-[#090a0f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer hover:border-white/20 active:scale-98"
                >
                  {isSocialLoading === 'Apple' ? <Loader2 className="w-4 h-4 animate-spin text-cyan-400" /> : <AppleIcon />}
                  <span>Apple</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialSignup('Facebook')}
                  disabled={isLoading || isSocialLoading !== null}
                  className="flex items-center justify-center gap-2.5 py-2 px-3 rounded-xl bg-[#090a0f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer hover:border-white/20 active:scale-98"
                >
                  {isSocialLoading === 'Facebook' ? <Loader2 className="w-4 h-4 animate-spin text-cyan-400" /> : <FacebookIcon />}
                  <span>Facebook</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSocialSignup('X')}
                  disabled={isLoading || isSocialLoading !== null}
                  className="flex items-center justify-center gap-2.5 py-2 px-3 rounded-xl bg-[#090a0f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer hover:border-white/20 active:scale-98"
                >
                  {isSocialLoading === 'X' ? <Loader2 className="w-4 h-4 animate-spin text-cyan-400" /> : <XIcon />}
                  <span>X (Twitter)</span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative flex items-center justify-center pt-2">
                <div className="border-t border-white/10 w-full" />
                <span className="bg-[#12141e] px-3 text-[10px] uppercase font-bold tracking-wider text-slate-400 whitespace-nowrap">
                  Or register with email
                </span>
                <div className="border-t border-white/10 w-full" />
              </div>
            </div>

            <form onSubmit={handleSignupSubmit} className="space-y-3.5">
              {errorMessage && (
                <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Mercer"
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-10 py-2 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Confirm Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat your password"
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#090a0f] border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-center gap-2 pt-0.5">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="w-4 h-4 rounded-md accent-cyan-400 cursor-pointer"
                />
                <label htmlFor="agreeTerms" className="text-xs text-slate-400 cursor-pointer">
                  I agree to the{' '}
                  <Link to="/terms" className="text-cyan-400 underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link to="/privacy" className="text-cyan-400 underline">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              <Button
                size="md"
                variant="primary"
                type="submit"
                disabled={isLoading || isSocialLoading !== null}
                className="w-full justify-center font-bold cursor-pointer"
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </form>

            <div className="text-center text-xs text-slate-400">
              Already have an AIPHLIX account?{' '}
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
