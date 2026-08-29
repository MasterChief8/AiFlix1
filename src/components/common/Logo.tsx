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
    sm: { img: 'w-7 h-7', text: 'text-base sm:text-lg', tag: 'text-[8px] sm:text-[9px] tracking-[0.18em]' },
    md: { img: 'w-8 h-8 sm:w-9 sm:h-9', text: 'text-lg sm:text-2xl', tag: 'text-[9px] sm:text-[10px] tracking-[0.2em]' },
    lg: { img: 'w-10 h-10 sm:w-12 sm:h-12', text: 'text-2xl sm:text-3xl', tag: 'text-xs tracking-[0.25em]' },
    xl: { img: 'w-12 h-12 sm:w-16 sm:h-16', text: 'text-3xl sm:text-4xl', tag: 'text-xs sm:text-sm tracking-[0.3em]' }
  };

  const current = sizeMap[size];

  const content = (
    <div className={`inline-flex items-center gap-2 select-none shrink-0 ${className}`}>
      {/* Square Icon Thumbnail */}
      <img
        src="/aiflix-logo.jpg"
        alt="AIflix Logo"
        className={`${current.img} object-cover rounded-xl shrink-0 shadow-md shadow-purple-950/60 border border-purple-500/40`}
      />

      {/* Brand Wordmark & Tagline */}
      <div className="flex flex-col justify-center">
        <span className={`font-black tracking-wider ${current.text} bg-gradient-to-r from-[#a855f7] via-[#d946ef] to-[#00f0ff] bg-clip-text text-transparent leading-none`}>
          AIFLIX
        </span>
        {showTagline && (
          <span className={`font-mono font-bold uppercase text-[#00f0ff] ${current.tag} leading-none mt-1 opacity-90 hidden sm:block`}>
            AI CREATES. YOU ENJOY.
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
