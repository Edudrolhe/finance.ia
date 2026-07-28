import { stripe } from "@/app/_lib/stripe-server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const userId = session.metadata?.userId;

    if (userId) {
      const { clerkClient } = await import("@clerk/nextjs/server");
      const clerk = await clerkClient();
      const subscriptionId = session.subscription;
      const customerId = session.customer;
      await clerk.users.updateUserMetadata(userId, {
        publicMetadata: {
          subscriptionPlan: "premium",
          stripeSubscriptionId: subscriptionId,
          stripeCustomerId: customerId,
        },
      });
    }
  }

  return NextResponse.json({ received: true });
}
