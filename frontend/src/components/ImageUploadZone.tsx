"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, Sparkles, Trash2, UploadCloud } from "lucide-react";
import { ALLOWED_IMAGE_EXTENSIONS } from "@/constants/api";
import { formatFileSize } from "@/utils/file";

interface ImageUploadZoneProps {
  selectedFile: File | null;
  previewUrl: string | null;
  isAnalyzing: boolean;
  onSelectFile: (file: File | null) => void;
  onClear: () => void;
  onAnalyze: () => void;
}

export function ImageUploadZone({
  selectedFile,
  previewUrl,
  isAnalyzing,
  onSelectFile,
  onClear,
  onAnalyze,
}: ImageUploadZoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0] || null;
    onSelectFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    onSelectFile(file);
    e.target.value = "";
  };

  return (
    <section className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-5 shadow-lg backdrop-blur-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">
            Upload Image
          </h2>
          <p className="text-xs text-slate-400">
            Supports JPEG and PNG images (<code className="text-emerald-400">POST /analyze/</code>)
          </p>
        </div>
        {previewUrl && (
          <button
            type="button"
            onClick={onClear}
            disabled={isAnalyzing}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-slate-800 hover:text-rose-400 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_IMAGE_EXTENSIONS}
        onChange={handleFileChange}
        className="hidden"
      />

      {!previewUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              inputRef.current?.click();
            }
          }}
          className={`flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-all ${isDragging
              ? "border-emerald-500 bg-emerald-500/10"
              : "border-slate-700 bg-slate-950/50 hover:border-emerald-500/60 hover:bg-slate-950/80"
            }`}
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-emerald-400 shadow-sm ring-1 ring-slate-700">
            <UploadCloud className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-slate-200">
            Drop your image here, or{" "}
            <span className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-2">
              browse files
            </span>
          </p>
          <p className="mt-1.5 text-xs text-slate-400">
            JPEG (.jpg, .jpeg) or PNG (.png)
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-950/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt={selectedFile?.name || "Selected preview"}
              className="max-h-[320px] w-full object-contain"
            />
          </div>

          {selectedFile && (
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 ring-1 ring-slate-200/70">
              <div className="flex min-w-0 items-center gap-2">
                <ImagePlus className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="truncate font-medium text-slate-800">
                  {selectedFile.name}
                </span>
              </div>
              <span className="ml-3 shrink-0 text-slate-500">
                {formatFileSize(selectedFile.size)}
              </span>
            </div>
          )}

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={isAnalyzing}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Replace Image
            </button>
            <button
              type="button"
              onClick={onAnalyze}
              disabled={isAnalyzing || !selectedFile}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Analyze Image
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
