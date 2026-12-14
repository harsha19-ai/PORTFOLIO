"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Music2, Radio, Sparkles } from "lucide-react"
import { useMusic } from "./MusicProvider"
import { SONG_META, FULL_LYRIC_SECTIONS } from "@/lib/songData"

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00"
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s < 10 ? "0" : ""}${s}`
}

export default function LyricsPageContent() {
  const [mounted, setMounted] = useState(false)
  const {
    isPlaying,
    isMuted,
    volume,
    currentTime,
    duration,
    currentLine,
    togglePlay,
    toggleMute,
    setVolume,
    seekTo,
  } = useMusic()

  useEffect(() => {
    setMounted(true)
  }, [])

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0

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
          <div className="viscera-tag mb-2">// 006 — SOUNDTRACK &amp; SYNCED LYRICS</div>
          <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-white uppercase tracking-tight mb-4">
            STILL <span className="text-[#ff3e00]">BECOMING</span>
          </h1>
          <div className="w-16 h-[2px] bg-[#ff3e00] mb-4"></div>
          <p className="text-white/60 max-w-2xl text-sm sm:text-base leading-relaxed">
            The official soundtrack of this portfolio. Every line below stays synced in real time—click any line to jump directly to that moment in the track.
          </p>
        </div>

        {/* Interactive Song Player Deck */}
        <div
          data-audio-control="true"
          className="border border-[#222222] bg-[#121212] p-6 sm:p-8 mb-12 sticky top-20 z-20 backdrop-blur-md shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Song Title + Live Active Line */}
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause song" : "Play song"}
                className="w-14 h-14 bg-[#ff3e00] hover:bg-[#ff5722] text-white flex items-center justify-center shrink-0 transition-transform active:scale-95"
              >
                {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-0.5" />}
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-[#ff3e00]">
                  <Radio size={12} className={isPlaying ? "animate-pulse" : ""} />
                  <span>{SONG_META.title} // {currentLine.section}</span>
                </div>
                <p
                  key={currentLine.id}
                  className="lyric-line-enter font-syne font-bold text-base sm:text-xl text-white mt-1 truncate"
                >
                  {currentLine.text}
                </p>
                <p className="font-mono text-[11px] text-white/40 mt-0.5">
                  {SONG_META.subtitle} · {formatTime(currentTime)} / {formatTime(duration)}
                </p>
              </div>
            </div>

            {/* Volume Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="p-2.5 border border-[#2a2a2a] hover:border-[#ff3e00] text-white/80 hover:text-[#ff3e00] transition-colors"
              >
                {isMuted ? <VolumeX size={16} className="text-[#ff3e00]" /> : <Volume2 size={16} />}
              </button>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={isMuted ? 0 : volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  aria-label="Song volume"
                  className="w-28 sm:w-36 accent-[#ff3e00] cursor-pointer"
                />
                <span className="font-mono text-xs text-white/50 w-9 text-right">
                  {Math.round((isMuted ? 0 : volume) * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Seek Progress Bar */}
          <div className="mt-6">
            <div
              role="slider"
              aria-label="Seek song timeline"
              aria-valuemin={0}
              aria-valuemax={duration}
              aria-valuenow={Math.floor(currentTime)}
              tabIndex={0}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
                seekTo(pct * duration)
              }}
              className="w-full h-2 bg-[#222222] hover:h-3 transition-all cursor-pointer relative overflow-hidden"
            >
              <div
                className="h-full bg-[#ff3e00] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Full Lyrics Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {FULL_LYRIC_SECTIONS.map((section, idx) => {
            const isSectionActive = section.lines.some((l) => l.id === currentLine.id)
            return (
              <div
                key={section.title}
                className={`border p-6 transition-all duration-300 ${
                  isSectionActive
                    ? "border-[#ff3e00] bg-[#161210]"
                    : "border-[#222222] bg-[#121212] hover:border-[#333333]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#222222]">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#ff3e00] font-bold">
                    {String(idx + 1).padStart(2, "0")} // {section.title}
                  </span>
                  {isSectionActive && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-[#ff3e00]">
                      <Sparkles size={11} />
                      ACTIVE
                    </span>
                  )}
                </div>

                {section.note && (
                  <p className="font-mono text-xs italic text-white/45 mb-3">
                    *{section.note}*
                  </p>
                )}

                <div className="space-y-2">
                  {section.lines.map((line) => {
                    const isActive = currentLine.id === line.id
                    return (
                      <button
                        key={line.id}
                        type="button"
                        data-audio-control="true"
                        onClick={() => seekTo(line.time)}
                        className={`w-full text-left px-3 py-2 border-l-2 transition-all duration-200 flex items-baseline justify-between gap-3 group ${
                          isActive
                            ? "border-l-[#ff3e00] bg-[#ff3e00]/15 text-white font-semibold"
                            : line.isNote
                            ? "border-l-transparent text-white/45 italic hover:border-l-[#444444] hover:text-white/75"
                            : "border-l-transparent text-white/75 hover:border-l-[#ff3e00]/60 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className={line.isNote ? "font-mono text-xs" : "font-syne text-sm sm:text-base"}>
                          {line.text}
                        </span>
                        <span
                          className={`font-mono text-[10px] shrink-0 ${
                            isActive ? "text-[#ff3e00]" : "text-white/30 group-hover:text-white/60"
                          }`}
                        >
                          {formatTime(line.time)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Footer Callout */}
        <div className="mt-14 border border-[#222222] bg-[#121212] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#ff3e00]/10 border border-[#ff3e00]/30 flex items-center justify-center text-[#ff3e00]">
              <Music2 size={18} />
            </div>
            <div>
              <h2 className="font-syne font-bold text-base uppercase text-white">
                &ldquo;Nothing is impossible, as long as I believe.&rdquo;
              </h2>
              <p className="text-xs text-white/50 font-mono">
                Track: STILL BECOMING · Synced across every page of Harshavarthanar KS&apos;s portfolio
              </p>
            </div>
          </div>
          <Link href="/portfolio" className="viscera-btn text-xs">
            Explore My Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
