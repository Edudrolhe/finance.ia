import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { stripe } from "@/app/_lib/stripe-server";

export async function POST() {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);
  const subId = user.publicMetadata?.stripeSubscriptionId as string | undefined;

  if (!subId || subId === "debug") {
    await clerk.users.updateUserMetadata(userId, {
      publicMetadata: {
        subscriptionPlan: null,
        stripeSubscriptionId: null,
        stripeCustomerId: null,
      },
    });
    return NextResponse.json({ success: true, message: "Assinatura cancelada" });
  }

  await stripe.subscriptions.cancel(subId);

  await clerk.users.updateUserMetadata(userId, {
    publicMetadata: { subscriptionPlan: null, stripeSubscriptionId: null, stripeCustomerId: null },
  });

  return NextResponse.json({ success: true, message: "Assinatura cancelada" });
}
