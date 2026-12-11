import React from 'react';
import anmol from '../webP Static/Intero/anmol.webp';
import { usePortfolio } from '../context/PortfolioContext';

export const PORTFOLIO_DATA_SOURCES = [
  { key: 'siteSettings', label: 'data.siteSettings', section: 'Intero (Hero & Settings)' },
  { key: 'manjot', label: 'data.manjot', section: 'Manjot (About Section)' },
  { key: 'parts', label: 'data.parts', section: 'Parts (Services Overview)' },
  { key: 'Films', label: 'data.Films', section: 'Film (Films & Short Films)' },
  { key: 'music', label: 'data.music', section: 'Music (Music Production)' },
  { key: 'mixing', label: 'data.mixing', section: 'Mixing (Mixing & Mastering)' },
  { key: 'background', label: 'data.background', section: 'Background (Background Score)' },
  { key: 'audio', label: 'data.audio', section: 'Audio (Audio Production)' },
  { key: 'projects', label: 'data.projects', section: 'Project (Selected Works)' },
  { key: 'coaching', label: 'data.coaching', section: 'Coaching (Mentorship)' },
  { key: 'last', label: 'data.last', section: 'Last (Contact Section)' },
];



export function getPortfolioDataErrors(data, error) {
  return PORTFOLIO_DATA_SOURCES.reduce((acc, item) => {
    if (!data?.[item.key]) {
      acc.push({
        ...item,
        reason: error
          ? 'Unavailable due to main fetch error.'
          : 'Returned null or unpublished in Sanity Studio.',
      });
    }
    return acc;
  }, []);
}

function formatErrorMessage(error) {
  if (!error) {
    return 'One or more required portfolio data sections are missing or unpublished in Sanity Studio.';
  }
  if (typeof error === 'string') return error;
  if (typeof error === 'object' && error !== null && error.message) {
    return String(error.message);
  }
  return 'Unable to fetch portfolio data from Sanity.';
}

function ErrorView() {
  const { data, error } = usePortfolio();
  const erroredItems = getPortfolioDataErrors(data, error);
  const mainMessage = formatErrorMessage(error);

  return (
    <div
      role="alert"
      className="relative min-h-screen w-full overflow-hidden bg-zinc-950 text-white px-4 py-8 sm:px-6 sm:py-12 flex flex-col items-center justify-center"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.12)_0%,rgba(255,255,255,0.02)_40%,transparent_75%)]"
      />

      <div className="relative z-10 w-full max-w-3xl space-y-5">
        {/* Top brand bar */}
        <div className="flex items-center justify-between px-1">
          <img
            src={anmol}
            alt="Manjot Singh Studios"
            className="w-28 sm:w-36 object-contain opacity-90"
          />
          <span className="text-[11px] font-medium tracking-wider text-white/45">
            @manjotsinghstudios
          </span>
        </div>

        {/* Main Error Card (Top) */}
        <div className="rounded-3xl border border-red-500/30 bg-zinc-900/80 backdrop-blur-2xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.8)]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 w-10 h-10 shrink-0 rounded-2xl border border-red-500/35 bg-red-500/15 text-red-400 flex items-center justify-center">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                  />
                </svg>
              </div>

              <div>
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-red-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  Main Error
                </span>
                <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-white">
                  {error ? 'Failed to Load Studio Data' : 'Incomplete Studio Data'}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="self-start sm:self-auto px-4 py-2 rounded-full bg-white text-black hover:bg-white/90 text-xs font-bold uppercase tracking-[0.14em] transition active:scale-95 shrink-0"
            >
              Retry
            </button>
          </div>

          <div className="mt-5 rounded-2xl border border-red-500/20 bg-black/50 px-4 py-3.5">
            <p className="font-mono text-xs sm:text-sm text-red-200/95 break-words leading-relaxed">
              {mainMessage}
            </p>
          </div>
        </div>

        {/* List of Data Containing Errors */}
        <div className="rounded-3xl border border-white/15 bg-zinc-900/70 backdrop-blur-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-white">
                Data Containing Errors
              </h2>
              <p className="text-xs text-white/50 mt-0.5">
                Affected Sanity dataset keys across portfolio sections
              </p>
            </div>

            <span className="px-3 py-1 rounded-full border border-red-500/30 bg-red-500/10 text-[11px] font-semibold text-red-300">
              {erroredItems.length} / {PORTFOLIO_DATA_SOURCES.length} Failed
            </span>
          </div>

          <ul className="popup-scrollbar max-h-[42vh] overflow-y-auto divide-y divide-white/10">
            {erroredItems.map((item) => (
              <li
                key={item.key}
                className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 px-6 py-3.5 hover:bg-white/[0.03] transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
                    <code className="font-mono text-xs sm:text-sm font-semibold text-white">
                      {item.label}
                    </code>
                    <span className="text-[11px] px-2 py-0.5 rounded-full border border-white/10 bg-white/[0.04] text-white/65">
                      {item.section}
                    </span>
                  </div>
                  <p className="mt-1 pl-4 text-xs text-white/55">
                    {item.reason}
                  </p>
                </div>

                <span className="self-start xs:self-center ml-4 xs:ml-0 text-[10px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full border border-red-500/25 bg-red-500/10 text-red-300 shrink-0">
                  Error
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ErrorView;
