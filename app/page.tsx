import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 py-2">
      <UserButton
        showName
        appearance={{
          elements: {
            userButtonAvatarBox: "size-10 rounded-full",
            userButtonAvatarImage: "size-10 rounded-full",
          },
        }}
      />
      <h1>Welcome to the Home Page</h1>
    </div>
  );
}
