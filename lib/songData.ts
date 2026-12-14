export interface SyncedLyricLine {
  id: string
  time: number
  endTime: number
  section: string
  text: string
  isInstrumental?: boolean
}

export interface LyricSection {
  title: string
  note?: string
  lines: {
    id: string
    time: number
    text: string
    isNote?: boolean
  }[]
}

export const SONG_META = {
  title: "STILL BECOMING",
  subtitle: "Official Portfolio Anthem",
  src: "/still-becoming.mp3",
  duration: 180,
}

export const SYNCED_LYRICS: SyncedLyricLine[] = [
  {
    id: "intro-inst",
    time: 0,
    endTime: 5,
    section: "Intro",
    text: "♪ Soft piano & atmospheric pads...",
    isInstrumental: true,
  },
  {
    id: "intro-1",
    time: 5,
    endTime: 12,
    section: "Intro",
    text: "Somewhere beyond the sky...",
  },
  {
    id: "intro-2",
    time: 12,
    endTime: 15,
    section: "Intro",
    text: "I'm still dreaming.",
  },
  {
    id: "v1-1",
    time: 15,
    endTime: 22,
    section: "Verse 1",
    text: "A quiet soul, a restless mind,",
  },
  {
    id: "v1-2",
    time: 22,
    endTime: 30,
    section: "Verse 1",
    text: "A thousand dreams I keep inside.",
  },
  {
    id: "v1-3",
    time: 30,
    endTime: 36,
    section: "Verse 1",
    text: "I don't know where the road will go,",
  },
  {
    id: "v1-4",
    time: 36,
    endTime: 42,
    section: "Verse 1",
    text: "But there's a light I choose to follow.",
  },
  {
    id: "trans-inst",
    time: 42,
    endTime: 62,
    section: "Instrumental Transition",
    text: "♪ Emotional piano melody & rising synths...",
    isInstrumental: true,
  },
  {
    id: "pre-1",
    time: 62,
    endTime: 68,
    section: "Pre-Chorus",
    text: "And when I fall, I'll rise again,",
  },
  {
    id: "pre-2",
    time: 68,
    endTime: 74,
    section: "Pre-Chorus",
    text: "There's beauty waiting after rain.",
  },
  {
    id: "ch-1",
    time: 74,
    endTime: 78,
    section: "Chorus",
    text: "I'm still becoming...",
  },
  {
    id: "ch-2",
    time: 78,
    endTime: 80.5,
    section: "Chorus",
    text: "I'm still alive...",
  },
  {
    id: "ch-3",
    time: 80.5,
    endTime: 82.5,
    section: "Chorus",
    text: "Chasing the stars,",
  },
  {
    id: "ch-4",
    time: 82.5,
    endTime: 85,
    section: "Chorus",
    text: "Beyond the sky.",
  },
  {
    id: "ch-5",
    time: 85,
    endTime: 88.5,
    section: "Chorus",
    text: "Nothing is impossible...",
  },
  {
    id: "ch-6",
    time: 88.5,
    endTime: 92,
    section: "Chorus",
    text: "As long as I believe.",
  },
  {
    id: "drop-1",
    time: 92,
    endTime: 99,
    section: "Main EDM Drop",
    text: "Oh-oh-oh... Still becoming...",
    isInstrumental: true,
  },
  {
    id: "drop-2",
    time: 99,
    endTime: 106,
    section: "Main EDM Drop",
    text: "Oh-oh-oh... Beyond the sky...",
    isInstrumental: true,
  },
  {
    id: "v2-1",
    time: 106,
    endTime: 113,
    section: "Verse 2",
    text: "A little laughter, a little rain,",
  },
  {
    id: "v2-2",
    time: 113,
    endTime: 121,
    section: "Verse 2",
    text: "A thousand memories along the way.",
  },
  {
    id: "v2-3",
    time: 121,
    endTime: 127,
    section: "Verse 2",
    text: "I have my dreams, I have my faith,",
  },
  {
    id: "v2-4",
    time: 127,
    endTime: 133,
    section: "Verse 2",
    text: "And every sunrise starts again.",
  },
  {
    id: "break-inst",
    time: 133,
    endTime: 138,
    section: "Instrumental Break",
    text: "♪ Melodic electronic plucks & piano motif...",
    isInstrumental: true,
  },
  {
    id: "br-1",
    time: 138,
    endTime: 142,
    section: "Bridge",
    text: "If I reach the stars someday,",
  },
  {
    id: "br-2",
    time: 142,
    endTime: 146,
    section: "Bridge",
    text: "Let me never lose my way.",
  },
  {
    id: "br-3",
    time: 146,
    endTime: 150,
    section: "Bridge",
    text: "For all I am, and all I do,",
  },
  {
    id: "br-4",
    time: 150,
    endTime: 154.5,
    section: "Bridge",
    text: "I owe it all to You.",
  },
  {
    id: "fd-1",
    time: 154.5,
    endTime: 158.5,
    section: "Final Drop",
    text: "I'm still becoming!",
  },
  {
    id: "fd-2",
    time: 158.5,
    endTime: 162,
    section: "Final Drop",
    text: "I'm still becoming!",
  },
  {
    id: "fd-3",
    time: 162,
    endTime: 165,
    section: "Final Drop",
    text: "Nothing is impossible!",
  },
  {
    id: "out-1",
    time: 165,
    endTime: 168,
    section: "Outro",
    text: "Still dreaming...",
  },
  {
    id: "out-inst",
    time: 168,
    endTime: 173,
    section: "Outro",
    text: "♪ Soft piano & atmospheric outro...",
    isInstrumental: true,
  },
  {
    id: "out-2",
    time: 173,
    endTime: 176,
    section: "Outro",
    text: "Still believing...",
  },
  {
    id: "out-3",
    time: 176,
    endTime: 181,
    section: "Outro",
    text: "Thank You, God.",
  },
]

