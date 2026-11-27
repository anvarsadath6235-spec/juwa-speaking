"use client";

import { useState, type FormEvent } from "react";
import {
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  ShieldCheckIcon,
  XIcon,
} from "./Icons";
import type { AuthMode, DemoStudent } from "./Navbar";

interface AuthModalProps {
  isOpen: boolean;
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onClose: () => void;
  onSuccess: (student: DemoStudent) => void;
}

export default function AuthModal({
  isOpen,
  mode,
  onModeChange,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [track, setTrack] = useState("Executive & Keynote Mastery");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (mode === "register" && !name.trim()) {
      setError("Please enter your full name to register.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const displayName =
      mode === "register"
        ? name.trim()
        : email.split("@")[0].replace(/[._-]/g, " ");

    onSuccess({
      name: displayName.replace(/\b\w/g, (c) => c.toUpperCase()),
      email: email.trim(),
      track: mode === "register" ? track : undefined,
    });

    setName("");
    setPassword("");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040B16]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#C9A227]/35 bg-[#0B1D3A] shadow-2xl shadow-black/60">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#A68216] via-[#E2C15A] to-[#A68216]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-5 rounded-full p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          <XIcon className="h-5 w-5" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A227]/30 bg-[#C9A227]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E2C15A]">
              <ShieldCheckIcon className="h-3.5 w-3.5" />
              Student Portal Demo
            </span>
            <h2
              id="auth-modal-title"
              className="mt-3 font-serif text-3xl font-semibold text-white"
            >
              {mode === "login" ? "Welcome Back" : "Begin Your Journey"}
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              {mode === "login"
                ? "Sign in to access your JUWA SPEAKING cohort & feedback."
                : "Create a student account to preview our academy portal."}
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-[#071326] p-1">
            <button
              type="button"
              onClick={() => {
                setError("");
                onModeChange("login");
              }}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                mode === "login"
                  ? "bg-[#C9A227] text-[#071326]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Log In
            </button>
            <button
              type="button"
              onClick={() => {
                setError("");
                onModeChange("register");
              }}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                mode === "register"
                  ? "bg-[#C9A227] text-[#071326]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label
                  htmlFor="auth-name"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Full Name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amara Johnson"
                  className="w-full rounded-xl border border-white/15 bg-[#071326] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#C9A227]"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-white/15 bg-[#071326] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-xl border border-white/15 bg-[#071326] py-2.5 pl-4 pr-11 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#C9A227]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? (
                    <EyeOffIcon className="h-4 w-4" />
                  ) : (
                    <EyeIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <div>
                <label
                  htmlFor="auth-track"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
                >
                  Primary Training Goal
                </label>
                <select
                  id="auth-track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#071326] px-4 py-2.5 text-sm text-white outline-none transition focus:border-[#C9A227]"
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
                </select>
              </div>
            )}

            {error && (
              <p className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E2C15A] py-3 text-sm font-semibold text-[#071326] shadow-lg shadow-[#C9A227]/20 transition hover:brightness-105"
            >
              <CheckIcon className="h-4 w-4" />
              {mode === "login"
                ? "Sign In to Demo Portal"
                : "Complete Demo Registration"}
            </button>
          </form>

          <p className="mt-4 text-center text-[11px] text-slate-400">
            Front-end UI demo only — no data is stored or sent to a server.
          </p>
        </div>
      </div>
    </div>
  );
}
