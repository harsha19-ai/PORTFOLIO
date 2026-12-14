"use client"

import { useEffect, useState } from "react"
import { Volume2, X } from "lucide-react"
import { useMusic } from "./MusicProvider"

export default function AudioSuggestionToast() {
  const { boostAndPlay } = useMusic()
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
    }, 900)

    const autoHideTimer = setTimeout(() => {
      setVisible(false)
    }, 14000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(autoHideTimer)
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    try {
      sessionStorage.setItem("harsha-audio-suggestion-dismissed", "1")
    } catch {
      // Ignore storage restrictions
    }
  }

  const handleBoost = async () => {
    await boostAndPlay()
    handleDismiss()
  }

  if (!visible) return null

  return (
    <div
      data-audio-control="true"
      role="status"
      aria-live="polite"
      className="fixed top-20 left-4 sm:left-6 z-40 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm bg-[#121212]/95 border border-[#2a2a2a] border-l-2 border-l-[#ff3e00] backdrop-blur-md p-3.5 shadow-2xl transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-[#ff3e00]/15 border border-[#ff3e00]/40 flex items-center justify-center text-[#ff3e00] shrink-0">
            <Volume2 size={14} />
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#ff3e00] font-bold">
              // SOUND SUGGESTION
            </p>
            <p className="text-xs text-white/80 leading-snug mt-0.5">
              If your system audio is low, try increasing your volume for the best vibe. No worries if you prefer it quiet.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close suggestion"
          className="text-white/40 hover:text-white transition-colors p-0.5 shrink-0"
        >
          <X size={14} />
        </button>
      </div>

      <div className="flex items-center gap-2 mt-3 pl-9">
        <button
          type="button"
          onClick={handleBoost}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#ff3e00] hover:bg-[#ff5722] text-white text-[10px] font-syne font-bold uppercase tracking-wider transition-colors"
        >
          <Volume2 size={11} />
          <span>Turn Up Audio</span>
        </button>

        <button
          type="button"
          onClick={handleDismiss}
          className="inline-flex items-center px-2.5 py-1 border border-[#333333] hover:border-white/50 text-white/70 hover:text-white text-[10px] font-syne font-semibold uppercase tracking-wider transition-colors"
        >
          <span>No Issues, Keep As Is</span>
        </button>
      </div>
    </div>
  )
}
