"use client";

import { useState } from "react";
import { MessageSquarePlus, X } from "lucide-react";

interface AddQuestionModalProps {
  isOpen: boolean;
  sessionTitle: string;
  onCancel: () => void;
  onSubmit: (question: string) => void;
}

export function AddQuestionModal({
  isOpen,
  sessionTitle,
  onCancel,
  onSubmit,
}: AddQuestionModalProps) {
  const [question, setQuestion] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    onSubmit(question);
    setQuestion("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-question-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
              <MessageSquarePlus className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="add-question-title"
                className="text-base font-semibold text-slate-900"
              >
                Add Follow-up Question
              </h3>
              <p className="text-xs text-slate-500">
                Session: <span className="font-medium">{sessionTitle}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="session-question-input"
              className="mb-1.5 block text-xs font-medium text-slate-700"
            >
              Your Question
            </label>
            <textarea
              id="session-question-input"
              rows={4}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g., What specific habitat temperature or feeding schedule is safest?"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-sm text-slate-900 placeholder-slate-400 transition focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              autoFocus
            />
          </div>

          <p className="rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-800 ring-1 ring-emerald-200/80">
            Your question will be sent with the image to Gemini 2.5 Flash for a
            real-time answer.
          </p>

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!question.trim()}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Submit Question
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
