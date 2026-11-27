export type CourseCategory =
  | "All"
  | "Executive"
  | "Storytelling"
  | "Stage & Media"
  | "Confidence";

export interface Course {
  id: string;
  title: string;
  category: Exclude<CourseCategory, "All">;
  level: "Beginner" | "Intermediate" | "Executive";
  duration: string;
  lessons: number;
  format: string;
  instructor: string;
  rating: string;
  students: string;
  price: string;
  summary: string;
  highlights: string[];
}

export interface TrainingProgram {
  id: string;
  tier: string;
  name: string;
  duration: string;
  cadence: string;
  price: string;
  featured?: boolean;
  description: string;
  deliverables: string[];
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  metric: string;
  icon: "mic" | "users" | "award" | "sparkles" | "video" | "globe";
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  program: string;
  quote: string;
  initials: string;
}

export const COURSE_CATEGORIES: CourseCategory[] = [
  "All",
  "Executive",
  "Storytelling",
  "Stage & Media",
  "Confidence",
];

export const COURSES: Course[] = [
  {
    id: "vocal-authority",
    title: "Vocal Authority & Resonance",
    category: "Confidence",
    level: "Beginner",
    duration: "4 Weeks",
    lessons: 16,
    format: "Live Cohort + Drills",
    instructor: "Dr. Evelyn Vance",
    rating: "4.9",
    students: "3,420",
    price: "$290",
    summary:
      "Transform breath control, pacing, and tonal warmth so every room leans in from your very first sentence.",
    highlights: [
      "Diaphragmatic breath & projection lab",
      "Eliminating filler words under pressure",
      "Strategic pausing & cadence mastery",
    ],
  },
  {
    id: "boardroom-persuasion",
    title: "Executive Boardroom Persuasion",
    category: "Executive",
    level: "Executive",
    duration: "6 Weeks",
    lessons: 24,
    format: "Live Small Group",
    instructor: "Marcus Thorne",
    rating: "4.9",
    students: "2,180",
    price: "$540",
    summary:
      "Command high-stakes stakeholder meetings, defend bold strategies, and answer tough Q&A with calm precision.",
    highlights: [
      "Pyramid-principle executive framing",
      "Handling hostile or skeptical Q&A",
      "Concise 90-second leadership briefings",
    ],
  },
  {
    id: "narrative-architecture",
    title: "The Art of Keynote Storytelling",
    category: "Storytelling",
    level: "Intermediate",
    duration: "5 Weeks",
    lessons: 20,
    format: "Workshop + Critique",
    instructor: "Clara Sterling",
    rating: "5.0",
    students: "2,890",
    price: "$390",
    summary:
      "Turn data and lived experience into unforgettable narratives that move audiences to action.",
    highlights: [
      "Signature 3-act keynote blueprint",
      "Opening hooks that command attention",
      "Emotional arc & memorable closing lines",
    ],
  },
  {
    id: "camera-media-presence",
    title: "On-Camera & Media Mastery",
    category: "Stage & Media",
    level: "Intermediate",
    duration: "4 Weeks",
    lessons: 14,
    format: "Studio Simulation",
    instructor: "Julian Mercer",
    rating: "4.8",
    students: "1,740",
    price: "$350",
    summary:
      "Project natural charisma across virtual keynotes, podcasts, press interviews, and broadcast panels.",
    highlights: [
      "Lens eye-line & framing techniques",
      "Virtual stage energy & gesture control",
      "30-second soundbite structuring",
    ],
  },
  {
    id: "fearless-first-stage",
    title: "Overcoming Stage Fright",
    category: "Confidence",
    level: "Beginner",
    duration: "3 Weeks",
    lessons: 12,
    format: "Guided Practice",
    instructor: "Nadia Al-Mansoor",
    rating: "4.9",
    students: "4,150",
    price: "$220",
    summary:
      "Rewire speaking anxiety using proven cognitive-somatic routines and supportive live micro-stages.",
    highlights: [
      "Pre-stage nervous system reset",
      "Impromptu speaking frameworks",
      "Safe progressive exposure sessions",
    ],
  },
  {
    id: "ted-style-keynote",
    title: "Signature Keynote Intensive",
    category: "Stage & Media",
    level: "Executive",
    duration: "8 Weeks",
    lessons: 30,
    format: "Mentored Capstone",
    instructor: "Dr. Evelyn Vance",
    rating: "5.0",
    students: "980",
    price: "$780",
    summary:
      "Write, rehearse, and deliver a broadcast-ready 12-minute signature talk with frame-by-frame faculty review.",
    highlights: [
      "1-on-1 script & slide choreography",
      "Full dress rehearsal with live audience",
      "Recorded showcase reel for your portfolio",
    ],
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "foundations-track",
    tier: "Track 01 · Foundation",
    name: "Foundations of Vocal Command",
    duration: "6 Weeks",
    cadence: "2 Live Sessions / Week",
    price: "$490",
    description:
      "Built for ambitious professionals ready to replace hesitation with clarity, poise, and structured delivery.",
    deliverables: [
      "12 live interactive cohort workshops",
      "Weekly 3-minute recorded speech critiques",
      "Personal vocal & pacing diagnostic",
      "Certificate of Rhetorical Foundations",
    ],
  },
  {
    id: "executive-track",
    tier: "Track 02 · Flagship",
    name: "Executive & Keynote Mastery",
    duration: "10 Weeks",
    cadence: "3 Live Sessions / Week",
    price: "$1,150",
    featured: true,
    description:
      "Our signature academy experience combining boardroom persuasion, keynote storytelling, and live stage simulations.",
    deliverables: [
      "Everything in Foundations Track",
      "Small-pod executive Q&A sparring",
      "4 private 1-on-1 faculty coaching hours",
      "Broadcast-quality recorded capstone talk",
    ],
  },
  {
    id: "private-fellowship",
    tier: "Track 03 · Bespoke",
    name: "Private Rhetoric Fellowship",
    duration: "12 Weeks",
    cadence: "Flexible Concierge Schedule",
    price: "$2,600",
    description:
      "Tailored 1-on-1 coaching for founders, C-suite leaders, and keynote speakers preparing for defining moments.",
    deliverables: [
      "Dedicated senior speechwriter & coach",
      "Custom deck & script refinement",
      "On-demand pre-event rehearsal calls",
      "Lifetime JUWA Alumni Stage access",
    ],
  },
];

