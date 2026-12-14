import type { Metadata } from "next"
import AnimatedBackground from "@/components/AnimatedBackground"
import LyricsPageContent from "@/components/LyricsPageContent"

export const metadata: Metadata = {
  title: "Still Becoming — Original Song & Lyrics",
  description:
    "Listen to 'Still Becoming', an original song about Harshavarthanar KS and made by him, with live synced lyrics.",
  alternates: {
    canonical: "https://portfolioofharshavarthanar.vercel.app/lyrics",
  },
}

export default function LyricsPage() {
  return (
    <main className="relative min-h-screen bg-[#0e0e0e] text-[#ffffff]">
      <AnimatedBackground />
      <LyricsPageContent />
    </main>
  )
}
