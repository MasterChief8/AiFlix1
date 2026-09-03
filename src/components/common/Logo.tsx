import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  className?: string;
  linkToHome?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = true,
  className = '',
  linkToHome = true
}) => {
  const sizeMap = {
    sm: { img: 'w-8 h-8 sm:w-8.5 sm:h-8.5', text: 'text-lg sm:text-xl', tag: 'text-[8px] sm:text-[9px] tracking-[0.18em]' },
    md: { img: 'w-9 h-9 sm:w-10 sm:h-10', text: 'text-xl sm:text-2xl', tag: 'text-[9px] sm:text-[10px] tracking-[0.2em]' },
    lg: { img: 'w-11 h-11 sm:w-13 sm:h-13', text: 'text-2xl sm:text-3xl', tag: 'text-xs tracking-[0.25em]' },
    xl: { img: 'w-14 h-14 sm:w-16 sm:h-16', text: 'text-3xl sm:text-4xl', tag: 'text-xs sm:text-sm tracking-[0.3em]' }
  };

  const current = sizeMap[size];

  const content = (
    <div className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}>
      {/* Classic Branding Emblem */}
      <div className={`${current.img} rounded-xl overflow-hidden shadow-lg shadow-purple-950/60 border border-white/20 select-none shrink-0 bg-black flex items-center justify-center`}>
        <img
          src="/aiphlix-logo.jpg"
          alt="AIPHLIX"
          className="w-full h-full object-cover object-[center_35%]"
        />
      </div>

      {/* Brand Wordmark & Tagline */}
      <div className="flex flex-col justify-center">
        <span className={`font-black tracking-wider ${current.text} bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent leading-none font-display`}>
          AIPHLIX
        </span>
        {showTagline && (
          <span className={`font-mono font-bold uppercase text-cyan-400 ${current.tag} leading-none mt-1 opacity-90 hidden sm:block`}>
            CINEMA REDEFINED. STREAM UNLIMITED.
          </span>
        )}
      </div>
    </div>
  );

  if (linkToHome) {
    return (
      <Link to="/" className="inline-flex shrink-0 transition-transform active:scale-98 hover:opacity-90">
        {content}
      </Link>
    );
  }

  return content;
};
