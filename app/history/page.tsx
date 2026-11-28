"use client";

import { useEffect, useState } from "react";
import { clearHistory, getHistory } from "@/lib/storage";
import type { Flag, HistoryEntry } from "@/lib/types";

const BADGE_STYLE: Record<Flag, string> = {
  ok: "bg-[#DDF3E5] text-[#1B8A4B]",
  warn: "bg-[#FBEBC8] text-[#B7791F]",
  bad: "bg-[#F9DAD7] text-[#C2372F]",
};

export default function HistoryPage() {
  const [items, setItems] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setItems(getHistory());
  }, []);

  const handleClear = () => {
    clearHistory();
    setItems([]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">Check History</h2>
          <p className="text-xs text-gray-500">Saved on this phone</p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-semibold text-[#C2372F] hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center">
          <p className="text-sm font-medium text-gray-700">No checks recorded yet</p>
          <p className="text-xs text-gray-500 mt-1">
            Products and ingredient labels you check will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((entry) => (
            <div
              key={entry.id}
              className="bg-white rounded-2xl border border-gray-200 p-3.5 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                    {entry.type === "scan" ? "Product" : "Ingredients"}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    {new Date(entry.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="text-sm font-bold text-gray-900 mt-1 truncate">
                  {entry.title}
                </div>
                <div className="text-xs text-gray-500 truncate">{entry.subtitle}</div>
              </div>
              <span
                className={`text-xs font-bold uppercase px-2.5 py-1 rounded-full shrink-0 ${
                  BADGE_STYLE[entry.verdict]
                }`}
              >
                {entry.verdict}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
