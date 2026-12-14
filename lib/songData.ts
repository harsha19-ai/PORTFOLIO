export interface SyncedLyricLine {
  id: string
  time: number
  endTime: number
  text: string
  isInstrumental?: boolean
}

export interface LyricParagraph {
  id: string
  lines: {
    id: string
    time: number
    text: string
  }[]
}

export const SONG_META = {
  title: "STILL BECOMING",
  credit: "Original track about me & made by me — Harshavarthanar KS",
  src: "/still-becoming.mp3",
  duration: 180,
}

export const SYNCED_LYRICS: SyncedLyricLine[] = [
  {
    id: "intro-inst",
    time: 0,
    endTime: 5,
    text: "♪ • • •",
    isInstrumental: true,
  },
  {
    id: "intro-1",
    time: 5,
    endTime: 12,
    text: "Somewhere beyond the sky...",
  },
  {
    id: "intro-2",
    time: 12,
    endTime: 15,
    text: "I'm still dreaming.",
  },
  {
    id: "v1-1",
    time: 15,
    endTime: 22,
    text: "A quiet soul, a restless mind,",
  },
  {
    id: "v1-2",
    time: 22,
    endTime: 30,
    text: "A thousand dreams I keep inside.",
  },
  {
    id: "v1-3",
    time: 30,
    endTime: 36,
    text: "I don't know where the road will go,",
  },
  {
    id: "v1-4",
    time: 36,
    endTime: 42,
    text: "But there's a light I choose to follow.",
  },
  {
    id: "trans-inst",
    time: 42,
    endTime: 62,
    text: "♪ • • •",
    isInstrumental: true,
  },
  {
    id: "pre-1",
    time: 62,
    endTime: 68,
    text: "And when I fall, I'll rise again,",
  },
  {
    id: "pre-2",
    time: 68,
    endTime: 74,
    text: "There's beauty waiting after rain.",
  },
  {
    id: "ch-1",
    time: 74,
    endTime: 78,
    text: "I'm still becoming...",
  },
  {
    id: "ch-2",
    time: 78,
    endTime: 80.5,
    text: "I'm still alive...",
  },
  {
    id: "ch-3",
    time: 80.5,
    endTime: 82.5,
    text: "Chasing the stars,",
  },
  {
    id: "ch-4",
    time: 82.5,
    endTime: 85,
    text: "Beyond the sky.",
  },
  {
    id: "ch-5",
    time: 85,
    endTime: 88.5,
    text: "Nothing is impossible...",
  },
  {
    id: "ch-6",
    time: 88.5,
    endTime: 92,
    text: "As long as I believe.",
  },
  {
    id: "drop-1",
    time: 92,
    endTime: 99,
    text: "Oh-oh-oh... Still becoming...",
  },
  {
    id: "drop-2",
    time: 99,
    endTime: 106,
    text: "Oh-oh-oh... Beyond the sky...",
  },
  {
    id: "v2-1",
    time: 106,
    endTime: 113,
    text: "A little laughter, a little rain,",
  },
  {
    id: "v2-2",
    time: 113,
    endTime: 121,
    text: "A thousand memories along the way.",
  },
  {
    id: "v2-3",
    time: 121,
    endTime: 127,
    text: "I have my dreams, I have my faith,",
  },
  {
    id: "v2-4",
    time: 127,
    endTime: 133,
    text: "And every sunrise starts again.",
  },
  {
    id: "break-inst",
    time: 133,
    endTime: 138,
    text: "♪ • • •",
    isInstrumental: true,
  },
  {
    id: "br-1",
    time: 138,
    endTime: 142,
    text: "If I reach the stars someday,",
  },
  {
    id: "br-2",
    time: 142,
    endTime: 146,
    text: "Let me never lose my way.",
  },
  {
    id: "br-3",
    time: 146,
    endTime: 150,
    text: "For all I am, and all I do,",
  },
  {
    id: "br-4",
    time: 150,
    endTime: 154.5,
    text: "I owe it all to You.",
  },
  {
    id: "fd-0",
    time: 153.5,
    endTime: 154.5,
    text: "I'm still becoming...",
  },
  {
    id: "fd-1",
    time: 154.5,
    endTime: 158.5,
    text: "I'm still becoming!",
  },
  {
    id: "fd-2",
    time: 158.5,
    endTime: 162,
    text: "I'm still becoming!",
  },
  {
    id: "fd-3",
    time: 162,
    endTime: 165,
    text: "Nothing is impossible!",
  },
  {
    id: "out-1",
    time: 165,
    endTime: 168,
    text: "Still dreaming...",
  },
  {
    id: "out-inst",
    time: 168,
    endTime: 173,
    text: "♪ • • •",
    isInstrumental: true,
  },
  {
    id: "out-2",
    time: 173,
    endTime: 176,
    text: "Still believing...",
  },
  {
    id: "out-3",
    time: 176,
    endTime: 181,
    text: "Thank You, God.",
  },
]

