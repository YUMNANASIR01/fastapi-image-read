"use client";

import {
  ArrowLeft,
  Calendar,
  Loader2,
  MessageSquarePlus,
  RefreshCw,
  Trash2,
} from "lucide-react";
import type { AnalysisHistoryItem } from "@/types/analyze";
import { formatFileSize } from "@/utils/file";

interface SessionDetailViewProps {
  session: AnalysisHistoryItem;
  isReanalyzing: boolean;
  onBack: () => void;
  onReanalyze: (id: string) => void;
  onAddQuestion: (id: string) => void;
  onRequestDelete: (session: AnalysisHistoryItem) => void;
}

export function SessionDetailView({
  session,
  isReanalyzing,
  onBack,
  onReanalyze,
  onAddQuestion,
  onRequestDelete,
}: SessionDetailViewProps) {
  return (
    <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Recent Session Analyses
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onAddQuestion(session.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <MessageSquarePlus className="h-3.5 w-3.5 text-emerald-600" />
            Add Question
          </button>

          <button
            type="button"
            onClick={() => onReanalyze(session.id)}
            disabled={isReanalyzing || !session.file}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isReanalyzing ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <RefreshCw className="h-3.5 w-3.5" />
                Analyze Again
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onRequestDelete(session)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-3">
          {session.previewUrl && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={session.previewUrl}
                alt={session.title}
                className="max-h-64 w-full object-contain"
              />
            </div>
          )}
          <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600 ring-1 ring-slate-200/70">
            <p className="font-semibold text-slate-900">{session.title}</p>
            <p className="mt-1 flex items-center gap-1.5 text-slate-500">
              <Calendar className="h-3.5 w-3.5" />
              {session.analyzedAt}
            </p>
            <p className="mt-1 text-slate-500">
              {session.fileName} • {formatFileSize(session.fileSize)}
            </p>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Analysis Result
            </h3>
            <div className="mt-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-800">
              {session.result}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Session Questions ({session.questions.length})
              </h3>
            </div>

            {session.questions.length === 0 ? (
              <p className="mt-2 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 p-4 text-xs text-slate-500">
                No follow-up questions added yet. Click &ldquo;Add Question&rdquo;
                to record one.
              </p>
            ) : (
              <div className="mt-2 space-y-3">
                {session.questions.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-slate-900">
                        {q.question}
                      </p>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {q.createdAt}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {q.answer}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
