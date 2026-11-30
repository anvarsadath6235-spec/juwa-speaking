"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowRightIcon,
  EyeIcon,
  EyeOffIcon,
  MicIcon,
  ShieldCheckIcon,
} from "@/components/Icons";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-[#071326] px-4 py-12 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-[#C9A227]/10 blur-[120px]"
      />

      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#C9A227]/35 bg-[#0B1D3A] shadow-2xl shadow-black/60">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#A68216] via-[#E2C15A] to-[#A68216]" />

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A227]/45 bg-[#071326] text-[#E2C15A]">
              <MicIcon className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-xl font-semibold tracking-wider text-white">
                JUWA <span className="text-[#E2C15A]">SPEAKING</span>
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Admin & Owner Portal
              </p>
            </div>
          </div>

          <div className="mt-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A227]/30 bg-[#C9A227]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E2C15A]">
              <ShieldCheckIcon className="h-3.5 w-3.5" />
              Restricted Access
            </span>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-white">
              Admin Sign In
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Sign in with your Owner or authorized Admin credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@juwaspeaking.com"
                className="w-full rounded-xl border border-white/15 bg-[#071326] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#C9A227]"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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

            {error && (
              <p className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C9A227] to-[#E2C15A] py-3 text-sm font-semibold text-[#071326] shadow-lg shadow-[#C9A227]/20 transition hover:brightness-105 disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Sign In to Admin Panel"}
              <ArrowRightIcon className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-4 text-center">
            <Link
              href="/"
              className="text-xs font-medium text-slate-400 transition hover:text-[#E2C15A]"
            >
              ← Return to JUWA SPEAKING Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
