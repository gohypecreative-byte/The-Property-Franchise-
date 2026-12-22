// src/components/ui/Navigation.tsx
"use client";

import React from "react";
import { BrandMark } from "./BrandMark";

interface NavigationProps {
  onOpenVideo?: () => void;
  onReset?: () => void;
}

export function Navigation({ onReset }: NavigationProps) {
  return (
    <nav className="navbar-shell fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-3 sm:p-6 pt-[max(12px,env(safe-area-inset-top))] pointer-events-none">
      {/* Brand lockup: glass pill sitting over the 3D scene */}
      <button
        onClick={() => {
          onReset?.();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="pointer-events-auto group flex items-center gap-2 sm:gap-3.5 rounded-full border border-white/15 bg-[#012169]/40 py-1.5 pl-1.5 pr-3.5 sm:pr-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-300 hover:border-white/35 hover:bg-[#012169]/60 cursor-pointer max-w-[calc(100vw-24px)]"
        title="The Property Franchise - Return to Homepage"
        aria-label="The Property Franchise - Return to Homepage"
      >
        <BrandMark className="h-8 w-8 sm:h-11 sm:w-11 transition-transform duration-300 group-hover:scale-105 flex-shrink-0" />
        <span className="h-5 sm:h-7 w-px bg-white/20 flex-shrink-0" />
        <span className="flex flex-col items-start leading-none truncate">
          <span className="text-[11px] sm:text-[13px] font-bold tracking-[0.10em] sm:tracking-[0.14em] text-white uppercase whitespace-nowrap">
            The Property Franchise
          </span>
        </span>
      </button>
    </nav>
  );
}
