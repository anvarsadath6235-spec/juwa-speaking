"use client";

import { useState } from "react";
import { MenuIcon, MicIcon, XIcon } from "./Icons";

export type AuthMode = "login" | "register";

export interface DemoStudent {
  name: string;
  email: string;
  track?: string;
}

interface NavbarProps {
  student: DemoStudent | null;
  onOpenAuth: (mode: AuthMode) => void;
  onSignOut: () => void;
}

const NAV_LINKS = [
  { label: "Courses", href: "#courses" },
  { label: "Programs", href: "#programs" },
  { label: "Why Us", href: "#why-us" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({
  student,
  onOpenAuth,
  onSignOut,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#C9A227]/20 bg-[#071326]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A227]/45 bg-gradient-to-br from-[#132B52] to-[#071326] text-[#E2C15A] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <MicIcon className="h-5 w-5" />
          </div>
          <div>
            <span className="font-serif text-xl font-semibold tracking-wider text-white">
              JUWA <span className="text-[#E2C15A]">SPEAKING</span>
            </span>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-300/80">
              Public Speaking Academy
            </p>
          </div>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-200 transition-colors hover:text-[#E2C15A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {student ? (
            <div className="flex items-center gap-3 rounded-full border border-[#C9A227]/35 bg-[#0B1D3A] py-1.5 pl-3.5 pr-2">
              <span className="text-xs font-medium text-[#F3DC92]">
                Welcome, {student.name.split(" ")[0]}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white transition hover:bg-white/20"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth("login")}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-200 transition hover:text-[#E2C15A]"
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth("register")}
                className="rounded-full bg-gradient-to-r from-[#C9A227] to-[#E2C15A] px-5 py-2 text-sm font-semibold text-[#071326] shadow-md shadow-[#C9A227]/20 transition hover:brightness-105"
              >
                Register
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-slate-200 transition hover:border-[#C9A227]/50 hover:text-[#E2C15A] md:hidden"
        >
          {mobileOpen ? (
            <XIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#071326] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-[#E2C15A]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
              {student ? (
                <div className="flex items-center justify-between rounded-xl border border-[#C9A227]/30 bg-[#0B1D3A] px-3.5 py-2.5">
                  <span className="text-sm font-medium text-[#F3DC92]">
                    Signed in as {student.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onSignOut();
                      setMobileOpen(false);
                    }}
                    className="text-xs font-semibold text-white underline"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenAuth("login");
                      setMobileOpen(false);
                    }}
                    className="w-full rounded-full border border-white/20 py-2.5 text-sm font-medium text-white transition hover:border-[#C9A227]"
                  >
                    Student Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenAuth("register");
                      setMobileOpen(false);
                    }}
                    className="w-full rounded-full bg-gradient-to-r from-[#C9A227] to-[#E2C15A] py-2.5 text-sm font-semibold text-[#071326]"
                  >
                    Create Student Account
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
