import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getClientIp,
  jsonError,
  rateLimited,
  requireAdmin,
  requireSameOrigin,
  serverError,
} from "@/lib/api";
import { ensureDatabase, getSql, toInquiry } from "@/lib/db";
import { consumeRateLimit } from "@/lib/rateLimit";

const CONTACT_LIMIT = 5;
const CONTACT_WINDOW_SECONDS = 60 * 60;
const MIN_SUBMIT_MS = 1500;

const SUCCESS_MESSAGE =
  "Inquiry received successfully. Our team will contact you shortly at info@gsvista.com.";

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().max(254).email("A valid email is required"),
  phone: z.string().trim().max(40).default(""),
  organization: z.string().trim().max(160).default(""),
  inquiryType: z.string().trim().max(80).default("General"),
  message: z.string().trim().min(1, "Message is required").max(5000),
  budget: z.string().trim().max(80).default(""),
  // Honeypot: hidden from people, commonly filled by bots.
  website: z.string().max(200).optional().default(""),
  // Client timestamp used to reject near-instant automated submissions.
  startedAt: z.number().int().nonnegative().optional(),
});

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    await ensureDatabase();
    const rows = await getSql().unsafe(
      "SELECT * FROM gsvista_inquiries ORDER BY created_at DESC",
    );
    return NextResponse.json({ success: true, items: rows.map(toInquiry) });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const limit = await consumeRateLimit(
      `contact:${ip}`,
      CONTACT_LIMIT,
      CONTACT_WINDOW_SECONDS,
    );
    if (!limit.allowed) return rateLimited(limit.retryAfterSeconds);

    const parsed = inquirySchema.safeParse(await req.json());
    if (!parsed.success) {
      return jsonError(parsed.error.issues[0]?.message || "Invalid inquiry");
    }

    const inquiry = parsed.data;

    // Silently accept obvious bot submissions without storing them.
    const submittedTooFast =
      typeof inquiry.startedAt === "number" &&
      Date.now() - inquiry.startedAt < MIN_SUBMIT_MS;
    if (inquiry.website || submittedTooFast) {
      return NextResponse.json({ success: true, message: SUCCESS_MESSAGE });
    }

    await ensureDatabase();
    await getSql().unsafe(
      `INSERT INTO gsvista_inquiries
        (id, name, email, phone, organization, inquiry_type, message, budget, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'new')`,
      [
        `inq-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        inquiry.name,
        inquiry.email,
        inquiry.phone,
        inquiry.organization,
        inquiry.inquiryType,
        inquiry.message,
        inquiry.budget,
      ],
    );

    return NextResponse.json({ success: true, message: SUCCESS_MESSAGE });
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(req: NextRequest) {
  const crossOrigin = requireSameOrigin(req);
  if (crossOrigin) return crossOrigin;

  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await req.json();
    const status = z
      .enum(["new", "reviewed", "contracted"])
      .safeParse(body?.status);
    if (!body?.id || !status.success)
      return jsonError("Missing id or invalid status");

    await ensureDatabase();
    await getSql().unsafe(
      "UPDATE gsvista_inquiries SET status = $1 WHERE id = $2",
      [status.data, body.id],
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    return serverError(error);
  }
}
