import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import type { Course } from "@/data/academyData";
import { requireAdminSession } from "@/lib/adminStore";
import { getSiteContent, saveSiteContent } from "@/lib/contentStore";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ courses: await (await getSiteContent()).courses });
}

export async function POST(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Course>;
    if (!body.title?.trim() || !body.instructor?.trim() || !body.price?.trim()) {
      return NextResponse.json(
        { error: "Course title, instructor, and price are required." },
        { status: 400 }
      );
    }

    const content = await getSiteContent();
    const newCourse: Course = {
      id: `course-${crypto.randomUUID().slice(0, 8)}`,
      title: body.title.trim(),
      category: body.category ?? "Executive",
      level: body.level ?? "Intermediate",
      duration: body.duration?.trim() || "4 Weeks",
      lessons: Number(body.lessons) || 12,
      format: body.format?.trim() || "Live Cohort",
      instructor: body.instructor.trim(),
      rating: body.rating?.trim() || "4.9",
      students: body.students?.trim() || "0",
      price: body.price.trim(),
      summary: body.summary?.trim() || "",
      highlights: Array.isArray(body.highlights) ? body.highlights : [],
    };

    content.courses.unshift(newCourse);
    saveSiteContent(content);
    revalidatePath("/");
    return NextResponse.json({ course: newCourse }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create course." },
      { status: 400 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Course>;
    if (!body.id) {
      return NextResponse.json(
        { error: "Course id is required." },
        { status: 400 }
      );
    }

    const content = await getSiteContent();
    const idx = content.courses.findIndex((c) => c.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    content.courses[idx] = {
      ...content.courses[idx],
      ...body,
      id: content.courses[idx].id,
      lessons:
        body.lessons !== undefined
          ? Number(body.lessons)
          : content.courses[idx].lessons,
    };

    saveSiteContent(content);
    revalidatePath("/");
    return NextResponse.json({ course: content.courses[idx] });
  } catch {
    return NextResponse.json(
      { error: "Failed to update course." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { error: "Course id is required." },
      { status: 400 }
    );
  }

  const content = await getSiteContent();
  const nextCourses = content.courses.filter((c) => c.id !== id);
  if (nextCourses.length === content.courses.length) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }

  content.courses = nextCourses;
  saveSiteContent(content);
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
