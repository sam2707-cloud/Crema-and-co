import React from 'react';
import { ASSETS } from '../data/assets';

interface BrandLogoProps {
  variant?: 'badge' | 'text' | 'combined' | 'compact';
  className?: string;
  badgeSize?: 'sm' | 'md' | 'lg' | 'xl';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'combined',
  className = '',
  badgeSize = 'md',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8 rounded-md text-sm',
    md: 'w-10 h-10 rounded-lg text-lg',
    lg: 'w-14 h-14 rounded-xl text-2xl',
    xl: 'w-20 h-20 rounded-2xl text-3xl',
  };

  const badgeElement = (
    <div
      id="brand-logo-badge"
      className={`relative inline-flex items-center justify-center overflow-hidden bg-[#92C4DD] text-white shadow-sm select-none transition-transform duration-300 hover:scale-105 ${sizeClasses[badgeSize]}`}
      style={{
        boxShadow: '0 4px 14px 0 rgba(146, 196, 221, 0.35)',
      }}
    >
      <img
        src={ASSETS.cremaLogo}
        alt="Crema & Co."
        className="w-full h-full object-cover rounded-[inherit]"
      />
    </div>
  );

  if (variant === 'badge') {
    return badgeElement;
  }

  if (variant === 'text') {
    return (
      <div className={`flex flex-col ${className}`}>
        <span className="font-serif text-2xl md:text-3xl font-semibold tracking-tight text-[#16425B] leading-none">
          Crema <span className="font-script text-2xl md:text-3xl font-normal text-[#92C4DD]">&</span> Co.
        </span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#7A6B63] font-medium mt-1">
          Specialty Coffee • Dhaka
        </span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <div className="w-8 h-8 rounded-lg bg-[#92C4DD] flex items-center justify-center text-white shadow-xs">
          <span className="font-script text-base leading-none pt-0.5">C</span>
        </div>
        <span className="font-serif text-xl font-medium tracking-tight text-[#16425B]">
          Crema & Co.
        </span>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {badgeElement}
      <div className="flex flex-col text-left">
        <div className="flex items-baseline gap-1">
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-[#16425B] leading-none">
            Crema & Co.
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.22em] text-[#7A6B63] font-semibold mt-1">
          Gulshan • Dhaka
        </span>
      </div>
    </div>
  );
};
