"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Music2 } from "lucide-react"
import { useMusic } from "./MusicProvider"
import { SONG_META, LYRIC_PARAGRAPHS } from "@/lib/songData"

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
      <div className="viscera-container max-w-4xl">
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

        {/* Song Name & Personal Origin */}
        <div
          className={`mb-10 transition-all duration-700 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="viscera-tag mb-2">// ORIGINAL TRACK — ABOUT ME &amp; MADE BY ME</div>
          <h1 className="font-syne text-4xl sm:text-6xl font-extrabold text-white uppercase tracking-tight mb-4">
            STILL <span className="text-[#ff3e00]">BECOMING</span>
          </h1>
          <div className="w-16 h-[2px] bg-[#ff3e00] mb-4"></div>
          <p className="text-white/70 max-w-2xl text-sm sm:text-base leading-relaxed">
            This song is about my own journey and was made by me (<strong className="text-white">Harshavarthanar KS</strong>)—reflecting my mindset, persistence, and belief that nothing is impossible.
          </p>
        </div>

        {/* Compact Audio Player Bar */}
        <div
          data-audio-control="true"
          className="border border-[#222222] bg-[#121212]/95 p-5 sm:p-6 mb-10 sticky top-20 z-20 backdrop-blur-md shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause song" : "Play song"}
                className="w-12 h-12 bg-[#ff3e00] hover:bg-[#ff5722] text-white flex items-center justify-center shrink-0 transition-transform active:scale-95"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
              </button>

              <div className="min-w-0">
                <p className="font-syne font-bold text-sm sm:text-base text-white uppercase tracking-wide truncate">
                  {SONG_META.title}
                </p>
                <p className="font-mono text-[11px] text-white/50 truncate">
                  {SONG_META.credit} · {formatTime(currentTime)} / {formatTime(duration)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="p-2 border border-[#2a2a2a] hover:border-[#ff3e00] text-white/80 hover:text-[#ff3e00] transition-colors"
              >
                {isMuted ? <VolumeX size={15} className="text-[#ff3e00]" /> : <Volume2 size={15} />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                aria-label="Song volume"
                className="w-28 accent-[#ff3e00] cursor-pointer"
              />
            </div>
          </div>

          {/* Seek Bar */}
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
            className="mt-4 w-full h-1.5 bg-[#222222] hover:h-2.5 transition-all cursor-pointer relative overflow-hidden"
          >
            <div
              className="h-full bg-[#ff3e00] transition-all duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Usual Paragraph Lyrics Sheet */}
        <div className="border border-[#222222] bg-[#121212] p-6 sm:p-10 space-y-7">
          {LYRIC_PARAGRAPHS.map((paragraph) => (
            <div key={paragraph.id} className="space-y-1.5">
              {paragraph.lines.map((line) => {
                const isActive = currentLine.id === line.id
                return (
                  <p
                    key={line.id}
                    onClick={() => seekTo(line.time)}
                    data-audio-control="true"
                    className={`cursor-pointer transition-all duration-200 text-base sm:text-lg leading-relaxed pl-3 border-l-2 ${
                      isActive
                        ? "border-l-[#ff3e00] text-white font-semibold"
                        : "border-l-transparent text-white/65 hover:text-white hover:border-l-[#444444]"
                    }`}
                  >
                    {line.text}
                  </p>
                )
              })}
            </div>
          ))}
        </div>

        {/* Credit Footer */}
        <div className="mt-10 border border-[#222222] bg-[#121212] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#ff3e00]/10 border border-[#ff3e00]/30 flex items-center justify-center text-[#ff3e00]">
              <Music2 size={16} />
            </div>
            <div>
              <p className="font-syne font-bold text-sm uppercase text-white">
                {SONG_META.title}
              </p>
              <p className="text-xs text-white/50 font-mono">
                {SONG_META.credit}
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
