"use client"

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react"
import { SONG_META, SYNCED_LYRICS, type SyncedLyricLine, getActiveLyric } from "@/lib/songData"

interface MusicContextValue {
  isPlaying: boolean
  isMuted: boolean
  volume: number
  currentTime: number
  duration: number
  currentLine: SyncedLyricLine
  autoplayBlocked: boolean
  userDeclined: boolean
  play: () => Promise<void>
  pause: () => void
  togglePlay: () => void
  toggleMute: () => void
  setVolume: (vol: number) => void
  seekTo: (time: number) => void
  boostAndPlay: () => Promise<void>
  declinePrompt: () => void
}

const MusicContext = createContext<MusicContextValue | null>(null)

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolumeState] = useState(0.65)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(SONG_META.duration)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)
  const [userDeclined, setUserDeclined] = useState(false)

  const currentLine = getActiveLyric(currentTime)

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      audio.muted = isMuted
      await audio.play()
      setIsPlaying(true)
      setAutoplayBlocked(false)
    } catch {
      setAutoplayBlocked(true)
      setIsPlaying(false)
    }
  }, [isMuted])

  const pause = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    setIsPlaying(false)
  }, [])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      void play()
    } else {
      pause()
    }
  }, [play, pause])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    const next = !audio.muted
    audio.muted = next
    setIsMuted(next)
  }, [])

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol))
    const audio = audioRef.current
    if (audio) {
      audio.volume = clamped
      if (clamped > 0 && audio.muted) {
        audio.muted = false
        setIsMuted(false)
      }
    }
    setVolumeState(clamped)
  }, [])

  const seekTo = useCallback(
    (time: number) => {
      const audio = audioRef.current
      if (!audio) return
      const target = Math.max(0, Math.min(duration || SONG_META.duration, time))
      audio.currentTime = target
      setCurrentTime(target)
      if (audio.paused) {
        void play()
      }
    },
    [duration, play]
  )

  const boostAndPlay = useCallback(async () => {
    setVolume(0.9)
    setIsMuted(false)
    const audio = audioRef.current
    if (audio) {
      audio.muted = false
      audio.volume = 0.9
    }
    await play()
  }, [play, setVolume])

  const declinePrompt = useCallback(() => {
    setUserDeclined(true)
  }, [])

  // Attempt autoplay on initial entry and register one-time interaction fallback if blocked
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.65
    let cancelled = false

    const tryAutoplay = async () => {
      try {
        await audio.play()
        if (!cancelled) {
          setIsPlaying(true)
          setAutoplayBlocked(false)
        }
      } catch {
        if (!cancelled) {
          setAutoplayBlocked(true)
          setIsPlaying(false)
        }
      }
    }

    void tryAutoplay()

    const handleFirstInteraction = (e: Event) => {
      const target = e.target as HTMLElement | null
      if (target && target.closest("[data-audio-control='true']")) {
        return
      }
      if (audio.paused && !cancelled) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true)
            setAutoplayBlocked(false)
          })
          .catch(() => {
            // Browser still requires explicit button click
          })
      }
    }

    window.addEventListener("pointerdown", handleFirstInteraction, { once: true, passive: true })
    window.addEventListener("keydown", handleFirstInteraction, { once: true, passive: true })

    return () => {
      cancelled = true
      window.removeEventListener("pointerdown", handleFirstInteraction)
      window.removeEventListener("keydown", handleFirstInteraction)
    }
  }, [])

  // Smooth RAF-backed time tracking while playing so lyrics sync accurately
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration)
      }
    }
    const onPlay = () => {
      setIsPlaying(true)
      setAutoplayBlocked(false)
    }
    const onPause = () => setIsPlaying(false)

    audio.addEventListener("timeupdate", onTimeUpdate)
    audio.addEventListener("loadedmetadata", onLoadedMetadata)
    audio.addEventListener("play", onPlay)
    audio.addEventListener("pause", onPause)

    let rafId: number | null = null
    const tick = () => {
      if (audio && !audio.paused) {
        setCurrentTime(audio.currentTime)
      }
      rafId = requestAnimationFrame(tick)
    }
    if (isPlaying) {
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate)
      audio.removeEventListener("loadedmetadata", onLoadedMetadata)
      audio.removeEventListener("play", onPlay)
      audio.removeEventListener("pause", onPause)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [isPlaying])

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        isMuted,
        volume,
        currentTime,
        duration,
        currentLine: currentLine || SYNCED_LYRICS[0],
        autoplayBlocked,
        userDeclined,
        play,
        pause,
        togglePlay,
        toggleMute,
        setVolume,
        seekTo,
        boostAndPlay,
        declinePrompt,
      }}
    >
      <audio ref={audioRef} src={SONG_META.src} loop preload="auto" playsInline />
      {children}
    </MusicContext.Provider>
  )
}

export function useMusic() {
  const ctx = useContext(MusicContext)
  if (!ctx) {
    throw new Error("useMusic must be used within a MusicProvider")
  }
  return ctx
}
