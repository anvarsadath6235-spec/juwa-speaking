import {
  ArrowRightIcon,
  AwardIcon,
  MicIcon,
  SparklesIcon,
  StarIcon,
} from "./Icons";
import type { AuthMode } from "./Navbar";

interface HeroSectionProps {
  onOpenAuth: (mode: AuthMode) => void;
}

export default function HeroSection({ onOpenAuth }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#071326] pb-20 pt-14 sm:pb-28 sm:pt-20">
      {/* Ambient luxury gold & navy radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-[#C9A227]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[#1C3F78]/35 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="animate-fade-up lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/35 bg-[#0B1D3A]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C15A]">
            <SparklesIcon className="h-3.5 w-3.5" />
            Online Public Speaking Academy
          </div>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            Find Your Voice.{" "}
            <span className="gold-gradient-text italic">
              Master Your Speech.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            JUWA SPEAKING trains executives, founders, and ambitious communicators
            to command every room—from high-stakes boardrooms to global keynote
            stages—through live small-cohort coaching and timeless rhetorical
            craft.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#courses"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E2C15A] px-7 py-3.5 text-sm font-semibold text-[#071326] shadow-lg shadow-[#C9A227]/20 transition hover:brightness-105"
            >
              Explore Courses
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => onOpenAuth("register")}
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A227]/45 bg-[#0B1D3A]/70 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#E2C15A] hover:bg-[#132B52]"
            >
              Join the Academy
            </button>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="font-serif text-3xl font-semibold text-[#E2C15A] sm:text-4xl">
                12,400+
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                Global Graduates
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-white sm:text-4xl">
                98%
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                Confidence Lift
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-[#E2C15A] sm:text-4xl">
                4.9 / 5
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
                Cohort Rating
              </p>
            </div>
          </div>
        </div>

        <div className="animate-fade-up-delay-1 lg:col-span-5">
          <div className="animate-float-slow relative rounded-3xl border border-[#C9A227]/30 bg-gradient-to-b from-[#132B52]/85 to-[#0B1D3A]/95 p-6 shadow-2xl shadow-black/50 sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E2C15A]" />
                <span className="text-xs font-semibold uppercase tracking-widest text-[#F3DC92]">
                  Live Cohort Studio
                </span>
              </div>
              <span className="rounded-full border border-[#C9A227]/35 bg-[#C9A227]/10 px-3 py-1 text-[11px] font-medium text-[#E2C15A]">
                Winter Admissions
              </span>
            </div>

            {/* Bespoke SVG Acoustic & Podium Emblem */}
            <div className="my-6 flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#071326]/90 px-6 py-8 text-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A227]/50 bg-[#0B1D3A] text-[#E2C15A] shadow-inner">
                <MicIcon className="h-9 w-9" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -m-2 rounded-full border border-[#C9A227]/20"
                />
              </div>

              {/* Subtle decorative soundwave bars */}
              <div
                aria-hidden="true"
                className="mt-5 flex h-8 items-center justify-center gap-1.5"
              >
                {[35, 65, 95, 50, 85, 100, 70, 45, 80, 55, 30].map(
                  (height, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${height}%` }}
                      className="w-1 rounded-full bg-gradient-to-t from-[#A68216] to-[#F3DC92] opacity-85"
                    />
                  )
                )}
              </div>

              <p className="mt-5 font-serif text-2xl font-semibold text-white">
                Executive Keynote Lab
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                Weekly live stage practice, vocal pacing diagnostics, and
                frame-by-frame faculty critique.
              </p>
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#071326]/70 px-4 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A227]/15 text-[#E2C15A]">
                  <AwardIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Certified Rhetoric Track
                  </p>
                  <p className="text-xs text-slate-400">
                    12-seat maximum per live room
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-[#E2C15A]">
                <StarIcon className="h-4 w-4" />
                <span className="text-sm font-semibold text-white">4.9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
