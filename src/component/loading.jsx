import React from 'react';
import anmol from '../webP Static/Intero/anmol.webp';

const EQUALIZER_BARS = [
  { height: 'h-4', delay: '0ms' },
  { height: 'h-7', delay: '120ms' },
  { height: 'h-10', delay: '240ms' },
  { height: 'h-12', delay: '360ms' },
  { height: 'h-8', delay: '480ms' },
  { height: 'h-11', delay: '600ms' },
  { height: 'h-9', delay: '720ms' },
  { height: 'h-6', delay: '840ms' },
  { height: 'h-4', delay: '960ms' },
];

function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative min-h-screen w-full overflow-hidden bg-zinc-950 text-white flex flex-col items-center justify-center px-6 select-none"
    >
      <span className="sr-only">Loading portfolio...</span>

      {/* Ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.09)_0%,rgba(255,255,255,0.02)_35%,transparent_70%)]"
      />

      {/* Subtle framing rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] rounded-full border border-white/[0.03]"
      />

      {/* Center studio card */}
      <div className="relative z-10 opacity-55 flex flex-col items-center text-center gap-7">
        <img
          src={anmol}
          alt="Manjot Singh Studios"
          className="w-36 xs:w-44 sm:w-52 md:w-56 object-contain opacity-95"
        />

        {/* Audio equalizer waveform */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-1.5 sm:gap-2 h-14"
        >
          {EQUALIZER_BARS.map((bar, index) => (
            <span
              key={index}
              style={{ animationDelay: bar.delay }}
              className={`w-1 sm:w-1.5 ${bar.height} rounded-full bg-gradient-to-t from-white/30 via-white/80 to-white animate-studio-wave`}
            />
          ))}
        </div>

        {/* Status label & progress bar */}
        <div className="flex flex-col items-center gap-3">
          <p className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-white/65">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Loading Studio</span>
          </p>

          <div className="w-44 sm:w-56 h-[2px] rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-transparent via-white to-transparent animate-studio-shimmer" />
          </div>
        </div>
      </div>

      {/* Bottom handle */}
      <p className="absolute bottom-6 text-[11px] font-medium tracking-[0.18em] text-white/35">
        @manjotsinghstudios
      </p>
    </div>
  );
}

export default Loading;
