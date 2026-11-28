"use client";

import { useRef, useState } from "react";

type PhotoPickerProps = {
  label?: string;
  helperText?: string;
  buttonText?: string;
  loading?: boolean;
  onCheck: (file: File) => void;
};

export default function PhotoPicker({
  label = "Take or upload a clear photo",
  helperText = "Make sure the text on the pack is sharp and well-lit.",
  buttonText = "Check now",
  loading = false,
  onCheck,
}: PhotoPickerProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {!previewUrl ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full border-2 border-dashed border-[#0E4F4A]/35 bg-[#E6F2F1]/40 hover:bg-[#E6F2F1]/70 rounded-xl p-6 flex flex-col items-center justify-center text-center transition"
        >
          <div className="w-12 h-12 rounded-full bg-[#0E4F4A] text-white flex items-center justify-center mb-3 shadow-sm">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <span className="font-semibold text-gray-900 text-sm">{label}</span>
          <span className="text-xs text-gray-500 mt-1">{helperText}</span>
        </button>
      ) : (
        <div className="space-y-3">
          <div className="relative rounded-xl overflow-hidden bg-gray-100 border border-gray-200 max-h-64 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Selected product pack"
              className="object-contain max-h-60 w-full"
            />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => inputRef.current?.click()}
              className="flex-1 py-2.5 px-3 rounded-xl border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50 disabled:opacity-50"
            >
              Change photo
            </button>
            <button
              type="button"
              disabled={loading || !file}
              onClick={() => file && onCheck(file)}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#0E4F4A] text-white text-sm font-semibold hover:bg-[#093834] disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Checking...
                </>
              ) : (
                buttonText
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