export const ADVANTAGES: Advantage[] = [
  {
    id: "small-cohorts",
    title: "Intimate 12-Seat Cohorts",
    description:
      "Every student takes the virtual podium multiple times per session with direct, actionable faculty feedback.",
    metric: "12 Max / Room",
    icon: "users",
  },
  {
    id: "rhetoric-analysis",
    title: "Frame-by-Frame Video Critique",
    description:
      "Receive timestamped notes on posture, vocal inflection, eye-line, and narrative pacing after every speech.",
    metric: "48h Feedback",
    icon: "video",
  },
  {
    id: "elite-faculty",
    title: "Boardroom & Stage Faculty",
    description:
      "Learn from former keynote coaches, debate champions, and broadcast journalists—not generic theorists.",
    metric: "15+ Years Avg",
    icon: "award",
  },
  {
    id: "vocal-conditioning",
    title: "Applied Vocal Conditioning",
    description:
      "Daily 10-minute resonance and articulation warmups engineered to build effortless vocal authority.",
    metric: "98% Confidence Lift",
    icon: "mic",
  },
  {
    id: "custom-playbooks",
    title: "Real-World Speech Playbooks",
    description:
      "Walk away with reusable frameworks for investor pitches, town halls, panels, and celebratory toasts.",
    metric: "24 Templates",
    icon: "sparkles",
  },
  {
    id: "global-alumni",
    title: "Global Alumni Speaker Salon",
    description:
      "Practice upcoming talks year-round with an international community of founders, executives, and educators.",
    metric: "42 Countries",
    icon: "globe",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sophia Lindqvist",
    role: "VP of Product",
    company: "NordicFlow Systems",
    program: "Executive & Keynote Mastery",
    quote:
      "Before JUWA SPEAKING, I dreaded quarterly board reviews. Within eight weeks, I delivered our annual product keynote to 1,400 attendees without notes—and earned a standing ovation.",
    initials: "SL",
  },
  {
    id: "t2",
    name: "David Okafor",
    role: "Managing Partner",
    company: "Meridian Capital Advisory",
    program: "Executive Boardroom Persuasion",
    quote:
      "The Q&A sparring alone paid for the entire program tenfold. My pacing slowed down, my answers became sharper, and our Series B roadshow closed ahead of schedule.",
    initials: "DO",
  },
  {
    id: "t3",
    name: "Dr. Hannah Chen",
    role: "Director of Clinical Innovation",
    company: "Pacific Health Institute",
    program: "The Art of Keynote Storytelling",
    quote:
      "JUWA taught me how to weave human stories into complex medical research. I now get invited to speak at international symposia with total confidence.",
    initials: "HC",
  },
];
