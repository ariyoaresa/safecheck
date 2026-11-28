"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PhotoPicker from "@/components/PhotoPicker";
import VerdictCard from "@/components/VerdictCard";
import IngredientRow from "@/components/IngredientRow";
import OfficialLinks from "@/components/OfficialLinks";
import { addIngredientHistory, getAllergies, shrinkImage } from "@/lib/storage";
import type { IngredientResult } from "@/lib/types";

export default function IngredientsPage() {
  const [allergies, setAllergies] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<IngredientResult | null>(null);

  useEffect(() => {
    setAllergies(getAllergies());
  }, []);

  const handleCheck = async (file: File) => {
    setLoading(true);
    setError(null);
    try {
      const resized = await shrinkImage(file);
      const form = new FormData();
      form.append("image", resized, "label.jpg");
      form.append("allergies", JSON.stringify(allergies));

      const res = await fetch("/api/ingredients", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || "Could not read the label.");
      }
      setResult(data as IngredientResult);
      addIngredientHistory(data as IngredientResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">Ingredient & Allergy Check</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Snap the ingredient list on the back of the pack to check against your allergies.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-3 flex items-center justify-between">
        <div className="text-xs">
          <span className="font-semibold text-gray-700">Checking against allergies: </span>
          {allergies.length ? (
            <span className="text-[#0E4F4A] font-bold">{allergies.join(", ")}</span>
          ) : (
            <span className="text-gray-400">None set</span>
          )}
        </div>
        <Link href="/profile" className="text-xs font-semibold text-[#0E4F4A] hover:underline">
          Change
        </Link>
      </div>

      <PhotoPicker
        label="Take photo of the ingredient list"
        helperText="Hold steady so small ingredient text is readable."
        buttonText="Check Ingredients"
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

          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 px-1">
              Detected Ingredients ({result.ingredients.length})
            </h4>
            {result.ingredients.map((item, idx) => (
              <IngredientRow key={`${item.name}-${idx}`} item={item} />
            ))}
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
            <strong>Safety note:</strong> AI can misread curved or tiny labels. If you have a severe allergy, always read the physical pack yourself.
          </div>

          <OfficialLinks />
        </div>
      )}
    </div>
  );
}
