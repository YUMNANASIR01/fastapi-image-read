
// frontend\src\app\api\analyze\route.ts

import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL;

export async function POST(request: NextRequest) {
  try {
    if (!API_BASE_URL) {
      return NextResponse.json(
        { detail: "Backend API URL is not configured." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || !(file instanceof File)) {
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

    const baseUrl = API_BASE_URL.replace(/\/+$/, "");

    const response = await fetch(`${baseUrl}/analyze/`, {
      method: "POST",
      body: backendFormData,
      cache: "no-store",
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

    console.error("Backend connection error:", message);

    return NextResponse.json(
      { detail: `Backend connection error: ${message}` },
      { status: 502 }
    );
  }
}
