"use client";

import { useId } from "react";
import type { UploadItem } from "@/lib/form-schema";

type ImageUploadFieldProps = {
  label: string;
  helperText?: string;
  required?: boolean;
  multiple?: boolean;
  files: UploadItem[];
  onFilesSelected: (files: File[]) => void;
  onRemove: (index: number) => void;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ImageUploadField({
  label,
  helperText,
  required,
  multiple,
  files,
  onFilesSelected,
  onRemove,
}: ImageUploadFieldProps) {
  const inputId = useId();

  return (
    <div className="rounded-3xl border border-white/10 bg-black/20 p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <label htmlFor={inputId} className="text-sm font-medium text-zinc-100">
            {label} {required ? <span className="text-red-300">*</span> : null}
          </label>
          {helperText ? (
            <p className="mt-1 text-xs text-zinc-500">{helperText}</p>
          ) : null}
        </div>

        <label
          htmlFor={inputId}
          className="cursor-pointer rounded-xl border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-xs font-medium text-blue-200"
        >
          {multiple ? "Choose files" : "Choose file"}
        </label>
      </div>

      <input
        id={inputId}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          const list = Array.from(e.target.files || []);
          onFilesSelected(list);
          e.currentTarget.value = "";
        }}
      />

      <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-400">
        Files selected here are shown in the UI now. Real Google Drive upload will be connected in Phase 3.
      </div>

      {files.length > 0 ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {files.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
            >
              <div className="aspect-[4/3] bg-black/40">
                <img
                  src={file.previewUrl}
                  alt={file.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-3">
                <p className="line-clamp-1 text-sm font-medium text-white">
                  {file.name}
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  {formatFileSize(file.size)}
                </p>

                <button
                  type="button"
                  onClick={() => onRemove(index)}
                  className="mt-3 rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs font-medium text-red-200"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}