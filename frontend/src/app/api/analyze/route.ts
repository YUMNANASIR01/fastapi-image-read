import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json(
        { detail: "No image file provided." },
        { status: 400 }
      );
    }

    const backendFormData = new FormData();
    backendFormData.append("file", file);
    const question = formData.get("question");
    if (typeof question === "string" && question.trim()) {
      backendFormData.append("question", question.trim());
    }

    const response = await fetch(`${API_BASE_URL}/analyze/`, {
      method: "POST",
      body: backendFormData,
    });

    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const data = await response.json();
      return NextResponse.json(data, { status: response.status });
    }

    const text = await response.text();
    return NextResponse.json(
      { detail: text || "Unexpected response from backend." },
      { status: response.status }
    );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to connect to FastAPI backend.";
    return NextResponse.json(
      { detail: `Backend connection error: ${message}` },
      { status: 502 }
    );
  }
}
