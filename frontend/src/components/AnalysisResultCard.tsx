"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  FileSearch,
  Sparkles,
} from "lucide-react";

interface AnalysisResultCardProps {
  isAnalyzing: boolean;
  error: string | null;
  successMessage: string | null;
  result: string | null;
}

export function AnalysisResultCard({
  isAnalyzing,
  error,
  successMessage,
  result,
}: AnalysisResultCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg backdrop-blur-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">
            Analysis &amp; Care Guidance
          </h2>
          <p className="text-xs text-slate-400">
            AI-generated description and safety recommendations
          </p>
        </div>

        {result && !isAnalyzing && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-500" />
                Copy
              </>
            )}
          </button>
        )}
      </div>

      {error && (
        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <div>
            <p className="font-medium">Analysis failed</p>
            <p className="mt-0.5 text-xs text-rose-700">{error}</p>
          </div>
        </div>
      )}

      {successMessage && !error && !isAnalyzing && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {isAnalyzing ? (
        <div className="flex min-h-[260px] flex-col justify-center space-y-3 rounded-xl bg-slate-950/60 p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-emerald-400">
            <Sparkles className="h-4 w-4 animate-pulse" />
            <span>Reading image with Gemini 2.5 Flash...</span>
          </div>
          <div className="space-y-2.5 pt-2">
            <div className="h-3.5 w-3/4 animate-pulse rounded bg-slate-800" />
            <div className="h-3.5 w-full animate-pulse rounded bg-slate-800" />
            <div className="h-3.5 w-5/6 animate-pulse rounded bg-slate-800" />
            <div className="h-3.5 w-2/3 animate-pulse rounded bg-slate-800" />
          </div>
        </div>
      ) : result ? (
        <div className="min-h-[260px] rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-200">
          {result}
        </div>
      ) : (
        <div className="flex min-h-[260px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-800 bg-slate-950/40 p-6 text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-900 text-slate-400 shadow-sm ring-1 ring-slate-800">
            <FileSearch className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-slate-200">
            No analysis result yet
          </p>
          <p className="mt-1 max-w-xs text-xs text-slate-400">
            Upload a JPEG or PNG image and click{" "}
            <span className="font-medium text-slate-200">Analyze Image</span> to
            receive care and safety guidance.
          </p>
        </div>
      )}
    </section>
  );
}
