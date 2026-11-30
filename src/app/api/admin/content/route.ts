import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { requireAdminSession } from "@/lib/adminStore";
import {
  getSiteContent,
  saveSiteContent,
  type SiteContent,
} from "@/lib/contentStore";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ content: await getSiteContent() });
}

export async function PUT(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<SiteContent>;
    const current = await getSiteContent();

    const updated: SiteContent = {
      ...current,
      hero: body.hero ?? current.hero,
      contact: body.contact ?? current.contact,
      programs: body.programs ?? current.programs,
      advantages: body.advantages ?? current.advantages,
      testimonials: body.testimonials ?? current.testimonials,
    };

    saveSiteContent(updated);
    revalidatePath("/");
    return NextResponse.json({ content: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to update website content." },
      { status: 400 }
    );
  }
}
