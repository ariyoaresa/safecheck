import { NextResponse } from "next/server";
import { askAI, INGREDIENT_PROMPT, INGREDIENT_MOCK, parseJson } from "@/lib/ai";
import { ingredientVerdict } from "@/lib/verdict";
import type { IngredientItem } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const file = form.get("image") as File | null;
    const allergies: string[] = JSON.parse((form.get("allergies") as string) || "[]");
    if (!file) {
      return NextResponse.json({ error: "No image sent" }, { status: 400 });
    }

    const imageBase64 = Buffer.from(await file.arrayBuffer()).toString("base64");
    const raw = await askAI({
      prompt: INGREDIENT_PROMPT(allergies),
      imageBase64,
      mimeType: file.type || "image/jpeg",
      mock: INGREDIENT_MOCK,
    });
    const { ingredients } = parseJson<{ ingredients: IngredientItem[] }>(raw);
    return NextResponse.json(ingredientVerdict(ingredients, allergies));
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not read the label. Try again." },
      { status: 500 }
    );
  }
}
