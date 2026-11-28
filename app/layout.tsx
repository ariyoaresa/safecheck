import type { Metadata } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "CheckAm — Check it before you buy it",
  description:
    "Mobile-first web app helping Nigerian shoppers check NAFDAC registration, expiry dates, and ingredient allergies in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen pb-20">
        <div className="max-w-md mx-auto min-h-screen bg-[#F4F7F6] flex flex-col">
          <header className="bg-[#0E4F4A] text-white px-4 py-3.5 sticky top-0 z-30 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-lg font-extrabold tracking-tight">CheckAm</h1>
                <p className="text-[11px] text-emerald-100">Check it before you buy it</p>
              </div>
              <span className="text-[11px] bg-white/15 px-2.5 py-1 rounded-full font-medium">
                NG First-Line Check
              </span>
            </div>
          </header>
          <main className="flex-1 p-4">{children}</main>
        </div>
        <BottomNav />
      </body>
    </html>
  );
}
