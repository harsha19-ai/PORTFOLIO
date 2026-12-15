export type CertificationCategory =
  | "All"
  | "Internship"
  | "NPTEL & Courses"
  | "Hackathons"
  | "Authored Books"

export interface CertificateAttachment {
  label: string
  src: string
  type: "image" | "pdf"
}

export interface CertificationItem {
  id: string
  title: string
  issuer: string
  category: Exclude<CertificationCategory, "All">
  date: string
  badge: string
  summary: string
  highlights: string[]
  fileUrl: string
  fileType: "image" | "pdf"
  gallery?: CertificateAttachment[]
}

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  "All",
  "Internship",
  "NPTEL & Courses",
  "Hackathons",
  "Authored Books",
]

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "skylena-internship",
    title: "Prompt Engineering Internship Completion Certificate",
    issuer: "Skylena Info Technology Pvt. Ltd., Coimbatore",
    category: "Internship",
    date: "15-Day Academic Internship",
    badge: "INTERNSHIP",
    summary:
      "Completed hands-on internship training in Prompt Engineering, Generative AI workflows, NLP concepts, AI model interaction, and prompt optimization for real-world intelligent systems.",
    highlights: [
      "Generative AI & prompt engineering",
      "NLP & AI-assisted workflows",
      "Signed by Senior Principal Engineer",
    ],
    fileUrl: "/certifications/skylena-prompt-engineering-internship.pdf",
    fileType: "pdf",
  },
  {
    id: "nptel-iot",
    title: "Introduction to Internet of Things (IoT)",
    issuer: "NPTEL · IIT Kharagpur (SWAYAM / MoE)",
    category: "NPTEL & Courses",
    date: "Jul – Oct 2026 (12 Weeks)",
    badge: "ELITE · 80%",
    summary:
      "Achieved Elite certification in the 12-week IIT Kharagpur NPTEL course with a consolidated score of 80% (24.38/25 online assignments, 54.75/75 proctored exam).",
    highlights: [
      "Consolidated Score: 80% (Elite)",
      "4 Recommended Academic Credits",
      "82,864 candidates registered",
    ],
    fileUrl: "/certifications/nptel-intro-to-iot.png",
    fileType: "image",
  },
  {
    id: "nptel-data-analytics",
    title: "Data Analytics with Python",
    issuer: "NPTEL · IIT Roorkee (SWAYAM / MoE)",
    category: "NPTEL & Courses",
    date: "Jan – Apr 2026 (12 Weeks)",
    badge: "ELITE · 70%",
    summary:
      "Achieved Elite certification in IIT Roorkee's 12-week Data Analytics with Python course with a consolidated score of 70% (24.69/25 assignments, 45.32/75 proctored exam).",
    highlights: [
      "Consolidated Score: 70% (Elite)",
      "Python statistical & data workflows",
      "15,086 certified candidates",
    ],
    fileUrl: "/certifications/nptel-data-analytics-python.png",
    fileType: "image",
  },
  {
    id: "bit-hackathon-2025",
    title: "BIT Hackathon 2025 (Season 2) — Special Place Winner",
    issuer: "Bannari Amman Institute of Technology, Sathyamangalam",
    category: "Hackathons",
    date: "25 – 26 April 2025",
    badge: "SPECIAL PLACE WINNER",
    summary:
      "Awarded Special Place Certificate of Appreciation at BIT Hackathon 2025 Season 2 for building and presenting an intelligent prototype under hackathon constraints.",
    highlights: [
      "Special Place & Cash Prize recognition",
      "2-day intensive product build",
      "Represented Dr. NGP Institute of Technology",
    ],
    fileUrl: "/certifications/bit-hackathon-2025.png",
    fileType: "image",
  },
  {
    id: "hackhazards-2026",
    title: "HACKHAZARDS 2026 — Certificate of Participation",
    issuer: "NAMESPACE Community",
    category: "Hackathons",
    date: "May – July 2026",
    badge: "HACKATHON",
    summary:
      "Recognized for innovation, technical excellence, and collaborative engineering spirit during HACKHAZARDS 2026 powered by Expo, Neo4j, Base44, Render, and Sarvam.",
    highlights: [
      "National-scale developer hackathon",
      "Full-stack & AI prototyping",
      "Issued 22 July 2026",
    ],
    fileUrl: "/certifications/hackhazards-2026.png",
    fileType: "image",
  },
  {
    id: "visaithalam-prompt-eng",
    title: "Value Added Course on Prompt Engineering",
    issuer: "Visaithalam Solutions & Dr. N.G.P. Institute of Technology",
    category: "NPTEL & Courses",
    date: "21 – 25 July 2025",
    badge: "ONE-CREDIT VAC",
    summary:
      "Completed the 5-day Value Added Course on Prompt Engineering organized at Dr. N.G.P. Institute of Technology in collaboration with Visaithalam Solutions.",
    highlights: [
      "Structured prompt design systems",
      "5-day intensive hands-on training",
      "Dr. NGP IT & Visaithalam certified",
    ],
    fileUrl: "/certifications/visaithalam-prompt-engineering.png",
    fileType: "image",
  },
  {
    id: "simplilearn-advanced-python",
    title: "Advanced Python",
    issuer: "Simplilearn SkillUP",
    category: "NPTEL & Courses",
    date: "15 December 2026",
    badge: "VERIFIED · 11166541",
    summary:
      "Successfully completed the Simplilearn SkillUP online certification covering advanced Python language constructs, data structures, and backend development foundations.",
    highlights: [
      "Certificate Code: 11166541",
      "Verified Simplilearn credential",
      "Core Python engineering",
    ],
    fileUrl: "/certifications/simplilearn-advanced-python.pdf",
    fileType: "pdf",
  },
  {
    id: "simplilearn-sql-projects",
    title: "SQL Projects",
    issuer: "Simplilearn SkillUP",
    category: "NPTEL & Courses",
    date: "15 December 2026",
    badge: "VERIFIED · 11167178",
    summary:
      "Completed Simplilearn SkillUP SQL Projects certification focused on relational querying, schema design, and applied database analysis.",
    highlights: [
      "Certificate Code: 11167178",
      "Verified Simplilearn credential",
      "Relational SQL project analysis",
    ],
    fileUrl: "/certifications/simplilearn-sql-projects.pdf",
    fileType: "pdf",
  },
  {
    id: "bouquet-of-words",
    title: "Bouquet of Words (Volume 1) — Published Co-Author",
    issuer: "Blue Star Publication (BSP)",
    category: "Authored Books",
    date: "2 November 2026",
    badge: "ISBN 978-81-69933-35-3",
    summary:
      "Published Co-Author in 'Bouquet of Words (Volume 1)' and recipient of The Golden Bloom Honor Award & Recognition Letter from Blue Star Publication.",
    highlights: [
      "The Golden Bloom Honor Award",
      "ISBN: 978-81-69933-35-3",
      "6 official publication credentials",
    ],
    fileUrl: "/certifications/bouquet-of-words/publish-certificate.jpeg",
    fileType: "image",
    gallery: [
      {
        label: "Certificate of Publishing",
        src: "/certifications/bouquet-of-words/publish-certificate.jpeg",
        type: "image",
      },
      {
        label: "The Golden Bloom Honor Award",
        src: "/certifications/bouquet-of-words/acknowledge-certificate.jpeg",
        type: "image",
      },
      {
        label: "Recognition Letter",
        src: "/certifications/bouquet-of-words/recognition-letter.jpeg",
        type: "image",
      },
      {
        label: "Co-Author Card",
        src: "/certifications/bouquet-of-words/co-author-card.jpeg",
        type: "image",
      },
      {
        label: "Co-Author ID",
        src: "/certifications/bouquet-of-words/co-author-id.jpeg",
        type: "image",
      },
      {
        label: "Publication Post Card",
        src: "/certifications/bouquet-of-words/post-card.jpeg",
        type: "image",
      },
    ],
  },
  {
    id: "love-diaries",
    title: "Love Diaries (Edition 2026, Volume 1) — Published Co-Author",
    issuer: "Blue Star Publication (BSP)",
    category: "Authored Books",
    date: "28 November 2026",
    badge: "ISBN 978-81-69933-42-1",
    summary:
      "Published Co-Author in 'Love Diaries (Edition 2026) Volume 1' and recipient of The Golden Bookmark Award & Recognition Letter from Blue Star Publication.",
    highlights: [
      "The Golden Bookmark Award",
      "ISBN: 978-81-69933-42-1",
      "6 official publication credentials",
    ],
    fileUrl: "/certifications/love-diaries/publishing-certificate.jpeg",
    fileType: "image",
    gallery: [
      {
        label: "Certificate of Publishing",
        src: "/certifications/love-diaries/publishing-certificate.jpeg",
        type: "image",
      },
      {
        label: "The Golden Bookmark Award",
        src: "/certifications/love-diaries/acknowledgement-certificate.jpeg",
        type: "image",
      },
      {
        label: "Recognition Letter",
        src: "/certifications/love-diaries/recognition-letter.jpeg",
        type: "image",
      },
      {
        label: "Co-Author Card",
        src: "/certifications/love-diaries/co-author-card.png",
        type: "image",
      },
      {
        label: "Co-Author ID",
        src: "/certifications/love-diaries/co-author-id.jpeg",
        type: "image",
      },
      {
        label: "Publication Post Card",
        src: "/certifications/love-diaries/post-card.jpeg",
        type: "image",
      },
    ],
  },
]
