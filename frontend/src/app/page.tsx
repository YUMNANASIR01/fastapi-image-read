"use client";

import { useRef, useState } from "react";
import { AddQuestionModal } from "@/components/AddQuestionModal";
import { AnalysisHistory } from "@/components/AnalysisHistory";
import { AnalysisResultCard } from "@/components/AnalysisResultCard";
import { ConfirmDeleteModal } from "@/components/ConfirmDeleteModal";
import { Header } from "@/components/Header";
import { ImageUploadZone } from "@/components/ImageUploadZone";
import { SessionDetailView } from "@/components/SessionDetailView";
import { useImageAnalysis } from "@/hooks/useImageAnalysis";
import type { AnalysisHistoryItem } from "@/types/analyze";

export default function HomePage() {
  const {
    selectedFile,
    previewUrl,
    isAnalyzing,
    reanalyzingId,
    error,
    successMessage,
    result,
    history,
    activeSession,
    setActiveSessionId,
    backendConnected,
    refreshHealth,
    selectFile,
    clearSelection,
    runAnalysis,
    reanalyzeSession,
    deleteSession,
    addQuestionToSession,
  } = useImageAnalysis();

  const uploadSectionRef = useRef<HTMLDivElement | null>(null);
  const [sessionToDelete, setSessionToDelete] =
    useState<AnalysisHistoryItem | null>(null);
  const [questionTargetId, setQuestionTargetId] = useState<string | null>(null);

  const questionTargetSession =
    history.find((item) => item.id === questionTargetId) || null;

  const handleStartNewAnalysis = () => {
    setActiveSessionId(null);
    uploadSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-950/40 via-slate-950 to-slate-950" />
      <Header
        backendConnected={backendConnected}
        onRefreshHealth={refreshHealth}
      />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Intelligent Image Analysis
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Upload a JPEG or PNG image to identify what is shown and receive
            practical care and safety guidance powered by your FastAPI &amp;
            Gemini backend.
          </p>
        </div>

        <div ref={uploadSectionRef} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImageUploadZone
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            isAnalyzing={isAnalyzing}
            onSelectFile={selectFile}
            onClear={clearSelection}
            onAnalyze={runAnalysis}
          />

          <AnalysisResultCard
            isAnalyzing={isAnalyzing}
            error={error}
            successMessage={successMessage}
            result={result}
          />
        </div>

        {activeSession ? (
          <SessionDetailView
            session={activeSession}
            isReanalyzing={reanalyzingId === activeSession.id}
            onBack={() => setActiveSessionId(null)}
            onReanalyze={reanalyzeSession}
            onAddQuestion={(id) => setQuestionTargetId(id)}
            onRequestDelete={(session) => setSessionToDelete(session)}
          />
        ) : (
          <AnalysisHistory
            history={history}
            reanalyzingId={reanalyzingId}
            onViewAnalysis={(id) => setActiveSessionId(id)}
            onReanalyze={reanalyzeSession}
            onAddQuestion={(id) => setQuestionTargetId(id)}
            onRequestDelete={(session) => setSessionToDelete(session)}
            onStartNewAnalysis={handleStartNewAnalysis}
          />
        )}
      </main>

      <ConfirmDeleteModal
        isOpen={Boolean(sessionToDelete)}
        sessionTitle={sessionToDelete?.title || ""}
        onCancel={() => setSessionToDelete(null)}
        onConfirm={() => {
          if (sessionToDelete) {
            deleteSession(sessionToDelete.id);
            setSessionToDelete(null);
          }
        }}
      />

      <AddQuestionModal
        isOpen={Boolean(questionTargetSession)}
        sessionTitle={questionTargetSession?.title || ""}
        onCancel={() => setQuestionTargetId(null)}
        onSubmit={(question) => {
          if (questionTargetSession) {
            addQuestionToSession(questionTargetSession.id, question);
            setQuestionTargetId(null);
          }
        }}
      />
    </div>
  );
}
