"use client";

import { useCallback, useEffect, useState } from "react";
import { analyzeImageFile, checkBackendHealth } from "@/services/analyzeService";
import type { AnalysisHistoryItem, SessionQuestion } from "@/types/analyze";
import { validateImageFile } from "@/utils/file";

export function useImageAnalysis() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [reanalyzingId, setReanalyzingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [backendConnected, setBackendConnected] = useState<boolean | null>(null);

  const refreshHealth = useCallback(async () => {
    try {
      const status = await checkBackendHealth();
      setBackendConnected(status.connected);
    } catch {
      setBackendConnected(false);
    }
  }, []);

  useEffect(() => {
    refreshHealth();
  }, [refreshHealth]);

  const selectFile = useCallback((file: File | null) => {
    setError(null);
    setSuccessMessage(null);

    if (!file) {
      setSelectedFile(null);
      setPreviewUrl(null);
      return;
    }

    const validationError = validateImageFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(objectUrl);
    setResult(null);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setError(null);
    setSuccessMessage(null);
  }, []);

  const runAnalysis = useCallback(async () => {
    if (!selectedFile) {
      setError("Please select a JPEG or PNG image first.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await analyzeImageFile(selectedFile);
      setResult(response.result);
      setSuccessMessage(response.message);
      setBackendConnected(true);

      const now = new Date();
      const newItem: AnalysisHistoryItem = {
        id: crypto.randomUUID(),
        title: selectedFile.name.replace(/\.[^/.]+$/, ""),
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        mimeType: selectedFile.type,
        previewUrl: previewUrl || "",
        message: response.message,
        result: response.result,
        status: "completed",
        analyzedAt: now.toLocaleString([], {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
        createdAtMs: now.getTime(),
        questions: [],
        file: selectedFile,
      };

      setHistory((prev) => [newItem, ...prev]);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to analyze image.";
      setError(message);
    } finally {
      setIsAnalyzing(false);
    }
  }, [selectedFile, previewUrl]);

  const reanalyzeSession = useCallback(
    async (id: string) => {
      const target = history.find((item) => item.id === id);
      if (!target) return;

      if (!target.file) {
        setError(
          "Original image file is no longer in memory. Please upload the image again."
        );
        return;
      }

      setReanalyzingId(id);
      setError(null);
      setSuccessMessage(null);
      setHistory((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: "analyzing" } : item
        )
      );

      try {
        const response = await analyzeImageFile(target.file);
        const now = new Date();
        const formattedTime = now.toLocaleString([], {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });

        setHistory((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                ...item,
                result: response.result,
                message: response.message,
                status: "completed",
                analyzedAt: formattedTime,
                createdAtMs: now.getTime(),
              }
              : item
          )
        );
        setResult(response.result);
        setSuccessMessage(`Re-analyzed "${target.title}" successfully.`);
        setBackendConnected(true);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to re-analyze image.";
        setError(message);
        setHistory((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, status: "error" } : item
          )
        );
      } finally {
        setReanalyzingId(null);
      }
    },
    [history]
  );

  const deleteSession = useCallback(
    (id: string) => {
      setHistory((prev) => prev.filter((item) => item.id !== id));
      if (activeSessionId === id) {
        setActiveSessionId(null);
      }
    },
    [activeSessionId]
  );

  const addQuestionToSession = useCallback(
    async (id: string, questionText: string) => {
      const trimmed = questionText.trim();
      if (!trimmed) return;

      const target = history.find((item) => item.id === id);
      if (!target) return;

      if (!target.file) {
        setError(
          "Original image file is no longer in memory. Please upload the image again."
        );
        return;
      }

      setReanalyzingId(id);
      setError(null);
      setSuccessMessage(null);

      try {
        const response = await analyzeImageFile(target.file, trimmed);
        const newQuestion: SessionQuestion = {
          id: crypto.randomUUID(),
          question: trimmed,
          answer: response.result,
          createdAt: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };

        setHistory((prev) =>
          prev.map((item) =>
            item.id === id
              ? { ...item, questions: [...item.questions, newQuestion] }
              : item
          )
        );
        setActiveSessionId(id);
        setSuccessMessage("Question analyzed and answered.");
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to answer question.";
        setError(message);
      } finally {
        setReanalyzingId(null);
      }
    },
    [history]
  );

  const activeSession =
    history.find((item) => item.id === activeSessionId) || null;

  return {
    selectedFile,
    previewUrl,
    isAnalyzing,
    reanalyzingId,
    error,
    successMessage,
    result,
    history,
    activeSession,
    activeSessionId,
    setActiveSessionId,
    backendConnected,
    refreshHealth,
    selectFile,
    clearSelection,
    runAnalysis,
    reanalyzeSession,
    deleteSession,
    addQuestionToSession,
  };
}
