import { NextResponse, type NextRequest } from "next/server";
import {
  checkLoginRateLimit,
  clearLoginFailures,
  recordLoginFailure,
  SESSION_COOKIE_NAME,
  signSessionToken,
} from "@/lib/auth";
import { authenticateAdminOrOwner } from "@/lib/adminStore";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local";
    const rateKey = `${ip}:${email}`;
    const rateCheck = checkLoginRateLimit(rateKey);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Try again in ${rateCheck.retryAfterSeconds ?? 60} seconds.`,
        },
        { status: 429 }
      );
    }

    const user = await authenticateAdminOrOwner(email, password);
    if (!user) {
      recordLoginFailure(rateKey);
      return NextResponse.json(
        { error: "Invalid email or password, or account is disabled." },
        { status: 401 }
      );
    }

    clearLoginFailures(rateKey);
    const { token, exp } = signSessionToken(user);

    const response = NextResponse.json({
      user: {
        userId: user.userId,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      expires: new Date(exp),
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid login request." },
      { status: 400 }
    );
  }
}
