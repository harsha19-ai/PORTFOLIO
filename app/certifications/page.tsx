import type { Metadata } from "next"
import AnimatedBackground from "@/components/AnimatedBackground"
import CertificationsContent from "@/components/CertificationsContent"

export const metadata: Metadata = {
  title: "Certifications & Publications | Harshavarthanar KS",
  description:
    "Verified certifications of Harshavarthanar KS: Skylena Prompt Engineering Internship, IIT Kharagpur & IIT Roorkee NPTEL Elite certifications, BIT Hackathon 2025, HACKHAZARDS 2026, Simplilearn Python & SQL, and published co-authored books.",
  keywords: [
    "Harshavarthanar KS certifications",
    "Skylena internship certificate",
    "NPTEL Elite IoT Harshavarthanar",
    "NPTEL Data Analytics Python",
    "BIT Hackathon 2025",
    "HACKHAZARDS 2026",
    "Bouquet of Words co-author",
    "Love Diaries co-author",
  ],
  alternates: {
    canonical: "https://portfolioofharshavarthanar.vercel.app/certifications",
  },
}

export default function CertificationsPage() {
  return (
    <main className="relative min-h-screen bg-[#0e0e0e] text-[#ffffff]">
      <AnimatedBackground />
      <CertificationsContent />
    </main>
  )
}
