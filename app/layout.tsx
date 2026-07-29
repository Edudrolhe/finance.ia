import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { shadcn } from "@clerk/ui/themes";

const mulish = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
});

export const metadata: Metadata = {
  title: "Finance IA",
  description: "Plataforma de gestão financeira com IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mulish.variable} dark h-full antialiased`}>
      <body className="flex min-h-full scrollbar-auto flex-col">
        <ClerkProvider
          afterSignOutUrl="/login"
          appearance={{
            theme: shadcn,
            variables: {
              colorBackground: "#0f0f0f",
              colorForeground: "#f2f2f2",
              colorNeutral: "#27272a",
              colorMuted: "#1a1a1a",
              colorMutedForeground: "#a1a1aa",
              colorInput: "#1a1a1a",
              colorInputForeground: "#f2f2f2",
              colorDanger: "#dc2626",
              colorSuccess: "#16a34a",
              colorWarning: "#d97706",
            },
            elements: {
              userButtonPopoverCard: { background: "#0f0f0f", border: "1px solid #27272a" },
              userButtonPopoverActionButton: {
                color: "#f2f2f2",
                "&:hover": { background: "#1a1a1a" },
              },
              userButtonPopoverActionButtonIcon: { color: "#a1a1aa" },
              userButtonPopoverFooter: { background: "#0f0f0f", borderTop: "1px solid #27272a" },
            },
          }}
        >
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
