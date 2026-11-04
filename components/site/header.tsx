"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 bg-[#FFFCF5] shadow-sm border-b-4 border-brand-orange"
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-bold sm:text-xl text-brand-red transition-opacity duration-200 hover:opacity-80"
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
        <nav aria-label="Main navigation" onKeyDown={(event) => { if (event.key === "Escape") { setOpenMenu(null); const panel = (event.target as HTMLElement).closest("[data-nav-group]"); panel?.querySelector("button")?.focus(); } }} ref={navRef} className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) =>
            "children" in link && link.children ? (
              <div key={link.href} data-nav-group className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu((c) => (c === link.href ? null : link.href))
                  }
                  aria-expanded={openMenu === link.href}
                  aria-controls={`nav-${link.label.replaceAll(" ", "-")}`}
                  className={cn(
                    "flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-brand-cream",
                    link.children.some((c) => c.href === pathname)
                      ? "text-brand-red"
                      : "text-brand-ink/70 hover:text-brand-ink"
                  )}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {openMenu === link.href && (
                  <div id={`nav-${link.label.replaceAll(" ", "-")}`} className="absolute left-0 top-full z-50 mt-1 min-w-52 rounded-md border border-gray-200 bg-white py-1 shadow-lg">
                    {link.children.map((child) => {
                      const childClass = cn(
                        "block px-4 py-2 text-sm hover:bg-brand-cream",
                        pathname === child.href
                          ? "text-brand-red"
                          : "text-brand-ink/70"
                      );
                      return "newTab" in child && child.newTab ? (
                        <a
                          key={child.href}
                          href={child.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className={childClass}
                        >
                          {child.label}
                        </a>
                      ) : (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpenMenu(null)}
                          className={childClass}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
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
            )
          )}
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
            className="xl:hidden inline-flex items-center justify-center rounded-md p-2 text-brand-ink/70 hover:bg-brand-cream hover:text-brand-ink"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </SheetTrigger>
          <SheetContent side="right" className="w-72 overflow-y-auto p-6">
            <SheetTitle className="text-brand-red">{SITE.name}</SheetTitle>
            <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) =>
                "children" in link && link.children ? (
                  <div key={link.href} className="py-1">
                    <p className="px-3 py-2 text-base font-medium text-brand-ink">
                      {link.label}
                    </p>
                    {link.children.map((child) => {
                      const childClass = cn(
                        "block rounded-md py-2 pl-6 pr-3 text-base transition-all duration-200 hover:bg-brand-cream",
                        pathname === child.href
                          ? "text-brand-red bg-brand-cream"
                          : "text-brand-ink/70"
                      );
                      return "newTab" in child && child.newTab ? (
                        <a
                          key={child.href}
                          href={child.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpen(false)}
                          className={childClass}
                        >
                          {child.label}
                        </a>
                      ) : (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className={childClass}
                        >
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                ) : (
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
                )
              )}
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
