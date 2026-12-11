"use client";

import { RefreshCw, ShieldCheck, Sparkles } from "lucide-react";

interface HeaderProps {
  backendConnected: boolean | null;
  onRefreshHealth: () => void;
}

export function Header({ backendConnected, onRefreshHealth }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                SafeCare Vision
              </h1>
              <span className="hidden items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400 ring-1 ring-emerald-500/25 sm:inline-flex">
                <Sparkles className="h-3 w-3" />
                Gemini 2.5 Flash
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Image analysis &amp; life-care safety guidance
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRefreshHealth}
          title="Check FastAPI backend connection"
          className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800"
        >
          <span
            className={`h-2 w-2 rounded-full ${backendConnected === true
                ? "bg-emerald-500"
                : backendConnected === false
                  ? "bg-rose-500"
                  : "animate-pulse bg-amber-400"
              }`}
          />
          <span>
            {backendConnected === true
              ? "API Connected"
              : backendConnected === false
                ? "API Offline"
                : "Checking API..."}
          </span>
          <RefreshCw className="h-3 w-3 text-slate-400" />
        </button>
      </div>
    </header>
  );
}
