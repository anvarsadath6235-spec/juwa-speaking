"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { TESTIMONIALS } from "@/data/academyData";
import type { SiteContactContent } from "@/lib/contentStore";
import {
  ArrowRightIcon,
  CheckIcon,
  MailIcon,
  MapPinIcon,
  MicIcon,
  PhoneIcon,
  QuoteIcon,
  StarIcon,
} from "./Icons";
import type { AuthMode } from "./Navbar";

interface TestimonialsAndContactProps {
  contact: SiteContactContent;
  onOpenAuth: (mode: AuthMode) => void;
}

export default function TestimonialsAndContact({
  contact,
  onOpenAuth,
}: TestimonialsAndContactProps) {
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactInterest, setContactInterest] = useState(
    "Executive & Keynote Mastery"
  );
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) return;
    setContactSubmitted(true);
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  }

  function handleNewsletter(e: FormEvent) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail("");
  }

  return (
    <>
      {/* Student Testimonials */}
      <section
        id="testimonials"
        className="bg-[#0B1D3A] py-20 text-white sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E2C15A]">
              Alumni Voices
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Transformations on Every Stage
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Hear from executives, founders, and specialists who refined their
              voice at JUWA SPEAKING.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#C9A227]/25 bg-[#071326]/90 p-7 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[#E2C15A]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} className="h-4 w-4" />
                      ))}
                    </div>
                    <QuoteIcon className="h-6 w-6 text-[#C9A227]/40" />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9A227]/50 bg-[#132B52] font-serif text-base font-semibold text-[#E2C15A]">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {item.role}, {item.company}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#E2C15A]">
                      {item.program}
                    </p>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Student Portal Registration & Login Callout */}
          <div className="mt-16 rounded-3xl border border-[#C9A227]/35 bg-gradient-to-r from-[#071326] via-[#132B52] to-[#071326] p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E2C15A]">
                  Student Portal Access
                </p>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-white sm:text-3xl">
                  Ready to Step Onto the JUWA Stage?
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Create a student demo account or log in to preview cohort
                  onboarding, track selection, and academy resources.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAuth("login")}
                  className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#E2C15A] hover:text-[#E2C15A]"
                >
                  Student Log In
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth("register")}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E2C15A] px-6 py-3 text-sm font-semibold text-[#071326] shadow-md transition hover:brightness-105"
                >
                  Register Now
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-[#FAF9F6] py-20 text-[#071326] sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A68216]">
              Admissions & Concierge
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#071326] sm:text-5xl">
              Speak With Our Academy Team
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Unsure which cohort or private fellowship fits your upcoming
              keynote or leadership goals? Send us a note for a complimentary
              curriculum recommendation.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071326] text-[#E2C15A]">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Admissions Email
                  </p>
                  <p className="text-sm font-semibold text-[#071326]">
                    {contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071326] text-[#E2C15A]">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Concierge Line
                  </p>
                  <p className="text-sm font-semibold text-[#071326]">
                    {contact.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071326] text-[#E2C15A]">
                  <MapPinIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Global Campus
                  </p>
                  <p className="text-sm font-semibold text-[#071326]">
                    {contact.campusNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              {contactSubmitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#071326] text-[#E2C15A]">
                    <CheckIcon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-serif text-3xl font-semibold text-[#071326]">
                    Inquiry Received (Demo)
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                    Thank you for reaching out to JUWA SPEAKING. In a live
                    environment, an admissions advisor would reply within one
                    business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSubmitted(false)}
                    className="mt-6 rounded-full border border-[#071326]/20 px-6 py-2.5 text-sm font-semibold text-[#071326] transition hover:border-[#C9A227]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071326] outline-none transition focus:border-[#C9A227] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                      >
                        Work or Personal Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071326] outline-none transition focus:border-[#C9A227] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Program of Interest
                    </label>
                    <select
                      id="contact-interest"
                      value={contactInterest}
                      onChange={(e) => setContactInterest(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071326] outline-none transition focus:border-[#C9A227] focus:bg-white"
                    >
                      <option value="Foundations of Vocal Command">
                        Foundations of Vocal Command
                      </option>
                      <option value="Executive & Keynote Mastery">
                        Executive & Keynote Mastery
                      </option>
                      <option value="Private Rhetoric Fellowship">
                        Private Rhetoric Fellowship
                      </option>
                      <option value="Corporate Team Training">
                        Corporate Team Training
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600"
                    >
                      Your Speaking Goals
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Tell us about your upcoming talks, leadership role, or areas you'd like to strengthen..."
                      className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#071326] outline-none transition focus:border-[#C9A227] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#071326] py-3.5 text-sm font-semibold text-[#E2C15A] transition hover:bg-[#132B52]"
                  >
                    Request Curriculum Consultation
                    <ArrowRightIcon className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#C9A227]/20 bg-[#050E1D] py-14 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A227]/40 bg-[#0B1D3A] text-[#E2C15A]">
                  <MicIcon className="h-5 w-5" />
                </div>
                <span className="font-serif text-xl font-semibold tracking-wider text-white">
                  JUWA <span className="text-[#E2C15A]">SPEAKING</span>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                An online public speaking academy dedicated to helping modern
                leaders find their voice and master every stage.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E2C15A]">
                Academy
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#courses" className="hover:text-white">
                    Signature Courses
                  </a>
                </li>
                <li>
                  <a href="#programs" className="hover:text-white">
                    Training Programs
                  </a>
                </li>
                <li>
                  <a href="#why-us" className="hover:text-white">
                    Why JUWA SPEAKING
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-white">
                    Alumni Stories
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E2C15A]">
                The Rhetoric Dispatch
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Weekly speaking prompts and stage insights (front-end demo).
              </p>
              {newsletterDone ? (
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E2C15A]">
                  <CheckIcon className="h-4 w-4" />
                  Subscribed to demo dispatch!
                </p>
              ) : (
                <form onSubmit={handleNewsletter} className="mt-4 flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    aria-label="Newsletter email address"
                    className="w-full rounded-full border border-white/15 bg-[#0B1D3A] px-4 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#C9A227]"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[#C9A227] px-4 py-2 text-xs font-semibold text-[#071326] transition hover:bg-[#E2C15A]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 JUWA SPEAKING. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <p>Front-end educational showcase demo · Sample data only</p>
              <Link
                href="/admin/login"
                className="text-slate-400 underline-offset-4 transition hover:text-[#E2C15A] hover:underline"
              >
                Admin Portal
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