export const FULL_LYRIC_SECTIONS: LyricSection[] = [
  {
    title: "Intro – 0:00 | Instrumental",
    note: "Soft piano... atmospheric pads... distant vocal echoes...",
    lines: [
      { id: "intro-inst", time: 0, text: "(Whispered)", isNote: true },
      { id: "intro-1", time: 5, text: "Somewhere beyond the sky..." },
      { id: "intro-2", time: 12, text: "I'm still dreaming." },
    ],
  },
  {
    title: "Verse 1 – Soft, Slow Vocals",
    lines: [
      { id: "v1-1", time: 15, text: "A quiet soul, a restless mind," },
      { id: "v1-2", time: 22, text: "A thousand dreams I keep inside." },
      { id: "v1-3", time: 30, text: "I don't know where the road will go," },
      { id: "v1-4", time: 36, text: "But there's a light I choose to follow." },
    ],
  },
  {
    title: "Instrumental Transition",
    lines: [
      {
        id: "trans-inst",
        time: 42,
        text: "Emotional piano melody, soft plucks and gradually rising synths.",
        isNote: true,
      },
    ],
  },
  {
    title: "Pre-Chorus – Gentle Build",
    lines: [
      { id: "pre-1", time: 62, text: "And when I fall, I'll rise again," },
      { id: "pre-2", time: 68, text: "There's beauty waiting after rain." },
    ],
  },
  {
    title: "Chorus – Melodic, Emotional",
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
    title: "Main EDM Drop – Instrumental",
    note: "Big melodic synth lead, powerful bass, vocal chops.",
    lines: [
      { id: "drop-1", time: 92, text: "Oh-oh-oh... Still becoming..." },
      { id: "drop-2", time: 99, text: "Oh-oh-oh... Beyond the sky..." },
    ],
  },
  {
    title: "Verse 2 – Calm, Warm Vocals",
    lines: [
      { id: "v2-1", time: 106, text: "A little laughter, a little rain," },
      { id: "v2-2", time: 113, text: "A thousand memories along the way." },
      { id: "v2-3", time: 121, text: "I have my dreams, I have my faith," },
      { id: "v2-4", time: 127, text: "And every sunrise starts again." },
    ],
  },
  {
    title: "Instrumental Break",
    lines: [
      {
        id: "break-inst",
        time: 133,
        text: "Melodic electronic plucks, atmospheric pads and a memorable piano motif.",
        isNote: true,
      },
    ],
  },
  {
    title: "Bridge – Emotional Breakdown",
    lines: [
      { id: "br-1", time: 138, text: "If I reach the stars someday," },
      { id: "br-2", time: 142, text: "Let me never lose my way." },
      { id: "br-3", time: 146, text: "For all I am, and all I do," },
      { id: "br-4", time: 150, text: "I owe it all to You." },
    ],
  },
  {
    title: "Final Drop – Full Festival Energy",
    note: "Piano returns. Strings slowly rise. Deep percussion enters.",
    lines: [
      { id: "fd-1", time: 154.5, text: "I'm still becoming!" },
      { id: "fd-2", time: 158.5, text: "I'm still becoming!" },
      { id: "fd-3", time: 162, text: "Nothing is impossible!" },
    ],
  },
  {
    title: "Outro – Soft Whisper",
    lines: [
      { id: "out-1", time: 165, text: "Still dreaming..." },
      {
        id: "out-inst",
        time: 168,
        text: "Instrumental melodic outro with vocal chops.",
        isNote: true,
      },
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
