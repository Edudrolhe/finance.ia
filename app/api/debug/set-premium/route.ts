import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const clerk = await clerkClient();
  const { data: users } = await clerk.users.getUserList({ limit: 1 });
  const user = users[0];
  if (!user) return NextResponse.json({ error: "No users found" }, { status: 404 });

  await clerk.users.updateUserMetadata(user.id, {
    publicMetadata: {
      subscriptionPlan: "premium",
      stripeSubscriptionId: "debug",
      stripeCustomerId: "debug",
    },
  });

  return NextResponse.json({ success: true, message: "Premium ativado para o primeiro usuário!" });
}
