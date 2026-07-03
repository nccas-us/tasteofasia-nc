"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200"
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-brand-red transition-opacity duration-200 hover:opacity-80"
        >
          <Image
            src="/images/tasteofasia-logo.jpg"
            alt=""
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          {SITE.name}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-brand-cream",
                pathname === link.href
                  ? "text-brand-red"
                  : "text-brand-ink/70 hover:text-brand-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              href="/admin"
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-brand-cream",
                pathname.startsWith("/admin")
                  ? "text-brand-red"
                  : "text-brand-ink/70 hover:text-brand-ink"
              )}
            >
              Admin
            </Link>
          )}
        </nav>

        {/* Mobile nav */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-brand-ink/70 hover:bg-brand-cream hover:text-brand-ink"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="text-brand-red">{SITE.name}</SheetTitle>
            <nav className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-base font-medium transition-all duration-200 hover:bg-brand-cream",
                    pathname === link.href
                      ? "text-brand-red bg-brand-cream"
                      : "text-brand-ink/70"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  href="/admin"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-md px-3 py-2 text-base font-medium transition-all duration-200 hover:bg-brand-cream",
                    pathname.startsWith("/admin")
                      ? "text-brand-red bg-brand-cream"
                      : "text-brand-ink/70"
                  )}
                >
                  Admin
                </Link>
              )}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
