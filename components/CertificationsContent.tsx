"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Layers,
  ShieldCheck,
  Trophy,
  X,
  ZoomIn,
} from "lucide-react"
import {
  CERTIFICATIONS,
  CERTIFICATION_CATEGORIES,
  type CertificationCategory,
  type CertificationItem,
} from "@/lib/certificationsData"

export default function CertificationsContent() {
  const [mounted, setMounted] = useState(false)
  const [activeCategory, setActiveCategory] = useState<CertificationCategory>("All")
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null)
  const [selectedGalleryIdx, setSelectedGalleryIdx] = useState(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const filteredCerts =
    activeCategory === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === activeCategory)

  const openModal = (cert: CertificationItem) => {
    setSelectedCert(cert)
    setSelectedGalleryIdx(0)
  }

  const activeAttachment = selectedCert
    ? selectedCert.gallery && selectedCert.gallery.length > 0
      ? selectedCert.gallery[selectedGalleryIdx]
      : {
          label: selectedCert.title,
          src: selectedCert.fileUrl,
          type: selectedCert.fileType,
        }
    : null

  return (
    <section className="py-24 relative z-10 min-h-screen">
      <div className="viscera-container">
        {/* Back Navigation */}
        <div
          className={`mb-8 transition-all duration-700 ${
            mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
          }`}
        >
          <Link
            href="/"
            className="inline-flex items-center text-xs font-syne font-bold uppercase tracking-widest text-white/70 hover:text-[#ff3e00] transition-colors duration-200 group"
          >
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform duration-200" size={16} />
            Back to Base
          </Link>
        </div>

        {/* Header */}
        <div
          className={`mb-12 transition-all duration-700 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="viscera-tag mb-2">// VERIFIED CREDENTIALS &amp; PUBLICATIONS</div>
          <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-white uppercase tracking-tight mb-4">
            MY <span className="text-[#ff3e00]">CERTIFICATIONS</span>
          </h1>
          <div className="w-16 h-[2px] bg-[#ff3e00] mb-4"></div>
          <p className="text-white/60 max-w-2xl text-sm sm:text-base leading-relaxed">
            Verified credentials spanning my Prompt Engineering internship at Skylena, IIT NPTEL Elite certifications, hackathon wins, Simplilearn specializations, and published co-authored books.
          </p>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { icon: ShieldCheck, label: "Verified Credentials", value: "10+" },
            { icon: Award, label: "NPTEL IIT Elite", value: "2" },
            { icon: Trophy, label: "Hackathons", value: "2" },
            { icon: BookOpen, label: "Published Books", value: "2" },
          ].map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="border border-[#222222] bg-[#121212] p-5 flex items-center gap-4 hover:border-[#ff3e00] transition-colors"
              >
                <div className="w-10 h-10 bg-[#ff3e00]/10 border border-[#ff3e00]/30 flex items-center justify-center text-[#ff3e00] shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="font-syne font-extrabold text-2xl text-white leading-none">{stat.value}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/50 mt-1">{stat.label}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-[#222222]">
          {CERTIFICATION_CATEGORIES.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-syne font-bold uppercase tracking-wider border transition-all duration-200 ${
                  active
                    ? "bg-[#ff3e00] border-[#ff3e00] text-white"
                    : "bg-[#121212] border-[#222222] text-white/70 hover:border-white/50 hover:text-white"
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              onClick={() => openModal(cert)}
              className="group border border-[#222222] bg-[#121212] hover:border-[#ff3e00] transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
            >
              <div>
                {/* Preview Area */}
                <div className="relative aspect-[16/10] bg-[#0a0a0a] border-b border-[#222222] overflow-hidden">
                  {cert.fileType === "image" ? (
                    <img
                      src={cert.fileUrl}
                      alt={cert.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#161616] to-[#0b0b0b] relative">
                      <div className="w-12 h-12 border border-[#ff3e00]/40 bg-[#ff3e00]/10 flex items-center justify-center text-[#ff3e00] mb-3">
                        <FileText size={22} />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff3e00]">
                        OFFICIAL PDF CREDENTIAL
                      </span>
                      <p className="font-syne font-bold text-xs text-white/80 text-center mt-1 line-clamp-2 max-w-[220px]">
                        {cert.title}
                      </p>
                    </div>
                  )}

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 bg-[#0e0e0e]/90 border border-[#ff3e00]/50 px-2.5 py-1 backdrop-blur-sm">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#ff3e00]">
                      {cert.badge}
                    </span>
                  </div>

                  {/* Gallery count indicator */}
                  {cert.gallery && cert.gallery.length > 1 && (
                    <div className="absolute top-3 right-3 bg-[#0e0e0e]/90 border border-white/20 px-2 py-1 backdrop-blur-sm inline-flex items-center gap-1">
                      <Layers size={11} className="text-[#ff3e00]" />
                      <span className="font-mono text-[10px] text-white/80">
                        {cert.gallery.length} DOCS
                      </span>
                    </div>
                  )}

                  {/* Hover Inspect Pill */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#ff3e00] text-white font-syne text-xs font-bold uppercase tracking-wider">
                      <ZoomIn size={14} />
                      <span>{cert.fileType === "pdf" ? "Open PDF" : "Inspect"}</span>
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest text-white/45">
                    <span>{cert.category}</span>
                    <span>{cert.date}</span>
                  </div>

                  <h2 className="font-syne font-bold text-lg text-white group-hover:text-[#ff3e00] transition-colors leading-snug">
                    {cert.title}
                  </h2>

                  <p className="font-mono text-[11px] text-[#ff3e00]/90">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-white/65 leading-relaxed">
                    {cert.summary}
                  </p>

                  <ul className="pt-2 space-y-1">
                    {cert.highlights.map((h) => (
                      <li key={h} className="text-[11px] font-mono text-white/55 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#ff3e00] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-[#222222] bg-[#0e0e0e]/60 flex items-center justify-between text-[11px] font-mono text-white/50">
                <span>{cert.fileType === "pdf" ? "PDF CERTIFICATE" : "VERIFIED RECORD"}</span>
                <span className="text-[#ff3e00] inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>VIEW</span>
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Certificate Lightbox Modal */}
      {selectedCert && activeAttachment && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#121212] border border-[#2a2a2a] shadow-2xl flex flex-col max-h-[92vh]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 p-4 sm:p-5 border-b border-[#222222]">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#ff3e00]">
                  {selectedCert.category} · {selectedCert.badge}
                </p>
                <h3 className="font-syne font-bold text-base sm:text-xl text-white mt-0.5 truncate">
                  {selectedCert.title}
                </h3>
                <p className="font-mono text-[11px] text-white/55">
                  {selectedCert.issuer} · {selectedCert.date}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={activeAttachment.src}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#333333] hover:border-[#ff3e00] text-xs font-syne font-bold uppercase tracking-wider text-white/85 hover:text-white transition-colors"
                >
                  <Download size={13} className="text-[#ff3e00]" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <a
                  href={activeAttachment.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ff3e00] hover:bg-[#ff5722] text-xs font-syne font-bold uppercase tracking-wider text-white transition-colors"
                >
                  <span>Open</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="p-2 border border-[#333333] hover:border-white text-white/70 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Gallery Switcher (for multi-document books) */}
            {selectedCert.gallery && selectedCert.gallery.length > 1 && (
              <div className="px-4 sm:px-5 py-2.5 border-b border-[#222222] bg-[#0d0d0d] flex flex-wrap gap-2">
                {selectedCert.gallery.map((doc, idx) => (
                  <button
                    key={doc.src}
                    type="button"
                    onClick={() => setSelectedGalleryIdx(idx)}
                    className={`px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border transition-colors ${
                      selectedGalleryIdx === idx
                        ? "border-[#ff3e00] bg-[#ff3e00]/15 text-[#ff3e00] font-bold"
                        : "border-[#2a2a2a] text-white/60 hover:text-white hover:border-white/40"
                    }`}
                  >
                    {doc.label}
                  </button>
                ))}
              </div>
            )}

            {/* Modal Document Viewer */}
            <div className="flex-1 overflow-auto bg-[#080808] p-4 sm:p-6 flex items-center justify-center min-h-[380px]">
              {activeAttachment.type === "image" ? (
                <img
                  src={activeAttachment.src}
                  alt={activeAttachment.label}
                  className="max-w-full max-h-[68vh] object-contain border border-[#222222]"
                />
              ) : (
                <iframe
                  src={activeAttachment.src}
                  title={activeAttachment.label}
                  className="w-full h-[65vh] border border-[#222222] bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
