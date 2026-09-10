"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

function GlassFilter() {
  return (
    <svg className="hidden" aria-hidden="true">
      <defs>
        <filter id="liquid-glass-filter" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="2" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="1.5" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="50" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="2.5" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "white";
  asChild?: boolean;
  href?: string;
}

const LiquidButton = React.forwardRef<HTMLButtonElement, LiquidButtonProps>(
  ({ className, variant = "primary", children, href, onClick, ...props }, ref) => {
    const baseClass = cn(
      "relative inline-flex items-center justify-center gap-2 cursor-pointer",
      "whitespace-nowrap font-semibold transition-all duration-300",
      "rounded-[10px] px-6 py-3 text-sm outline-none select-none",
      "hover:scale-[1.03] active:scale-[0.97]",
      className
    );

    const shadows =
      variant === "primary"
        ? "shadow-[0_0_8px_rgba(46,204,138,0.25),0_2px_8px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.15)]"
        : variant === "secondary"
        ? "shadow-[0_0_8px_rgba(108,60,225,0.25),0_2px_8px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.35),inset_0_-1px_0_rgba(0,0,0,0.15)]"
        : variant === "white"
        ? "shadow-[0_0_8px_rgba(255,255,255,0.3),0_2px_8px_rgba(0,0,0,0.10),inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(0,0,0,0.08)]"
        : "shadow-[0_2px_8px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.3)]";

    const bg =
      variant === "primary"
        ? "bg-[rgba(46,204,138,0.75)] text-[#16113A]"
        : variant === "secondary"
        ? "bg-[rgba(108,60,225,0.65)] text-white"
        : variant === "white"
        ? "bg-[rgba(255,255,255,0.88)] text-[#16113A]"
        : "bg-[rgba(255,255,255,0.18)] text-white";

    const content = (
      <>
        {/* Backdrop glass distortion */}
        <div
          className="absolute inset-0 rounded-[10px] -z-10 overflow-hidden"
          style={{ backdropFilter: 'blur(12px) saturate(160%) url("#liquid-glass-filter")', WebkitBackdropFilter: 'blur(12px) saturate(160%)' }}
        />
        {/* Top shine */}
        <div className="absolute top-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/70 to-transparent rounded-full pointer-events-none" />
        {/* Content */}
        <span className="relative z-10">{children}</span>
        <GlassFilter />
      </>
    );

    if (href) {
      return (
        <a
          href={href}
          className={cn(baseClass, bg, shadows)}
          onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        >
          {content}
        </a>
      );
    }

    return (
      <button ref={ref} className={cn(baseClass, bg, shadows)} {...props}>
        {content}
      </button>
    );
  }
);

LiquidButton.displayName = "LiquidButton";

export { LiquidButton };
