"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Menu, X, ArrowUpRight, FileDown, Play, Pause, Volume2, VolumeX, Music2 } from "lucide-react"
import { useMusic } from "./MusicProvider"
import { SONG_META } from "@/lib/songData"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Skills", href: "/skills" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
]

function HeaderEqualizer({ active }: { active: boolean }) {
  return (
    <span className="inline-flex items-end gap-[2px] h-3 w-3 shrink-0" aria-hidden="true">
      <span
        className={`w-[2.5px] bg-[#ff3e00] h-full ${active ? "eq-bar-1" : "scale-y-[0.4] opacity-60"}`}
      />
      <span
        className={`w-[2.5px] bg-[#ff3e00] h-full ${active ? "eq-bar-2" : "scale-y-[0.7] opacity-60"}`}
      />
      <span
        className={`w-[2.5px] bg-[#ff3e00] h-full ${active ? "eq-bar-3" : "scale-y-[0.5] opacity-60"}`}
      />
    </span>
  )
}

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const { isPlaying, isMuted, currentLine, togglePlay, toggleMute } = useMusic()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isLyricPage = pathname === "/lyrics"
  const eqActive = isPlaying && !isMuted

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3.5 bg-[#0e0e0e]/95 backdrop-blur-md border-b border-[#222222]"
            : "py-5 sm:py-6 bg-[#0e0e0e]/60 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none"
        }`}
      >
        <div className="w-full max-w-[1460px] mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-3 lg:gap-4">
          {/* Left-shifted Group: Logo + Nav Links + CTAs */}
          <div className="flex items-center gap-4 lg:gap-6 xl:gap-8 min-w-0">
            {/* Brutalist Logo */}
            <Link
              href="/"
              className="group flex items-center gap-1.5 font-syne font-extrabold text-lg sm:text-xl tracking-tight text-white hover:text-[#ff3e00] transition-colors duration-300 shrink-0"
            >
              <span>HARSHA</span>
              <span className="text-xs font-mono font-normal text-white/50 group-hover:text-[#ff3e00] transition-colors">
                ©26
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <ul className="hidden lg:flex items-center gap-4 xl:gap-6 list-none">
              {navLinks.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`font-syne text-[11px] xl:text-xs uppercase tracking-widest transition-colors duration-200 relative py-1 group whitespace-nowrap ${
                        isActive ? "text-[#ff3e00] font-bold" : "text-white/70 hover:text-white"
                      }`}
                    >
                      {item.name}
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] bg-[#ff3e00] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>

            {/* Action CTAs shifted slightly left to leave space on the right for live lyrics */}
            <div className="hidden md:flex items-center gap-2.5 shrink-0">
              <a
                href="/Harshavarthanar-KS-Resume.pdf"
                download="Harshavarthanar-KS-Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#333333] hover:border-white text-[11px] font-syne font-semibold uppercase tracking-wider text-white/90 hover:text-white hover:bg-white/5 transition-all duration-300 whitespace-nowrap"
              >
                <FileDown size={13} className="text-[#ff3e00]" />
                <span>CV [PDF]</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-white hover:bg-[#ff3e00] text-[#0e0e0e] hover:text-white text-[11px] font-syne font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right Side of Let's Talk: Live Synced Lyrics Display + Quick Audio Controls */}
          <div className="flex items-center gap-2 min-w-0">
            {/* Quick Play/Pause & Mute controls (desktop/tablet) */}
            <div
              data-audio-control="true"
              className="hidden sm:flex items-center border border-[#2a2a2a] bg-[#121212]/90 shrink-0"
            >
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause background music" : "Play background music"}
                title={isPlaying ? "Pause song" : "Play song"}
                className="p-2 text-white/70 hover:text-[#ff3e00] transition-colors"
              >
                {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute background music" : "Mute background music"}
                title={isMuted ? "Unmute" : "Mute"}
                className="p-2 border-l border-[#2a2a2a] text-white/70 hover:text-[#ff3e00] transition-colors"
              >
                {isMuted ? <VolumeX size={12} className="text-[#ff3e00]" /> : <Volume2 size={12} />}
              </button>
            </div>

            {/* Clickable Synced Lyrics Display -> Navigates to /lyrics */}
            <Link
              href="/lyrics"
              title={`${SONG_META.title} — Click to open full song & lyrics`}
              className={`group flex items-center gap-2.5 px-3 py-1.5 border transition-all duration-300 min-w-0 max-w-[185px] sm:max-w-[240px] lg:w-[270px] xl:w-[325px] ${
                isLyricPage
                  ? "border-[#ff3e00] bg-[#ff3e00]/10"
                  : "border-[#2a2a2a] bg-[#121212]/90 hover:border-[#ff3e00] hover:bg-[#161616]"
              }`}
            >
              <HeaderEqualizer active={eqActive} />
              <div className="min-w-0 flex-1 overflow-hidden">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#ff3e00] truncate">
                    {SONG_META.title} · {currentLine.section}
                  </span>
                </div>
                <p
                  key={currentLine.id}
                  className="lyric-line-enter font-syne text-[11px] font-semibold text-white/90 group-hover:text-white truncate leading-tight"
                >
                  {currentLine.text}
                </p>
              </div>
              <ArrowUpRight
                size={12}
                className="text-white/40 group-hover:text-[#ff3e00] shrink-0 transition-colors hidden sm:block"
              />
            </Link>

            {/* Mobile / Tablet Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white hover:text-[#ff3e00] transition-colors p-2 shrink-0"
              aria-label="Toggle Navigation"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Fullscreen Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-[#0e0e0e] z-40 flex flex-col justify-center px-8 lg:hidden">
          <div className="space-y-6">
            <p className="font-mono text-xs uppercase text-[#ff3e00] tracking-widest">// NAVIGATION</p>
            <ul className="space-y-4 list-none">
              {navLinks.map((item) => {
                const isActive = pathname === item.href
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-syne font-extrabold text-3xl tracking-tight transition-colors block ${
                        isActive ? "text-[#ff3e00]" : "text-white hover:text-[#ff3e00]"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              })}
              <li>
                <Link
                  href="/lyrics"
                  onClick={() => setIsOpen(false)}
                  className={`font-syne font-extrabold text-2xl tracking-tight transition-colors inline-flex items-center gap-2 ${
                    isLyricPage ? "text-[#ff3e00]" : "text-white/80 hover:text-[#ff3e00]"
                  }`}
                >
                  <Music2 size={20} className="text-[#ff3e00]" />
                  <span>{SONG_META.title} (Lyrics)</span>
                </Link>
              </li>
            </ul>
            <div className="pt-6 border-t border-[#222222] flex flex-col gap-3">
              <div data-audio-control="true" className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 border border-[#333333] text-xs font-syne font-bold uppercase tracking-wider text-white"
                >
                  {isPlaying ? <Pause size={14} className="text-[#ff3e00]" /> : <Play size={14} className="text-[#ff3e00]" />}
                  <span>{isPlaying ? "Pause Track" : "Play Track"}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="px-4 py-2.5 border border-[#333333] text-xs font-syne font-bold uppercase tracking-wider text-white"
                >
                  {isMuted ? "Unmute" : "Mute"}
                </button>
              </div>
              <a
                href="/Harshavarthanar-KS-Resume.pdf"
                download="Harshavarthanar-KS-Resume.pdf"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 py-3 border border-[#333333] text-sm font-syne font-bold uppercase tracking-wider text-white"
              >
                <FileDown size={16} className="text-[#ff3e00]" />
                <span>Download Resume (PDF)</span>
              </a>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 py-3 bg-[#ff3e00] text-white text-sm font-syne font-bold uppercase tracking-wider"
              >
                <span>Initiate Contact</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
