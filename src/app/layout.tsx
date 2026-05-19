import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import GlobalAudioPlayer from "@/components/audio/GlobalAudioPlayer";
import Navbar from "@/components/layout/Navbar";
import BottomAdBanner from "@/components/layout/BottomAdBanner";

export const metadata: Metadata = {
  title: "U2music — Focus Music & Pomodoro Timer",
  description:
    "Boost your productivity with curated focus beats and a built-in Pomodoro timer. Stream high-quality music while you work.",
  keywords: ["focus music", "pomodoro timer", "productivity", "lo-fi beats", "study music"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="flex min-h-full flex-col bg-[#0a0a0f] text-gray-100">
        {/* ── Persistent Audio Player (never unmounts) ── */}
        <GlobalAudioPlayer />

        {/* ── Navigation ── */}
        <Navbar />

        {/* ── Page Content ── */}
        <main className="flex-1 pb-28">{children}</main>

        {/* ── Bottom Ad Banner (fixed) ── */}
        <BottomAdBanner />

        {/* ── Google AdSense Script (lazy loaded) ── */}
        {adsenseClientId && (
          <Script
            id="adsense-script"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
            strategy="afterInteractive"
            crossOrigin="anonymous"
          />
        )}
      </body>
    </html>
  );
}
