type AskArgs = { prompt: string; imageBase64?: string; mimeType?: string; mock?: string };

export async function askAI({ prompt, imageBase64, mimeType, mock }: AskArgs): Promise<string> {
  if (process.env.AI_MOCK === "true" && mock) return mock;
  return callOrganizerAPI({ prompt, imageBase64, mimeType });
}

// ===========================================================
// AI ENGINEER: fill this in using the organizer's guidelines.
// It must return the model's reply as a plain string.
// ===========================================================
async function callOrganizerAPI(args: { prompt: string; imageBase64?: string; mimeType?: string }): Promise<string> {
  const apiUrl = process.env.AI_API_URL;
  const apiKey = process.env.AI_API_KEY;

  if (!apiUrl || !apiKey) {
    throw new Error("Missing AI_API_URL or AI_API_KEY in environment variables.");
  }

  const res = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`, // change if the organizer uses a different header
    },
    body: JSON.stringify({
      // OpenAI-compatible vision payload default; customize if organizer format differs
      messages: [
        {
          role: "user",
          content: args.imageBase64
            ? [
                { type: "text", text: args.prompt },
                {
                  type: "image_url",
                  image_url: {
                    url: `data:${args.mimeType || "image/jpeg"};base64,${args.imageBase64}`,
                  },
                },
              ]
            : args.prompt,
        },
      ],
    }),
  });

  if (!res.ok) throw new Error(`AI API error ${res.status}`);
  const data = await res.json();
  // Return text from OpenAI-style or plain response format
  return (
    data?.choices?.[0]?.message?.content ??
    data?.text ??
    data?.output ??
    JSON.stringify(data)
  );
}

// The model sometimes wraps JSON in ```json fences. This removes them.
export function parseJson<T>(raw: string): T {
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean) as T;
}

export const SCAN_PROMPT = `You are reading a photo of a product package sold in Nigeria.
Find these three things and reply with ONLY valid JSON, no other text:
{"productName": string or null, "nafdacNo": string or null, "expiry": string or null}
Rules:
- nafdacNo is the NAFDAC registration number, like "A4-1234" or "01-1234". Copy it exactly. If you cannot read it clearly, use null.
- expiry is the expiry or "EXP" date written as "MM/YYYY". If only a year is shown, use null.
- Never guess. If something is unclear or missing, use null.`;

export const INGREDIENT_PROMPT = (allergies: string[]) => `You are reading a photo of a product ingredient list.
The user is allergic to: ${allergies.length ? allergies.join(", ") : "nothing listed"}.
Reply with ONLY valid JSON, no other text:
{"ingredients": [{"name": string, "flag": "ok" | "warn" | "bad", "note": string}]}
Rules:
- List every ingredient you can read, using the name as printed.
- flag "bad" only if it matches or contains one of the user's allergies. note: "Your allergy".
- flag "warn" for common allergens the user did not list, or additives worth knowing about (for example preservatives, high fat or high sugar). note: a short reason, 3 words or fewer.
- flag "ok" for everything else. note: "OK".
- Never guess. If you cannot read the list, return {"ingredients": []}.`;

// Fake answers used when AI_MOCK=true
export const SCAN_MOCK = JSON.stringify({
  productName: "Paracetamol 500mg Tablets",
  nafdacNo: "A4-1234",
  expiry: "03/2027",
});

export const SCAN_MOCK_PRESETS: Record<string, string> = {
  registered: JSON.stringify({
    productName: "Paracetamol 500mg Tablets",
    nafdacNo: "A4-1234",
    expiry: "03/2027",
  }),
  expired: JSON.stringify({
    productName: "Vitamin C 1000mg Chewable",
    nafdacNo: "B1-5678",
    expiry: "01/2023",
  }),
  unregistered: JSON.stringify({
    productName: "QuickCure Miracle Capsule",
    nafdacNo: "X9-9999",
    expiry: "08/2028",
  }),
};

export const INGREDIENT_MOCK = JSON.stringify({
  ingredients: [
    { name: "Wheat flour", flag: "ok", note: "OK" },
    { name: "Peanut oil", flag: "warn", note: "Common allergen" },
    { name: "Sodium benzoate", flag: "warn", note: "Preservative" },
    { name: "Sugar", flag: "ok", note: "OK" },
  ],
});
