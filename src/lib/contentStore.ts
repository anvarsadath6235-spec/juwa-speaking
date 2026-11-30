import "server-only";
import {
  ADVANTAGES,
  COURSES,
  TESTIMONIALS,
  TRAINING_PROGRAMS,
  type Advantage,
  type Course,
  type Testimonial,
  type TrainingProgram,
} from "@/data/academyData";
import { getSupabaseAdmin } from "./supabaseAdmin";

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  url: string;
  duration: string;
  courseTitle: string;
  published: boolean;
}

export interface SiteHeroContent {
  badge: string;
  headlinePrimary: string;
  headlineHighlight: string;
  subheadline: string;
  graduatesCount: string;
  confidenceLift: string;
  cohortRating: string;
}

export interface SiteContactContent {
  email: string;
  phone: string;
  campusNote: string;
}

export interface SiteContent {
  hero: SiteHeroContent;
  courses: Course[];
  programs: TrainingProgram[];
  advantages: Advantage[];
  testimonials: Testimonial[];
  videos: VideoItem[];
  contact: SiteContactContent;
}

const DEFAULT_VIDEOS: VideoItem[] = [
  {
    id: "vid-vocal-warmup",
    title: "3-Minute Executive Vocal Warmup",
    description:
      "Diaphragmatic breathing and resonance drills before stepping onto any stage.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "03:45",
    courseTitle: "Vocal Authority & Resonance",
    published: true,
  },
  {
    id: "vid-keynote-hook",
    title: "Crafting an Unforgettable Opening Hook",
    description:
      "How to capture boardroom and keynote attention within your first 20 seconds.",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    duration: "08:12",
    courseTitle: "The Art of Keynote Storytelling",
    published: true,
  },
];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  hero: {
    badge: "Online Public Speaking Academy",
    headlinePrimary: "Find Your Voice.",
    headlineHighlight: "Master Your Speech.",
    subheadline:
      "JUWA SPEAKING trains executives, founders, and ambitious communicators to command every room—from high-stakes boardrooms to global keynote stages—through live small-cohort coaching and timeless rhetorical craft.",
    graduatesCount: "12,400+",
    confidenceLift: "98%",
    cohortRating: "4.9 / 5",
  },
  courses: COURSES,
  programs: TRAINING_PROGRAMS,
  advantages: ADVANTAGES,
  testimonials: TESTIMONIALS,
  videos: DEFAULT_VIDEOS,
  contact: {
    email: "admissions@juwaspeaking.demo",
    phone: "+1 (555) 234-8910 · Mon–Fri, 9am–6pm EST",
    campusNote: "100% Live Online · Cohorts Across Americas, EMEA & APAC",
  },
};

const CONTENT_ROW_ID = "main";

/**
 * Read site content from the `site_content` table.
 * If no row exists yet, inserts the defaults and returns them.
 */
export async function getSiteContent(): Promise<SiteContent> {
  try {
    const sb = getSupabaseAdmin();

    const { data, error } = await sb
      .from("site_content")
      .select("data")
      .eq("id", CONTENT_ROW_ID)
      .maybeSingle();

    if (error) {
      console.error("Supabase getSiteContent error:", error.message);
      return DEFAULT_SITE_CONTENT;
    }

    if (!data) {
      // First run — seed the row with defaults
      const { error: insertError } = await sb.from("site_content").insert({
        id: CONTENT_ROW_ID,
        data: DEFAULT_SITE_CONTENT,
        updated_at: new Date().toISOString(),
      });
      if (insertError) {
        console.error("Supabase seed insert error:", insertError.message);
      }
      return DEFAULT_SITE_CONTENT;
    }

    const parsed = data.data as Partial<SiteContent> | null;
    if (!parsed) return DEFAULT_SITE_CONTENT;

    return {
      hero: parsed.hero ?? DEFAULT_SITE_CONTENT.hero,
      courses: parsed.courses ?? DEFAULT_SITE_CONTENT.courses,
      programs: parsed.programs ?? DEFAULT_SITE_CONTENT.programs,
      advantages: parsed.advantages ?? DEFAULT_SITE_CONTENT.advantages,
      testimonials: parsed.testimonials ?? DEFAULT_SITE_CONTENT.testimonials,
      videos: parsed.videos ?? DEFAULT_SITE_CONTENT.videos,
      contact: parsed.contact ?? DEFAULT_SITE_CONTENT.contact,
    };
  } catch (err) {
    console.error("getSiteContent unexpected error:", err);
    return DEFAULT_SITE_CONTENT;
  }
}

/**
 * Save site content to the `site_content` table (upsert).
 */
export async function saveSiteContent(
  nextContent: SiteContent
): Promise<SiteContent> {
  const sb = getSupabaseAdmin();

  const { error } = await sb.from("site_content").upsert(
    {
      id: CONTENT_ROW_ID,
      data: nextContent,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" }
  );

  if (error) {
    console.error("Supabase saveSiteContent error:", error.message);
    throw new Error("Failed to save site content to database.");
  }

  return nextContent;
}
