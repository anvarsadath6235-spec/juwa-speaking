import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { requireAdminSession } from "@/lib/adminStore";
import {
  getSiteContent,
  saveSiteContent,
  type VideoItem,
} from "@/lib/contentStore";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ videos: await (await getSiteContent()).videos });
}

export async function POST(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<VideoItem>;
    if (!body.title?.trim() || !body.url?.trim()) {
      return NextResponse.json(
        { error: "Video title and URL are required." },
        { status: 400 }
      );
    }

    const content = await getSiteContent();
    const newVideo: VideoItem = {
      id: `vid-${crypto.randomUUID().slice(0, 8)}`,
      title: body.title.trim(),
      description: body.description?.trim() || "",
      url: body.url.trim(),
      duration: body.duration?.trim() || "05:00",
      courseTitle: body.courseTitle?.trim() || "General Academy",
      published: body.published ?? true,
    };

    content.videos.unshift(newVideo);
    saveSiteContent(content);
    revalidatePath("/");
    return NextResponse.json({ video: newVideo }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to add video." },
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
    const body = (await request.json()) as Partial<VideoItem>;
    if (!body.id) {
      return NextResponse.json(
        { error: "Video id is required." },
        { status: 400 }
      );
    }

    const content = await getSiteContent();
    const idx = content.videos.findIndex((v) => v.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Video not found." }, { status: 404 });
    }

    content.videos[idx] = {
      ...content.videos[idx],
      ...body,
      id: content.videos[idx].id,
    };

    saveSiteContent(content);
    revalidatePath("/");
    return NextResponse.json({ video: content.videos[idx] });
  } catch {
    return NextResponse.json(
      { error: "Failed to update video." },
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
      { error: "Video id is required." },
      { status: 400 }
    );
  }

  const content = await getSiteContent();
  const nextVideos = content.videos.filter((v) => v.id !== id);
  if (nextVideos.length === content.videos.length) {
    return NextResponse.json({ error: "Video not found." }, { status: 404 });
  }

  content.videos = nextVideos;
  saveSiteContent(content);
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
