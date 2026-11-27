import { ADVANTAGES, TRAINING_PROGRAMS } from "@/data/academyData";
import {
  ArrowRightIcon,
  AwardIcon,
  CheckIcon,
  GlobeIcon,
  MicIcon,
  SparklesIcon,
  UsersIcon,
  VideoIcon,
} from "./Icons";
import type { AuthMode } from "./Navbar";

interface ProgramsAndWhyUsProps {
  onOpenAuth: (mode: AuthMode) => void;
}

const ADVANTAGE_ICONS = {
  mic: MicIcon,
  users: UsersIcon,
  award: AwardIcon,
  sparkles: SparklesIcon,
  video: VideoIcon,
  globe: GlobeIcon,
};

export default function ProgramsAndWhyUs({
  onOpenAuth,
}: ProgramsAndWhyUsProps) {
  return (
    <>
      {/* Public Speaking Training Programs */}
      <section
        id="programs"
        className="relative overflow-hidden bg-[#071326] py-20 text-white sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[640px] -translate-x-1/2 rounded-full bg-[#C9A227]/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E2C15A]">
              Structured Pathways
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Public Speaking Training Programs
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Choose a multi-week academy track tailored to your stage goals,
              schedule, and leadership ambitions.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {TRAINING_PROGRAMS.map((program) => (
              <div
                key={program.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1 ${
                  program.featured
                    ? "border-2 border-[#C9A227] bg-gradient-to-b from-[#132B52] to-[#0B1D3A] shadow-2xl shadow-[#C9A227]/10"
                    : "border border-white/15 bg-[#0B1D3A]/85"
                }`}
              >
                {program.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E2C15A] px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-[#071326]">
                    Most Popular Track
                  </span>
                )}

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E2C15A]">
                    {program.tier}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">
                    {program.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {program.description}
                  </p>

                  <div className="mt-6 flex items-baseline justify-between border-y border-white/10 py-4">
                    <div>
                      <span className="font-serif text-4xl font-bold text-white">
                        {program.price}
                      </span>
                      <span className="ml-1.5 text-xs text-slate-400">
                        / full track
                      </span>
                    </div>
                    <div className="text-right text-xs text-slate-300">
                      <p className="font-semibold text-[#F3DC92]">
                        {program.duration}
                      </p>
                      <p>{program.cadence}</p>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {program.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#E2C15A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenAuth("register")}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold transition ${
                    program.featured
                      ? "bg-gradient-to-r from-[#C9A227] to-[#E2C15A] text-[#071326] shadow-lg shadow-[#C9A227]/20 hover:brightness-105"
                      : "border border-[#C9A227]/45 bg-white/5 text-white hover:bg-[#C9A227] hover:text-[#071326]"
                  }`}
                >
                  Apply for {program.duration} Track
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        id="why-us"
        className="bg-white py-20 text-[#071326] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A68216]">
              The JUWA Standard
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#071326] sm:text-5xl">
              Why Leaders Choose JUWA SPEAKING
            </h2>
            <p className="mt-3 text-base text-slate-600">
              We replace passive video lectures with deliberate, coached stage
              reps that build permanent speaking authority.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((adv) => {
              const Icon = ADVANTAGE_ICONS[adv.icon];
              return (
                <div
                  key={adv.id}
                  className="group rounded-2xl border border-slate-200 bg-[#FAF9F6] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227]/60 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#071326] text-[#E2C15A] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full border border-[#C9A227]/40 bg-[#C9A227]/10 px-3 py-1 text-[11px] font-semibold text-[#8C6B0E]">
                      {adv.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-[#071326]">
                    {adv.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {adv.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
