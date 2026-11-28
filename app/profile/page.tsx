"use client";

import { useEffect, useState } from "react";
import { addAllergy, getAllergies, removeAllergy } from "@/lib/storage";

const COMMON_ALLERGENS = [
  "Peanut",
  "Milk",
  "Lactose",
  "Soy",
  "Egg",
  "Wheat",
  "Gluten",
  "Fish",
  "Shellfish",
  "Sesame",
  "Sulfites",
  "Aspartame",
];

export default function ProfilePage() {
  const [allergies, setAllergies] = useState<string[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    setAllergies(getAllergies());
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setAllergies(addAllergy(input));
    setInput("");
  };

  const handleTogglePreset = (name: string) => {
    const exists = allergies.some((a) => a.toLowerCase() === name.toLowerCase());
    if (exists) {
      setAllergies(removeAllergy(name));
    } else {
      setAllergies(addAllergy(name));
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Allergy Profile</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Saved on your phone and checked automatically every time you scan an ingredient label.
        </p>
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add allergy or ingredient (e.g. Peanut)"
          className="flex-1 rounded-xl border border-gray-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0E4F4A]"
        />
        <button
          type="submit"
          className="px-4 py-2.5 rounded-xl bg-[#0E4F4A] text-white text-sm font-semibold hover:bg-[#093834]"
        >
          Add
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Your Active Allergies ({allergies.length})
        </h3>
        {allergies.length === 0 ? (
          <p className="text-xs text-gray-500">
            No allergies added yet. Tap any common allergen below or type your own above.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {allergies.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 bg-[#F9DAD7] text-[#C2372F] text-xs font-semibold px-3 py-1.5 rounded-full"
              >
                {item}
                <button
                  type="button"
                  onClick={() => setAllergies(removeAllergy(item))}
                  className="hover:opacity-75 font-bold"
                  aria-label={`Remove ${item}`}
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
          Quick-Toggle Common Allergens
        </h3>
        <div className="flex flex-wrap gap-2">
          {COMMON_ALLERGENS.map((item) => {
            const active = allergies.some((a) => a.toLowerCase() === item.toLowerCase());
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleTogglePreset(item)}
                className={`text-xs px-3 py-1.5 rounded-full border font-medium transition ${
                  active
                    ? "bg-[#0E4F4A] text-white border-[#0E4F4A]"
                    : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                }`}
              >
                {active ? `✓ ${item}` : `+ ${item}`}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
