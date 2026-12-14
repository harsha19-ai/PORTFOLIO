"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Volume2, VolumeX, X, Music2 } from "lucide-react"
import { useMusic } from "./MusicProvider"

export default function AudioSuggestionToast() {
  const { isPlaying, isMuted, autoplayBlocked, boostAndPlay, toggleMute, declinePrompt } = useMusic()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem("harsha-audio-suggestion-dismissed")
      if (dismissed === "1") return
    } catch {
      // Ignore storage restrictions
    }

    const showTimer = setTimeout(() => {
      setVisible(true)
    }, 1100)

    const autoHideTimer = setTimeout(() => {
      setVisible(false)
    }, 15000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(autoHideTimer)
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    declinePrompt()
    try {
      sessionStorage.setItem("harsha-audio-suggestion-dismissed", "1")
    } catch {
      // Ignore storage restrictions
    }
  }

  const handleBoost = async () => {
    await boostAndPlay()
    setVisible(false)
    try {
      sessionStorage.setItem("harsha-audio-suggestion-dismissed", "1")
    } catch {
      // Ignore storage restrictions
    }
  }

  const handleMuteDismiss = () => {
    if (!isMuted) {
      toggleMute()
    }
    handleDismiss()
  }

  if (!visible) return null

  return (
    <div
      data-audio-control="true"
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm bg-[#121212]/95 border border-[#2a2a2a] border-l-2 border-l-[#ff3e00] backdrop-blur-md p-4 shadow-2xl transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#ff3e00]/15 border border-[#ff3e00]/40 flex items-center justify-center text-[#ff3e00] shrink-0">
            <Volume2 size={14} />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#ff3e00] font-bold">
              // AUDIO SUGGESTION
            </p>
            <p className="font-syne font-bold text-xs uppercase text-white tracking-wide">
              Still Becoming — Soundtrack
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss volume suggestion"
          className="text-white/40 hover:text-white transition-colors p-1"
        >
          <X size={14} />
        </button>
      </div>

      <p className="text-xs text-white/70 leading-relaxed mt-2.5">
        {autoplayBlocked && !isPlaying
          ? "If your system audio is low, feel free to raise your device volume and tap below to hear the portfolio soundtrack—or browse quietly anytime."
          : "For the full portfolio vibe, consider turning up your system volume. No worries if you prefer browsing quietly."}
      </p>

      <div className="flex flex-wrap items-center gap-2 mt-3.5">
        <button
          type="button"
          onClick={handleBoost}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#ff3e00] hover:bg-[#ff5722] text-white text-[11px] font-syne font-bold uppercase tracking-wider transition-colors"
        >
          <Volume2 size={12} />
          <span>{isPlaying ? "Boost Sound" : "Play with Sound"}</span>
        </button>

        <button
          type="button"
          onClick={handleDismiss}
          className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#333333] hover:border-white/50 text-white/75 hover:text-white text-[11px] font-syne font-semibold uppercase tracking-wider transition-colors"
        >
          <span>No Thanks</span>
        </button>

        <button
          type="button"
          onClick={handleMuteDismiss}
          title="Mute background audio"
          aria-label="Mute background audio"
          className="ml-auto inline-flex items-center gap-1 px-2 py-1.5 text-white/50 hover:text-[#ff3e00] text-[10px] font-mono uppercase tracking-wider transition-colors"
        >
          <VolumeX size={13} />
          <span>Mute</span>
        </button>
      </div>

      <Link
        href="/lyrics"
        onClick={() => setVisible(false)}
        className="mt-2.5 pt-2 border-t border-[#222222] flex items-center justify-between text-[10px] font-mono text-white/45 hover:text-[#ff3e00] transition-colors"
      >
        <span className="inline-flex items-center gap-1.5">
          <Music2 size={11} className="text-[#ff3e00]" />
          <span>View full song &amp; synced lyrics</span>
        </span>
        <span>OPEN →</span>
      </Link>
    </div>
  )
}
