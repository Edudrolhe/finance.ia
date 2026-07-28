"use client";

import { UserButton, useClerk } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { MenuIcon, XIcon, LogOutIcon } from "lucide-react";

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useClerk();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  const links = [
    { href: "/", label: "Dashboard" },
    { href: "/chat", label: "Chat IA" },
    { href: "/transactions", label: "Transações" },
    { href: "/subscription", label: "Assinatura" },
  ];

  return (
    <nav className="border-b border-solid px-4 py-4 lg:px-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 lg:gap-10">
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <Image
              src="/logo-novo.png"
              width={173}
              height={39}
              alt="Finance AI"
              loading="eager"
              priority
            />
          </Link>
          <div className="hidden items-center gap-4 lg:flex lg:gap-10">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  pathname === link.href ? "text-primary font-bold" : "text-muted-foreground"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden lg:inline">
            <UserButton showName />
          </span>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-2 flex size-9 items-center justify-center rounded-lg border lg:hidden"
          >
            {menuOpen ? <XIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mt-4 flex flex-col gap-1 border-t pt-4 lg:hidden">
          <div className="mb-2 flex items-center gap-3 border-b px-3 pb-4">
            <UserButton />
            <span className="text-muted-foreground text-sm">Sua conta</span>
          </div>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={
                pathname === link.href
                  ? "text-primary rounded-md px-3 py-2 font-bold"
                  : "text-muted-foreground hover:text-foreground rounded-md px-3 py-2"
              }
            >
              {link.label}
            </Link>
          ))}
          <button
            onClick={handleSignOut}
            className="text-muted-foreground hover:text-foreground mt-2 flex items-center gap-2 rounded-md border-t px-3 py-2 pt-4"
          >
            <LogOutIcon size={16} />
            Sair
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
