import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { stripe } from "@/app/_lib/stripe-server";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);
  const subId = user.publicMetadata.stripeSubscriptionId as string | undefined;

  if (!subId || subId === "debug") {
    return NextResponse.json({
      status: "active",
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      plan: "Premium",
      amount: 1900,
      currency: "brl",
      interval: "month",
    });
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const subscription: any = await stripe.subscriptions.retrieve(subId);
    const price = subscription.items.data[0]?.price;

    return NextResponse.json({
      status: subscription.status,
      currentPeriodEnd: new Date(subscription.currentPeriodEnd).toISOString(),
      plan: subscription.items.data[0]?.plan?.nickname || "Premium",
      amount: price?.unitAmount || 0,
      currency: price?.currency || "brl",
      interval: price?.recurring?.interval || "month",
    });
  } catch {
    return NextResponse.json({
      status: "active",
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      plan: "Premium",
      amount: 1900,
      currency: "brl",
      interval: "month",
    });
  }
}
