import { API_ROUTES } from "@/constants/api";
import type {
  AnalyzeSuccessResponse,
  ApiErrorResponse,
  BackendRootResponse,
} from "@/types/analyze";

export async function analyzeImageFile(
  file: File,
  question?: string
): Promise<AnalyzeSuccessResponse> {
  const formData = new FormData();
  formData.append("file", file);
  if (question && question.trim()) {
    formData.append("question", question.trim());
  }

  const response = await fetch(API_ROUTES.ANALYZE, {
    method: "POST",
    body: formData,
  });

  const data = (await response.json()) as
    | AnalyzeSuccessResponse
    | ApiErrorResponse;

  if (!response.ok) {
    const errorMessage =
      "detail" in data && data.detail
        ? data.detail
        : `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data as AnalyzeSuccessResponse;
}

export async function checkBackendHealth(): Promise<{
  connected: boolean;
  data?: BackendRootResponse;
}> {
  const response = await fetch(API_ROUTES.HEALTH, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    return { connected: false };
  }

  return response.json();
}
