"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Calendar,
  Clock,
  Eye,
  FolderOpen,
  Loader2,
  MessageSquare,
  MessageSquarePlus,
  Plus,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import type { AnalysisHistoryItem } from "@/types/analyze";

type FilterOption = "all" | "recent" | "completed";
type SortOption = "newest" | "oldest";

interface AnalysisHistoryProps {
  history: AnalysisHistoryItem[];
  reanalyzingId: string | null;
  onViewAnalysis: (id: string) => void;
  onReanalyze: (id: string) => void;
  onAddQuestion: (id: string) => void;
  onRequestDelete: (session: AnalysisHistoryItem) => void;
  onStartNewAnalysis: () => void;
}

export function AnalysisHistory({
  history,
  reanalyzingId,
  onViewAnalysis,
  onReanalyze,
  onAddQuestion,
  onRequestDelete,
  onStartNewAnalysis,
}: AnalysisHistoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<FilterOption>("all");
  const [sortOrder, setSortOrder] = useState<SortOption>("newest");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    setNowMs(Date.now());
  }, [history]);

  const filteredSessions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const oneHourAgo = nowMs !== null ? nowMs - 60 * 60 * 1000 : 0;

    return history
      .filter((item) => {
        if (filter === "recent" && nowMs !== null && item.createdAtMs < oneHourAgo) {
          return false;
        }
        if (filter === "completed" && item.status !== "completed") {
          return false;
        }
        if (!query) return true;

        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesQuestion = item.questions.some((q) =>
          q.question.toLowerCase().includes(query)
        );
        return matchesTitle || matchesQuestion;
      })
      .sort((a, b) =>
        sortOrder === "newest"
          ? b.createdAtMs - a.createdAtMs
          : a.createdAtMs - b.createdAtMs
      );
  }, [history, searchQuery, filter, sortOrder, nowMs]);

  return (
    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg backdrop-blur-sm sm:p-6">
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">
              Recent Session Analyses
            </h2>
            <p className="text-xs text-slate-400">
              {history.length} {history.length === 1 ? "session" : "sessions"} in
              current workspace
            </p>
          </div>
        </div>

        {history.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or question..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950/80 py-1.5 pr-3 pl-8 text-xs text-slate-100 placeholder-slate-500 transition focus:border-emerald-500 focus:bg-slate-950 focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-xl border border-slate-800 bg-slate-950/80 p-0.5 text-xs">
              {(["all", "recent", "completed"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`rounded-lg px-2.5 py-1 font-medium capitalize transition ${
                    filter === option
                      ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-700 hover:bg-slate-800"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-emerald-400" />
              {sortOrder === "newest" ? "Newest" : "Oldest"}
            </button>
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-slate-400 ring-1 ring-slate-800">
            <FolderOpen className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-slate-200">
            No recent session analyses found.
          </p>
          <p className="mt-1 max-w-sm text-xs text-slate-400">
            Upload a JPEG or PNG image above to create your first analysis
            session.
          </p>
          <button
            type="button"
            onClick={onStartNewAnalysis}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow-sm transition hover:bg-emerald-500"
          >
            <Plus className="h-4 w-4" />
            Start New Analysis
          </button>
        </div>
      ) : filteredSessions.length === 0 ? (
        <div className="py-10 text-center text-xs text-slate-400">
          No sessions match your current search or filter.
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSessions.map((item) => {
            const isReanalyzing = reanalyzingId === item.id;
            return (
              <article
                key={item.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 p-4 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-950/30"
              >
                <button
                  type="button"
                  onClick={() => onRequestDelete(item)}
                  title="Delete session"
                  aria-label={`Delete ${item.title}`}
                  className="absolute top-3 right-3 rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-400"
                >
                  <X className="h-4 w-4" />
                </button>

                <div>
                  <div className="flex items-start gap-3 pr-7">
                    {item.previewUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.previewUrl}
                        alt={item.title}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-slate-700"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                        <Calendar className="h-3 w-3 text-emerald-400/80" />
                        {item.analyzedAt}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-300">
                    {item.result}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ring-1 ${
                        item.status === "completed"
                          ? "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30"
                          : item.status === "analyzing"
                          ? "bg-amber-500/15 text-amber-300 ring-amber-500/30"
                          : "bg-rose-500/15 text-rose-300 ring-rose-500/30"
                      }`}
                    >
                      {item.status === "completed"
                        ? "Completed"
                        : item.status === "analyzing"
                        ? "Analyzing..."
                        : "Error"}
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-300 ring-1 ring-sky-500/30">
                      <MessageSquare className="h-3 w-3" />
                      {item.questions.length}{" "}
                      {item.questions.length === 1 ? "question" : "questions"}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3">
                  <button
                    type="button"
                    onClick={() => onViewAnalysis(item.id)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition hover:bg-emerald-500"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Analysis
                  </button>

                  <button
                    type="button"
                    onClick={() => onReanalyze(item.id)}
                    disabled={isReanalyzing || !item.file}
                    title="Analyze Again"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isReanalyzing ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-400" />
                    ) : (
                      <RefreshCw className="h-3.5 w-3.5 text-slate-300" />
                    )}
                    <span className="hidden sm:inline">Analyze Again</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onAddQuestion(item.id)}
                    title="Add Question"
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-700 bg-slate-800/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
                  >
                    <MessageSquarePlus className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="hidden sm:inline">Add Question</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
