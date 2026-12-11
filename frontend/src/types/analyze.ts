export interface AnalyzeSuccessResponse {
  message: string;
  result: string;
}

export interface ApiErrorResponse {
  detail: string;
}

export interface BackendRootResponse {
  endpoint: Record<string, string>;
}

export type SessionStatus = "completed" | "analyzing" | "error";

export interface SessionQuestion {
  id: string;
  question: string;
  answer: string;
  createdAt: string;
}

export interface AnalysisHistoryItem {
  id: string;
  title: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  previewUrl: string;
  message: string;
  result: string;
  status: SessionStatus;
  analyzedAt: string;
  createdAtMs: number;
  questions: SessionQuestion[];
  file?: File;
}
