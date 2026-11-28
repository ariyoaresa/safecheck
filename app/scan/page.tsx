"use client";

import { useState } from "react";
import PhotoPicker from "@/components/PhotoPicker";
import VerdictCard from "@/components/VerdictCard";
import OfficialLinks from "@/components/OfficialLinks";
import { addScanHistory, shrinkImage } from "@/lib/storage";
import type { ScanResult } from "@/lib/types";

export default function ScanPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [demoPreset, setDemoPreset] = useState<string>("registered");

  const handleCheck = async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const resized = await shrinkImage(file);
      const form = new FormData();
      form.append("image", resized, "photo.jpg");
      form.append("preset", demoPreset);

      const res = await fetch("/api/scan", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Could not scan photo.");
      }
      setResult(data as ScanResult);
      addScanHistory(data as ScanResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Product Check</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Snap the front or side of the pack showing the NAFDAC number and expiry date.
        </p>
      </div>

      {/* Demo mode preset switcher (useful when AI_MOCK=true) */}
      <div className="bg-white rounded-xl border border-gray-200 p-3">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
          Demo Scenario (when AI_MOCK=true)
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { id: "registered", label: "Registered (Green)" },
            { id: "expired", label: "Expired (Red)" },
            { id: "unregistered", label: "Unknown No. (Red)" },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setDemoPreset(p.id)}
              className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition ${
                demoPreset === p.id
                  ? "bg-[#0E4F4A] text-white border-[#0E4F4A]"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <PhotoPicker
        label="Take photo of NAFDAC number & expiry date"
        helperText="Keep the label flat and avoid glare."
        buttonText="Check Product"
        loading={loading}
        onCheck={handleCheck}
      />

      {error && (
        <div className="p-3 rounded-xl bg-[#F9DAD7] text-[#C2372F] text-sm font-medium">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <VerdictCard
            verdict={result.verdict}
            title={result.title}
            message={result.message}
          />

          <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Extracted Details
            </h4>
            <div className="divide-y divide-gray-100 text-sm">
              <div className="py-2 flex justify-between">
                <span className="text-gray-500">Product</span>
                <span className="font-semibold text-gray-900">{result.product}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-gray-500">NAFDAC No.</span>
                <span className="font-mono font-semibold text-gray-900">{result.nafdacNo}</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-gray-500">Expiry Date</span>
                <span className="font-semibold text-gray-900">{result.expiry}</span>
              </div>
            </div>
          </div>

          <OfficialLinks />
        </div>
      )}
    </div>
  );
}
