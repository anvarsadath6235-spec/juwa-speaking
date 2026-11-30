"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenIcon,
  CheckIcon,
  MenuIcon,
  MicIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
  VideoIcon,
  XIcon,
} from "@/components/Icons";
import type { Course } from "@/data/academyData";
import type { PublicAdminUser } from "@/lib/adminStore";
import type { UserRole } from "@/lib/auth";
import type { SiteContent, VideoItem } from "@/lib/contentStore";

type AdminTab = "overview" | "content" | "courses" | "videos" | "admins";

interface AdminDashboardProps {
  currentUser: {
    userId: string;
    email: string;
    name: string;
    role: UserRole;
  };
  initialContent: SiteContent;
  initialAdmins: PublicAdminUser[];
  maxAdmins: number;
}

export default function AdminDashboard({
  currentUser,
  initialContent,
  initialAdmins,
  maxAdmins,
}: AdminDashboardProps) {
  const router = useRouter();
  const isOwner = currentUser.role === "OWNER";

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Content state
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [savingContent, setSavingContent] = useState(false);

  // Courses state
  const [courses, setCourses] = useState<Course[]>(initialContent.courses);
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [newCourseCategory, setNewCourseCategory] =
    useState<Course["category"]>("Executive");
  const [newCourseLevel, setNewCourseLevel] =
    useState<Course["level"]>("Intermediate");
  const [newCourseDuration, setNewCourseDuration] = useState("4 Weeks");
  const [newCourseLessons, setNewCourseLessons] = useState(12);
  const [newCourseInstructor, setNewCourseInstructor] = useState("");
  const [newCoursePrice, setNewCoursePrice] = useState("$390");
  const [newCourseSummary, setNewCourseSummary] = useState("");

  // Videos state
  const [videos, setVideos] = useState<VideoItem[]>(initialContent.videos);
  const [newVideoTitle, setNewVideoTitle] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newVideoDuration, setNewVideoDuration] = useState("06:00");
  const [newVideoCourse, setNewVideoCourse] = useState("");
  const [newVideoDesc, setNewVideoDesc] = useState("");

  // Owner-only Admin accounts state
  const [admins, setAdmins] = useState<PublicAdminUser[]>(initialAdmins);
  const [adminName, setAdminName] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [resetPasswordId, setResetPasswordId] = useState<string | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState("");

  function notify(type: "success" | "error", text: string) {
    setStatusMessage({ type, text });
  }

  async function handleSignOut() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  async function handleSaveContent(e: FormEvent) {
    e.preventDefault();
    setSavingContent(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          hero: content.hero,
          contact: content.contact,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        notify("error", data.error || "Failed to save content.");
      } else {
        notify("success", "Website content updated successfully.");
      }
    } catch {
      notify("error", "Network error while saving content.");
    } finally {
      setSavingContent(false);
    }
  }

  async function handleAddCourse(e: FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newCourseTitle,
          category: newCourseCategory,
          level: newCourseLevel,
          duration: newCourseDuration,
          lessons: newCourseLessons,
          instructor: newCourseInstructor,
          price: newCoursePrice,
          summary: newCourseSummary,
          highlights: [
            "Live interactive cohort practice",
            "Personalized faculty feedback",
          ],
        }),
      });
      const data = (await res.json()) as { course?: Course; error?: string };
      if (!res.ok || !data.course) {
        notify("error", data.error || "Could not add course.");
        return;
      }
      setCourses((prev) => [data.course!, ...prev]);
      setNewCourseTitle("");
      setNewCourseInstructor("");
      setNewCourseSummary("");
      notify("success", `Course "${data.course.title}" added.`);
    } catch {
      notify("error", "Network error while adding course.");
    }
  }

  async function handleDeleteCourse(id: string) {
    const res = await fetch(`/api/admin/courses?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
      notify("success", "Course removed.");
    } else {
      notify("error", "Failed to remove course.");
    }
  }

  async function handleAddVideo(e: FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newVideoTitle,
          url: newVideoUrl,
          duration: newVideoDuration,
          courseTitle: newVideoCourse || "General Academy",
          description: newVideoDesc,
          published: true,
        }),
      });
      const data = (await res.json()) as { video?: VideoItem; error?: string };
      if (!res.ok || !data.video) {
        notify("error", data.error || "Could not add video.");
        return;
      }
      setVideos((prev) => [data.video!, ...prev]);
      setNewVideoTitle("");
      setNewVideoUrl("");
      setNewVideoCourse("");
      setNewVideoDesc("");
      notify("success", `Video "${data.video.title}" added.`);
    } catch {
      notify("error", "Network error while adding video.");
    }
  }

  async function handleToggleVideo(video: VideoItem) {
    const res = await fetch("/api/admin/videos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: video.id, published: !video.published }),
    });
    if (res.ok) {
      setVideos((prev) =>
        prev.map((v) =>
          v.id === video.id ? { ...v, published: !v.published } : v
        )
      );
      notify(
        "success",
        `Video "${video.title}" is now ${!video.published ? "published" : "hidden"}.`
      );
    }
  }

  async function handleDeleteVideo(id: string) {
    const res = await fetch(`/api/admin/videos?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setVideos((prev) => prev.filter((v) => v.id !== id));
      notify("success", "Video deleted.");
    }
  }

  async function handleCreateAdmin(e: FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: adminName,
          email: adminEmail,
          password: adminPassword,
        }),
      });
      const data = (await res.json()) as {
        admin?: PublicAdminUser;
        error?: string;
      };
      if (!res.ok || !data.admin) {
        notify("error", data.error || "Could not create Admin account.");
        return;
      }
      setAdmins((prev) => [...prev, data.admin!]);
      setAdminName("");
      setAdminEmail("");
      setAdminPassword("");
      notify("success", `Admin account created for ${data.admin.email}.`);
    } catch {
      notify("error", "Network error while creating Admin account.");
    }
  }

  async function handleToggleAdminActive(admin: PublicAdminUser) {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: admin.id, active: !admin.active }),
    });
    const data = (await res.json()) as {
      admin?: PublicAdminUser;
      error?: string;
    };
    if (res.ok && data.admin) {
      setAdmins((prev) =>
        prev.map((a) => (a.id === admin.id ? data.admin! : a))
      );
      notify(
        "success",
        `${admin.name} is now ${data.admin.active ? "Active" : "Suspended"}.`
      );
    } else {
      notify("error", data.error || "Failed to update Admin.");
    }
  }

  async function handleResetAdminPassword(id: string) {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, password: resetPasswordValue }),
    });
    const data = (await res.json()) as { error?: string };
    if (res.ok) {
      setResetPasswordId(null);
      setResetPasswordValue("");
      notify("success", "Admin password updated.");
    } else {
      notify("error", data.error || "Could not reset password.");
    }
  }

  async function handleDeleteAdmin(id: string) {
    const res = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setAdmins((prev) => prev.filter((a) => a.id !== id));
      notify("success", "Admin account deleted.");
    } else {
      notify("error", "Failed to delete Admin account.");
    }
  }

  const navItems: {
    id: AdminTab;
    label: string;
    icon: typeof SparklesIcon;
    ownerOnly?: boolean;
  }[] = [
    { id: "overview", label: "Overview", icon: SparklesIcon },
    { id: "content", label: "Website Content", icon: MicIcon },
    { id: "courses", label: "Courses", icon: BookOpenIcon },
    { id: "videos", label: "Videos", icon: VideoIcon },
    {
      id: "admins",
      label: "Admin Accounts",
      icon: UsersIcon,
      ownerOnly: true,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] text-[#071326]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-68 flex-col justify-between border-r border-[#C9A227]/20 bg-[#071326] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9A227]/45 bg-[#0B1D3A] text-[#E2C15A]">
                <MicIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold tracking-wider">
                  JUWA <span className="text-[#E2C15A]">ADMIN</span>
                </p>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">
                  {isOwner ? "Owner Control" : "Admin Access"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
              className="rounded-lg p-1 text-slate-400 hover:text-white lg:hidden"
            >
              <XIcon className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-1 p-4">
            {navItems
              .filter((item) => !item.ownerOnly || isOwner)
              .map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-gradient-to-r from-[#C9A227] to-[#E2C15A] text-[#071326] shadow-sm"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-4">
          <div className="rounded-xl border border-white/10 bg-[#0B1D3A] p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-xs font-semibold text-white">
                {currentUser.name}
              </p>
              <span className="rounded-full bg-[#C9A227]/20 px-2 py-0.5 text-[10px] font-bold text-[#E2C15A]">
                {currentUser.role}
              </span>
            </div>
            <p className="mt-0.5 truncate text-[11px] text-slate-400">
              {currentUser.email}
            </p>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            <Link
              href="/"
              className="rounded-full border border-white/15 py-2 text-center text-xs font-semibold text-slate-200 transition hover:border-[#C9A227] hover:text-[#E2C15A]"
            >
              View Public Website
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="rounded-full bg-white/10 py-2 text-xs font-semibold text-white transition hover:bg-rose-500/20 hover:text-rose-200"
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3.5 backdrop-blur sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="rounded-lg border border-slate-200 p-2 text-[#071326] lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-serif text-xl font-semibold text-[#071326] sm:text-2xl">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-slate-500">
                JUWA SPEAKING Management Console
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A227]/40 bg-[#FAF9F6] px-3 py-1 text-xs font-semibold text-[#8C6B0E]">
            <ShieldCheckIcon className="h-3.5 w-3.5" />
            {currentUser.role}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {statusMessage && (
            <div
              role="status"
              className={`mb-6 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
                statusMessage.type === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                  : "border-rose-200 bg-rose-50 text-rose-900"
              }`}
            >
              <span>{statusMessage.text}</span>
              <button
                type="button"
                onClick={() => setStatusMessage(null)}
                aria-label="Dismiss"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Active Courses
                  </p>
                  <p className="mt-2 font-serif text-3xl font-bold text-[#071326]">
                    {courses.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Academy Videos
                  </p>
                  <p className="mt-2 font-serif text-3xl font-bold text-[#071326]">
                    {videos.length}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Your Role
                  </p>
                  <p className="mt-2 font-serif text-3xl font-bold text-[#A68216]">
                    {currentUser.role}
                  </p>
                </div>
                {isOwner && (
                  <div className="rounded-2xl border border-[#C9A227]/40 bg-[#071326] p-5 text-white shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E2C15A]">
                      Admin Accounts Used
                    </p>
                    <p className="mt-2 font-serif text-3xl font-bold">
                      {admins.length} / {maxAdmins}
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-serif text-2xl font-semibold text-[#071326]">
                  Quick Management
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Changes saved here automatically update the live JUWA SPEAKING
                  website while keeping its design intact.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("content")}
                    className="rounded-full bg-[#071326] px-5 py-2.5 text-xs font-semibold text-[#E2C15A]"
                  >
                    Edit Hero & Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("courses")}
                    className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-[#071326] hover:border-[#C9A227]"
                  >
                    Manage Courses
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("videos")}
                    className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-semibold text-[#071326] hover:border-[#C9A227]"
                  >
                    Manage Videos
                  </button>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("admins")}
                      className="rounded-full bg-[#C9A227] px-5 py-2.5 text-xs font-semibold text-[#071326]"
                    >
                      Manage 2 Admin Accounts
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* WEBSITE CONTENT TAB */}
          {activeTab === "content" && (
            <form
              onSubmit={handleSaveContent}
              className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#071326]">
                  Hero Section Content
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                      Top Badge
                    </label>
                    <input
                      type="text"
                      value={content.hero.badge}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: { ...content.hero, badge: e.target.value },
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                      Headline (White Part)
                    </label>
                    <input
                      type="text"
                      value={content.hero.headlinePrimary}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: {
                            ...content.hero,
                            headlinePrimary: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                      Headline (Gold Highlight)
                    </label>
                    <input
                      type="text"
                      value={content.hero.headlineHighlight}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: {
                            ...content.hero,
                            headlineHighlight: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                      Graduates Metric
                    </label>
                    <input
                      type="text"
                      value={content.hero.graduatesCount}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          hero: {
                            ...content.hero,
                            graduatesCount: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                    Subheadline
                  </label>
                  <textarea
                    rows={3}
                    value={content.hero.subheadline}
                    onChange={(e) =>
                      setContent({
                        ...content,
                        hero: { ...content.hero, subheadline: e.target.value },
                      })
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h2 className="font-serif text-2xl font-semibold text-[#071326]">
                  Contact Details
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                      Admissions Email
                    </label>
                    <input
                      type="email"
                      value={content.contact.email}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          contact: {
                            ...content.contact,
                            email: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                      Concierge Phone
                    </label>
                    <input
                      type="text"
                      value={content.contact.phone}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          contact: {
                            ...content.contact,
                            phone: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase text-slate-500">
                      Global Campus Note
                    </label>
                    <input
                      type="text"
                      value={content.contact.campusNote}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          contact: {
                            ...content.contact,
                            campusNote: e.target.value,
                          },
                        })
                      }
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingContent}
                className="inline-flex items-center gap-2 rounded-full bg-[#071326] px-6 py-3 text-sm font-semibold text-[#E2C15A] transition hover:bg-[#132B52]"
              >
                <CheckIcon className="h-4 w-4" />
                {savingContent ? "Saving..." : "Save Website Content"}
              </button>
            </form>
          )}

          {/* COURSES TAB */}
          {activeTab === "courses" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddCourse}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-serif text-2xl font-semibold text-[#071326]">
                  Add New Course
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <input
                    type="text"
                    required
                    value={newCourseTitle}
                    onChange={(e) => setNewCourseTitle(e.target.value)}
                    placeholder="Course Title"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <select
                    value={newCourseCategory}
                    onChange={(e) =>
                      setNewCourseCategory(
                        e.target.value as Course["category"]
                      )
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  >
                    <option value="Executive">Executive</option>
                    <option value="Storytelling">Storytelling</option>
                    <option value="Stage & Media">Stage & Media</option>
                    <option value="Confidence">Confidence</option>
                  </select>
                  <select
                    value={newCourseLevel}
                    onChange={(e) =>
                      setNewCourseLevel(e.target.value as Course["level"])
                    }
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Executive">Executive</option>
                  </select>
                  <input
                    type="text"
                    required
                    value={newCourseInstructor}
                    onChange={(e) => setNewCourseInstructor(e.target.value)}
                    placeholder="Instructor Name"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newCoursePrice}
                    onChange={(e) => setNewCoursePrice(e.target.value)}
                    placeholder="Price (e.g. $390)"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newCourseDuration}
                      onChange={(e) => setNewCourseDuration(e.target.value)}
                      placeholder="Duration"
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                    <input
                      type="number"
                      min={1}
                      value={newCourseLessons}
                      onChange={(e) =>
                        setNewCourseLessons(Number(e.target.value))
                      }
                      placeholder="Lessons"
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
                <textarea
                  rows={2}
                  value={newCourseSummary}
                  onChange={(e) => setNewCourseSummary(e.target.value)}
                  placeholder="Short course summary..."
                  className="mt-4 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="mt-4 rounded-full bg-[#071326] px-6 py-2.5 text-sm font-semibold text-[#E2C15A]"
                >
                  + Add Course
                </button>
              </form>

              <div className="grid gap-4 md:grid-cols-2">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#071326] px-2.5 py-0.5 text-[11px] font-semibold text-[#E2C15A]">
                          {course.category}
                        </span>
                        <span className="font-serif text-xl font-bold text-[#071326]">
                          {course.price}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {course.instructor} · {course.duration} ·{" "}
                        {course.lessons} lessons
                      </p>
                      <p className="mt-2 text-sm text-slate-600">
                        {course.summary}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => handleDeleteCourse(course.id)}
                        className="rounded-full border border-rose-200 px-3.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                      >
                        Delete Course
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* VIDEOS TAB */}
          {activeTab === "videos" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddVideo}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="font-serif text-2xl font-semibold text-[#071326]">
                  Add Training Video
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={newVideoTitle}
                    onChange={(e) => setNewVideoTitle(e.target.value)}
                    placeholder="Video Title"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="url"
                    required
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                    placeholder="Video URL (YouTube / Vimeo / MP4)"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newVideoCourse}
                    onChange={(e) => setNewVideoCourse(e.target.value)}
                    placeholder="Linked Course (optional)"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={newVideoDuration}
                    onChange={(e) => setNewVideoDuration(e.target.value)}
                    placeholder="Duration (e.g. 08:30)"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={newVideoDesc}
                  onChange={(e) => setNewVideoDesc(e.target.value)}
                  placeholder="Video description..."
                  className="mt-4 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="mt-4 rounded-full bg-[#071326] px-6 py-2.5 text-sm font-semibold text-[#E2C15A]"
                >
                  + Add Video
                </button>
              </form>

              <div className="grid gap-4 md:grid-cols-2">
                {videos.map((video) => (
                  <div
                    key={video.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            video.published
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {video.published ? "Published" : "Hidden"}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                          {video.duration}
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold">
                        {video.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#A68216]">
                        {video.courseTitle}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">
                        {video.description}
                      </p>
                      <p className="mt-2 truncate text-xs text-slate-400">
                        {video.url}
                      </p>
                    </div>
                    <div className="mt-4 flex justify-end gap-2 border-t border-slate-100 pt-3">
                      <button
                        type="button"
                        onClick={() => handleToggleVideo(video)}
                        className="rounded-full border border-slate-300 px-3.5 py-1 text-xs font-semibold text-[#071326]"
                      >
                        {video.published ? "Hide" : "Publish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteVideo(video.id)}
                        className="rounded-full border border-rose-200 px-3.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OWNER-ONLY ADMIN ACCOUNTS TAB */}
          {activeTab === "admins" && isOwner && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#C9A227]/40 bg-[#071326] p-6 text-white">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-serif text-2xl font-semibold">
                      Authorized Admin Accounts ({admins.length} / {maxAdmins})
                    </h2>
                    <p className="mt-1 text-sm text-slate-300">
                      Only the Owner can create, suspend, reset, or remove Admin
                      logins. Maximum {maxAdmins} Admin accounts are permitted.
                    </p>
                  </div>
                  <span className="rounded-full bg-[#C9A227] px-4 py-1.5 text-xs font-bold text-[#071326]">
                    {maxAdmins - admins.length} Slot(s) Remaining
                  </span>
                </div>
              </div>

              <form
                onSubmit={handleCreateAdmin}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="font-serif text-xl font-semibold text-[#071326]">
                  Create Separate Admin Login
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <input
                    type="text"
                    required
                    disabled={admins.length >= maxAdmins}
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    placeholder="Admin Full Name"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-100"
                  />
                  <input
                    type="email"
                    required
                    disabled={admins.length >= maxAdmins}
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@juwaspeaking.com"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-100"
                  />
                  <input
                    type="password"
                    required
                    minLength={8}
                    disabled={admins.length >= maxAdmins}
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    placeholder="Password (min 8 chars)"
                    className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm disabled:bg-slate-100"
                  />
                </div>
                <button
                  type="submit"
                  disabled={admins.length >= maxAdmins}
                  className="mt-4 rounded-full bg-[#071326] px-6 py-2.5 text-sm font-semibold text-[#E2C15A] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {admins.length >= maxAdmins
                    ? "Maximum 2 Admins Reached"
                    : "+ Authorize New Admin"}
                </button>
              </form>

              <div className="grid gap-4 md:grid-cols-2">
                {admins.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No Admin accounts created yet. You can authorize up to{" "}
                    {maxAdmins} separate Admin accounts above.
                  </p>
                ) : (
                  admins.map((admin) => (
                    <div
                      key={admin.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-serif text-xl font-semibold">
                            {admin.name}
                          </h4>
                          <p className="text-sm text-slate-600">
                            {admin.email}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            admin.active
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {admin.active ? "Active" : "Suspended"}
                        </span>
                      </div>

                      {resetPasswordId === admin.id && (
                        <div className="mt-4 flex gap-2">
                          <input
                            type="password"
                            minLength={8}
                            value={resetPasswordValue}
                            onChange={(e) =>
                              setResetPasswordValue(e.target.value)
                            }
                            placeholder="New password (min 8 chars)"
                            className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleResetAdminPassword(admin.id)}
                            className="rounded-full bg-[#071326] px-3.5 py-1.5 text-xs font-semibold text-[#E2C15A]"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setResetPasswordId(null);
                              setResetPasswordValue("");
                            }}
                            className="text-xs text-slate-500"
                          >
                            Cancel
                          </button>
                        </div>
                      )}

                      <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                        <button
                          type="button"
                          onClick={() => handleToggleAdminActive(admin)}
                          className="rounded-full border border-slate-300 px-3.5 py-1 text-xs font-semibold text-[#071326]"
                        >
                          {admin.active ? "Suspend" : "Activate"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setResetPasswordId(admin.id)}
                          className="rounded-full border border-slate-300 px-3.5 py-1 text-xs font-semibold text-[#071326]"
                        >
                          Reset Password
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteAdmin(admin.id)}
                          className="rounded-full border border-rose-200 px-3.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
