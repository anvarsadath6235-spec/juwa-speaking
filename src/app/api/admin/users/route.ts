import { NextResponse, type NextRequest } from "next/server";
import {
  createAdminAccount,
  deleteAdminAccount,
  listAdminAccounts,
  MAX_ADMIN_ACCOUNTS,
  requireOwnerSession,
  updateAdminAccount,
} from "@/lib/adminStore";

export async function GET() {
  const owner = await requireOwnerSession();
  if (!owner) {
    return NextResponse.json(
      { error: "Forbidden. Owner access required." },
      { status: 403 }
    );
  }
  return NextResponse.json({
    admins: await listAdminAccounts(),
    maxAdmins: MAX_ADMIN_ACCOUNTS,
  });
}

export async function POST(request: NextRequest) {
  const owner = await requireOwnerSession();
  if (!owner) {
    return NextResponse.json(
      { error: "Forbidden. Only the Owner can create Admin accounts." },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      password?: string;
    };
    const result = await createAdminAccount({
      name: body.name ?? "",
      email: body.email ?? "",
      password: body.password ?? "",
    });
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({ admin: result.admin }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create Admin account." },
      { status: 400 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  const owner = await requireOwnerSession();
  if (!owner) {
    return NextResponse.json(
      { error: "Forbidden. Only the Owner can modify Admin accounts." },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      name?: string;
      active?: boolean;
      password?: string;
    };
    if (!body.id) {
      return NextResponse.json(
        { error: "Admin id is required." },
        { status: 400 }
      );
    }

    const result = await updateAdminAccount(body.id, {
      name: body.name,
      active: body.active,
      password: body.password,
    });
    if (!result.ok) {
      return NextResponse.json({ error: result.error }, { status: 400 });
    }
    return NextResponse.json({ admin: result.admin });
  } catch {
    return NextResponse.json(
      { error: "Failed to update Admin account." },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  const owner = await requireOwnerSession();
  if (!owner) {
    return NextResponse.json(
      { error: "Forbidden. Only the Owner can delete Admin accounts." },
      { status: 403 }
    );
  }

  const id = request.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json(
      { error: "Admin id is required." },
      { status: 400 }
    );
  }

  const deleted = deleteAdminAccount(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Admin account not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true });
}
