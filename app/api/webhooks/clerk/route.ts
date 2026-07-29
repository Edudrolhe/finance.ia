import { NextRequest, NextResponse } from "next/server";
import { Webhook } from "svix";
import { notifyLogin } from "@/app/_lib/notify";

export async function POST(req: NextRequest) {
  const CLERK_WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;
  if (!CLERK_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "CLERK_WEBHOOK_SECRET not set" }, { status: 500 });
  }

  const payload = await req.text();
  const headerPayload = req.headers;
  const svixId = headerPayload.get("svix-id");
  const svixTimestamp = headerPayload.get("svix-timestamp");
  const svixSignature = headerPayload.get("svix-signature");

  if (!svixId || !svixTimestamp || !svixSignature) {
    return NextResponse.json({ error: "Missing svix headers" }, { status: 400 });
  }

  let event: { type: string; data: Record<string, unknown> };
  try {
    const wh = new Webhook(CLERK_WEBHOOK_SECRET);
    event = wh.verify(payload, {
      "svix-id": svixId,
      "svix-timestamp": svixTimestamp,
      "svix-signature": svixSignature,
    }) as { type: string; data: Record<string, unknown> };
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "session.created") {
    const data = event.data as Record<string, unknown>;
    const userId = data.user_id as string;
    const user = data.user as Record<string, unknown> | undefined;
    const emails = user?.email_addresses as Array<{ email_address: string }> | undefined;
    const email = emails?.[0]?.email_address || "desconhecido";
    await notifyLogin(userId, email);
  }

  return NextResponse.json({ received: true });
}
