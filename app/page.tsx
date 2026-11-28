"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAllergies, getHistory } from "@/lib/storage";
import type { Flag, HistoryEntry } from "@/lib/types";

const BADGE_COLORS: Record<Flag, string> = {
  ok: "bg-[#DDF3E5] text-[#1B8A4B]",
  warn: "bg-[#FBEBC8] text-[#B7791F]",
  bad: "bg-[#F9DAD7] text-[#C2372F]",
};

export default function HomePage() {
  const [allergies, setAllergies] = useState<string[]>([]);
  const [recent, setRecent] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setAllergies(getAllergies());
    setRecent(getHistory().slice(0, 3));
  }, []);

  return (
    <div className="space-y-4">
      <div className="bg-[#0E4F4A] text-white rounded-2xl p-4 shadow-sm">
        <h2 className="text-base font-bold">Verify any product in seconds</h2>
        <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
          Snap a photo of a medicine, food, or cosmetic pack to check its NAFDAC registration, expiry date, or ingredient risks.
        </p>
      </div>

      {/* Main Action Cards */}
      <div className="grid grid-cols-1 gap-3">
        <Link
          href="/scan"
          className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:border-[#0E4F4A] transition flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#DDF3E5] text-[#1B8A4B] flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-gray-900">Scan Product Pack</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Reads NAFDAC number & expiry date from a photo
            </p>
          </div>
          <span className="text-[#0E4F4A] font-bold text-sm">&rarr;</span>
        </Link>

        <Link
          href="/ingredients"
          className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm hover:border-[#0E4F4A] transition flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#FBEBC8] text-[#B7791F] flex items-center justify-center shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-base font-bold text-gray-900">Check Ingredients</h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Flags allergens & additives against your profile
            </p>
          </div>
          <span className="text-[#0E4F4A] font-bold text-sm">&rarr;</span>
        </Link>
      </div>

      {/* Allergy summary bar */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Saved Allergies ({allergies.length})
          </span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {allergies.length > 0 ? (
              allergies.map((a) => (
                <span
                  key={a}
                  className="text-xs bg-[#E6F2F1] text-[#0E4F4A] font-medium px-2.5 py-0.5 rounded-full"
                >
                  {a}
                </span>
              ))
            ) : (
              <span className="text-xs text-gray-500">No allergies saved yet</span>
            )}
          </div>
        </div>
        <Link
          href="/profile"
          className="text-xs font-semibold text-[#0E4F4A] hover:underline shrink-0 ml-3"
        >
          Edit
        </Link>
      </div>

      {/* Last 3 checks */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            Recent Checks
          </h3>
          <Link href="/history" className="text-xs font-semibold text-[#0E4F4A] hover:underline">
            View all
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="text-xs text-gray-500 py-2">
            No checks yet. Scan a product or ingredient label to get started.
          </p>
        ) : (
          <div className="space-y-2">
            {recent.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-100"
              >
                <div className="min-w-0 pr-2">
                  <div className="text-sm font-semibold text-gray-900 truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-gray-500 truncate">{item.subtitle}</div>
                </div>
                <span
                  className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full shrink-0 ${
                    BADGE_COLORS[item.verdict]
                  }`}
                >
                  {item.verdict}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Honesty / Disclaimer note */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900 leading-relaxed">
        <strong>First-line screening tool:</strong> A registration number on a box cannot prove a pack wasn&apos;t copied. Always follow the official NAFDAC or SON links after scanning.
      </div>
    </div>
  );
}
