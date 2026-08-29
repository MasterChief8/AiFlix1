import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Logo } from '../../components/common/Logo';
import { Button } from '../../components/common/Button';
import { useToastStore } from '../../store/toastStore';
import { 
  Mail, 
  ArrowLeft, 
  CheckCircle2, 
  Send, 
  RotateCcw, 
  KeyRound, 
  AlertCircle 
} from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const navigate = useNavigate();
  const { addToast } = useToastStore();

  const [email, setEmail] = useState<string>('alex.vance@neuralstream.ai');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isSent, setIsSent] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email.includes('@') || !email.includes('.')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
      addToast({
        title: 'Recovery Email Sent',
        description: `Reset link transmitted to ${email}`,
        type: 'info'
      });
    }, 750);
  };

  return (
    <div className="min-h-screen bg-[#07080e] relative flex items-center justify-center p-4 py-16 overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,50,220,0.25),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute -left-40 -top-40 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-40 -bottom-40 w-96 h-96 bg-cyan-400/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Glassmorphic Card Container */}
      <div className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-[#0e1224]/90 backdrop-blur-2xl border border-purple-500/30 shadow-2xl shadow-purple-950/80 z-10 space-y-6">
        {isSent ? (
          /* SENT CONFIRMATION STATE */
          <div className="text-center space-y-5 py-4 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 rounded-full bg-cyan-950/80 border-2 border-cyan-400 flex items-center justify-center mx-auto text-cyan-400 shadow-xl shadow-cyan-950/80">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white font-display">Check Your Inbox</h2>
              <p className="text-xs text-slate-300 leading-relaxed">
                We've dispatched a neural password reset token to <strong className="text-cyan-400">{email}</strong>. The link is valid for 15 minutes.
              </p>
            </div>

            <div className="space-y-3 pt-3">
              <Button
                size="md"
                variant="cyan"
                onClick={() => navigate('/reset-password')}
                className="w-full justify-center font-bold"
                rightIcon={<KeyRound className="w-4 h-4" />}
              >
                Proceed to Reset Password (Demo)
              </Button>

              <button
                onClick={() => setIsSent(false)}
                className="text-xs text-slate-400 hover:text-white flex items-center justify-center gap-1.5 mx-auto transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Re-enter Email Address
              </button>
            </div>
          </div>
        ) : (
          /* RECOVERY FORM */
          <>
            <div className="text-center space-y-2">
              <div className="inline-flex justify-center mb-1">
                <Logo size="md" showTagline={false} />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
                Reset <span className="gradient-aiflix-text">Password</span>
              </h1>
              <p className="text-xs text-slate-400">
                Enter your account email to receive a recovery token
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-purple-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="alex@neuralstream.ai"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#080a14] border border-purple-500/30 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-cyan-400 transition-colors"
                  />
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                variant="cyan"
                isLoading={isLoading}
                className="w-full justify-center font-bold shadow-lg shadow-cyan-950/70"
                rightIcon={<Send className="w-4 h-4" />}
              >
                {isLoading ? 'Transmitting Token...' : 'Send Recovery Link'}
              </Button>
            </form>

            <div className="text-center pt-2">
              <Link
                to="/login"
                className="text-xs text-slate-400 hover:text-cyan-400 inline-flex items-center gap-1.5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

