"use client";

import { useState } from "react";
import type { SiteContent } from "@/lib/contentStore";
import AuthModal from "./AuthModal";
import CourseShowcase from "./CourseShowcase";
import HeroSection from "./HeroSection";
import { CheckIcon, XIcon } from "./Icons";
import Navbar, { type AuthMode, type DemoStudent } from "./Navbar";
import ProgramsAndWhyUs from "./ProgramsAndWhyUs";
import TestimonialsAndContact from "./TestimonialsAndContact";

interface JuwaAcademyAppProps {
  siteContent: SiteContent;
}

export default function JuwaAcademyApp({ siteContent }: JuwaAcademyAppProps) {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("register");
  const [student, setStudent] = useState<DemoStudent | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function handleOpenAuth(mode: AuthMode) {
    setAuthMode(mode);
    setAuthOpen(true);
  }

  function handleAuthSuccess(loggedInStudent: DemoStudent) {
    setStudent(loggedInStudent);
    setAuthOpen(false);
    setToastMessage(
      loggedInStudent.track
        ? `Welcome to JUWA SPEAKING, ${loggedInStudent.name}! Demo seat reserved for ${loggedInStudent.track}.`
        : `Welcome back, ${loggedInStudent.name}! Signed into the student demo portal.`
    );
  }

  function handleSignOut() {
    setStudent(null);
    setToastMessage("Signed out of the student demo portal.");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        student={student}
        onOpenAuth={handleOpenAuth}
        onSignOut={handleSignOut}
      />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border border-[#C9A227]/50 bg-[#0B1D3A] p-4 text-sm text-white shadow-2xl shadow-black/50"
        >
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#C9A227] text-[#071326]">
            <CheckIcon className="h-4 w-4" />
          </div>
          <p className="flex-1 text-xs leading-relaxed text-slate-100">
            {toastMessage}
          </p>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Dismiss notification"
            className="text-slate-400 hover:text-white"
          >
            <XIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      <main className="flex-1">
        <HeroSection hero={siteContent.hero} onOpenAuth={handleOpenAuth} />
        <CourseShowcase
          courses={siteContent.courses}
          onOpenAuth={handleOpenAuth}
        />
        <ProgramsAndWhyUs onOpenAuth={handleOpenAuth} />
        <TestimonialsAndContact
          contact={siteContent.contact}
          onOpenAuth={handleOpenAuth}
        />
      </main>

      <AuthModal
        isOpen={authOpen}
        mode={authMode}
        onModeChange={setAuthMode}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
