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
  play: () => Promise<void>
  pause: () => void
  togglePlay: () => void
  toggleMute: () => void
  setVolume: (vol: number) => void
  seekTo: (time: number) => void
  boostAndPlay: () => Promise<void>
}

const MusicContext = createContext<MusicContextValue | null>(null)

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const userPausedRef = useRef(false)
  const userMutedRef = useRef(false)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolumeState] = useState(0.75)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(SONG_META.duration)
  const [autoplayBlocked, setAutoplayBlocked] = useState(false)

  const currentLine = getActiveLyric(currentTime)

  const play = useCallback(async () => {
    const audio = audioRef.current
    if (!audio) return
    userPausedRef.current = false
    try {
      audio.muted = userMutedRef.current
      await audio.play()
      setIsPlaying(true)
      setIsMuted(audio.muted)
      setAutoplayBlocked(false)
    } catch {
      // Fallback: start muted so synced timeline & lyrics begin immediately, then unmute on first interaction
      try {
        audio.muted = true
        await audio.play()
        setIsPlaying(true)
        setIsMuted(true)
        setAutoplayBlocked(true)
      } catch {
        setAutoplayBlocked(true)
        setIsPlaying(false)
      }
    }
  }, [])

  const pause = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    userPausedRef.current = true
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
    userMutedRef.current = next
    audio.muted = next
    setIsMuted(next)
    if (!next) {
      setAutoplayBlocked(false)
      if (audio.paused) {
        void audio.play().catch(() => {})
      }
    }
  }, [])

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol))
    const audio = audioRef.current
    if (audio) {
      audio.volume = clamped
      if (clamped > 0 && audio.muted) {
        userMutedRef.current = false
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
    userPausedRef.current = false
    userMutedRef.current = false
    setVolumeState(0.9)
    const audio = audioRef.current
    if (audio) {
      audio.muted = false
      audio.volume = 0.9
      try {
        await audio.play()
        setIsPlaying(true)
        setIsMuted(false)
        setAutoplayBlocked(false)
      } catch {
        setAutoplayBlocked(true)
      }
    }
  }, [])

  // Attempt automatic unmuted playback on entry; if browser blocks unmuted autoplay,
  // run muted in sync and automatically unmute + play audible sound on any first gesture.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.75
    let cancelled = false

    const tryAutoplay = async () => {
      if (cancelled || userPausedRef.current) return
      try {
        audio.muted = false
        await audio.play()
        if (!cancelled) {
          setIsPlaying(true)
          setIsMuted(false)
          setAutoplayBlocked(false)
        }
      } catch {
        // Browser policy blocked unmuted autoplay: start muted so lyrics stay synced automatically
        if (!cancelled) {
          try {
            audio.muted = true
            await audio.play()
            setIsPlaying(true)
            setIsMuted(true)
            setAutoplayBlocked(true)
          } catch {
            setIsPlaying(false)
            setAutoplayBlocked(true)
          }
        }
      }
    }

    void tryAutoplay()

    const handleCanPlay = () => {
      if (!cancelled && audio.paused && !userPausedRef.current) {
        void tryAutoplay()
      }
    }
    audio.addEventListener("canplaythrough", handleCanPlay, { once: true })

    const unlockAudible = (e: Event) => {
      if (cancelled || userPausedRef.current || userMutedRef.current) return
      const target = e.target as HTMLElement | null
      if (target && target.closest("[data-audio-control='true']")) {
        return
      }
      audio.muted = false
      audio.volume = 0.75
      audio
        .play()
        .then(() => {
          setIsPlaying(true)
          setIsMuted(false)
          setAutoplayBlocked(false)
        })
        .catch(() => {
          // Wait for next valid user activation
        })
    }

    const events: (keyof WindowEventMap)[] = ["pointerdown", "click", "touchstart", "keydown"]
    events.forEach((ev) => window.addEventListener(ev, unlockAudible, { passive: true }))

    return () => {
      cancelled = true
      audio.removeEventListener("canplaythrough", handleCanPlay)
      events.forEach((ev) => window.removeEventListener(ev, unlockAudible))
    }
  }, [])

  // Smooth RAF-backed time tracking while playing
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration)
      }
    }
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onVolumeChange = () => setIsMuted(audio.muted)

    audio.addEventListener("timeupdate", onTimeUpdate)
    audio.addEventListener("loadedmetadata", onLoadedMetadata)
    audio.addEventListener("play", onPlay)
    audio.addEventListener("pause", onPause)
    audio.addEventListener("volumechange", onVolumeChange)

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
      audio.removeEventListener("volumechange", onVolumeChange)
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
        play,
        pause,
        togglePlay,
        toggleMute,
        setVolume,
        seekTo,
        boostAndPlay,
      }}
    >
      <audio ref={audioRef} src={SONG_META.src} autoPlay loop preload="auto" playsInline />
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