export const LYRIC_PARAGRAPHS: LyricParagraph[] = [
  {
    id: "p1",
    lines: [
      { id: "intro-1", time: 5, text: "Somewhere beyond the sky..." },
      { id: "intro-2", time: 12, text: "I'm still dreaming." },
    ],
  },
  {
    id: "p2",
    lines: [
      { id: "v1-1", time: 15, text: "A quiet soul, a restless mind," },
      { id: "v1-2", time: 22, text: "A thousand dreams I keep inside." },
      { id: "v1-3", time: 30, text: "I don't know where the road will go," },
      { id: "v1-4", time: 36, text: "But there's a light I choose to follow." },
    ],
  },
  {
    id: "p3",
    lines: [
      { id: "pre-1", time: 62, text: "And when I fall, I'll rise again," },
      { id: "pre-2", time: 68, text: "There's beauty waiting after rain." },
    ],
  },
  {
    id: "p4",
    lines: [
      { id: "ch-1", time: 74, text: "I'm still becoming..." },
      { id: "ch-2", time: 78, text: "I'm still alive..." },
      { id: "ch-3", time: 80.5, text: "Chasing the stars," },
      { id: "ch-4", time: 82.5, text: "Beyond the sky." },
      { id: "ch-5", time: 85, text: "Nothing is impossible..." },
      { id: "ch-6", time: 88.5, text: "As long as I believe." },
    ],
  },
  {
    id: "p5",
    lines: [
      { id: "drop-1", time: 92, text: "Oh-oh-oh... Still becoming..." },
      { id: "drop-2", time: 99, text: "Oh-oh-oh... Beyond the sky..." },
    ],
  },
  {
    id: "p6",
    lines: [
      { id: "v2-1", time: 106, text: "A little laughter, a little rain," },
      { id: "v2-2", time: 113, text: "A thousand memories along the way." },
      { id: "v2-3", time: 121, text: "I have my dreams, I have my faith," },
      { id: "v2-4", time: 127, text: "And every sunrise starts again." },
    ],
  },
  {
    id: "p7",
    lines: [
      { id: "br-1", time: 138, text: "If I reach the stars someday," },
      { id: "br-2", time: 142, text: "Let me never lose my way." },
      { id: "br-3", time: 146, text: "For all I am, and all I do," },
      { id: "br-4", time: 150, text: "I owe it all to You." },
    ],
  },
  {
    id: "p8",
    lines: [
      { id: "fd-0", time: 153.5, text: "I'm still becoming..." },
      { id: "fd-1", time: 154.5, text: "I'm still becoming!" },
      { id: "fd-2", time: 158.5, text: "I'm still becoming!" },
      { id: "fd-3", time: 162, text: "Nothing is impossible!" },
    ],
  },
  {
    id: "p9",
    lines: [
      { id: "out-1", time: 165, text: "Still dreaming..." },
      { id: "out-2", time: 173, text: "Still believing..." },
      { id: "out-3", time: 176, text: "Thank You, God." },
    ],
  },
]

export function getActiveLyric(currentTime: number): SyncedLyricLine {
  for (let i = SYNCED_LYRICS.length - 1; i >= 0; i--) {
    if (currentTime >= SYNCED_LYRICS[i].time) {
      return SYNCED_LYRICS[i]
    }
  }
  return SYNCED_LYRICS[0]
}
