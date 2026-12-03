import { NextRequest, NextResponse } from "next/server";
import {
  clearAdminCookie,
  isAdmin,
  isCorrectPassword,
  setAdminCookie,
} from "@/lib/auth";
import {
  getClientIp,
  jsonError,
  rateLimited,
  serverError,
} from "@/lib/api";
import { consumeRateLimit } from "@/lib/rateLimit";

const LOGIN_LIMIT = 10;
const LOGIN_WINDOW_SECONDS = 15 * 60;

export async function GET() {
  return NextResponse.json({ success: true, authenticated: await isAdmin() });
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const limit = await consumeRateLimit(
      `auth:${ip}`,
      LOGIN_LIMIT,
      LOGIN_WINDOW_SECONDS,
    );
    if (!limit.allowed) return rateLimited(limit.retryAfterSeconds);

    const body = await req.json();
    if (!isCorrectPassword(body?.password || "")) {
      return jsonError("Incorrect password", 401);
    }
    await setAdminCookie();
    return NextResponse.json({ success: true, authenticated: true });
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE() {
  await clearAdminCookie();
  return NextResponse.json({ success: true, authenticated: false });
}
