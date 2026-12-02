"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, ChevronDown } from "lucide-react";
import { QspireLogo } from "@/components/shared/QspireLogo";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { MAIN_NAV, SERVICES_DROPDOWN } from "@/lib/content/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [expandedService, setExpandedService] = React.useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xs">
      <div className="site-container flex h-16 items-center justify-between gap-4 md:h-[72px] lg:h-20">
        <QspireLogo />

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          <NavigationMenu>
            <NavigationMenuList>
              {MAIN_NAV.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.label === "Services") {
                  return (
                    <NavigationMenuItem key={item.href}>
                      <NavigationMenuTrigger
                        className={cn(isActive && "text-[var(--primary)] font-semibold")}
                      >
                        Services
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid w-full gap-6 p-6 md:grid-cols-2 lg:grid-cols-4">
                          {SERVICES_DROPDOWN.map((category) => (
                            <div key={category.slug} className="space-y-3">
                              <NavigationMenuLink asChild>
                                <Link
                                  href={category.href}
                                  className="group/cat block rounded-lg p-2 -mx-2 transition-colors hover:bg-[var(--surface-accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
                                >
                                  <div className="flex items-center justify-between text-sm font-semibold text-[var(--primary)]">
                                    <span>{category.title}</span>
                                    <ArrowRight
                                      className="h-3.5 w-3.5 transition-transform group-hover/cat:translate-x-0.5"
                                      aria-hidden="true"
                                    />
                                  </div>
                                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted-foreground)]">
                                    {category.description}
                                  </p>
                                </Link>
                              </NavigationMenuLink>
                              <ul className="space-y-1 border-t border-[var(--border)] pt-2">
                                {category.subItems.map((sub) => (
                                  <li key={sub.href}>
                                    <NavigationMenuLink asChild>
                                      <Link
                                        href={sub.href}
                                        className="block rounded-md px-2 py-1.5 text-xs font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-accent)] hover:text-[var(--primary)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
                                      >
                                        {sub.label}
                                      </Link>
                                    </NavigationMenuLink>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  );
                }

                return (
                  <NavigationMenuItem key={item.href}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "inline-flex min-h-10 items-center rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                          "hover:bg-[var(--surface-accent)] hover:text-[var(--primary)]",
                          "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]",
                          isActive
                            ? "text-[var(--primary)] font-semibold"
                            : "text-[var(--foreground)]"
                        )}
                      >
                        {item.label}
                      </Link>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          <Button asChild size="sm">
            <Link href="/contact">Get in Touch</Link>
          </Button>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className="flex items-center lg:hidden">
          <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </Button>
            </DialogTrigger>
            <DialogContent position="right" className="flex flex-col justify-between pt-14">
              <div>
                <DialogTitle className="sr-only">Main Navigation</DialogTitle>
                <DialogDescription className="sr-only">
                  Navigate Qspire Techno Solutions pages and services.
                </DialogDescription>

                <nav aria-label="Mobile Navigation" className="space-y-1">
                  {MAIN_NAV.map((item) => {
                    if (item.label === "Services") {
                      return (
                        <div key={item.href} className="border-b border-[var(--border)] py-2">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block rounded-lg px-3 py-2.5 text-base font-semibold text-[var(--foreground)] hover:bg-[var(--surface-accent)] hover:text-[var(--primary)]"
                          >
                            Services
                          </Link>
                          <div className="mt-1 space-y-1 pl-3">
                            {SERVICES_DROPDOWN.map((cat) => {
                              const isExpanded = expandedService === cat.slug;
                              return (
                                <div key={cat.slug}>
                                  <div className="flex items-center justify-between">
                                    <Link
                                      href={cat.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex-1 rounded-md px-3 py-2 text-sm font-medium text-[var(--primary)] hover:bg-[var(--surface-accent)]"
                                    >
                                      {cat.title}
                                    </Link>
                                    <button
                                      type="button"
                                      aria-expanded={isExpanded}
                                      aria-label={`Toggle ${cat.title} sub-items`}
                                      onClick={() =>
                                        setExpandedService(isExpanded ? null : cat.slug)
                                      }
                                      className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--surface-accent)] cursor-pointer"
                                    >
                                      <ChevronDown
                                        className={cn(
                                          "h-4 w-4 transition-transform duration-200",
                                          isExpanded && "rotate-180"
                                        )}
                                        aria-hidden="true"
                                      />
                                    </button>
                                  </div>
                                  {isExpanded && (
                                    <ul className="space-y-1 border-l border-[var(--border)] pl-4 ml-3 my-1">
                                      {cat.subItems.map((sub) => (
                                        <li key={sub.href}>
                                          <Link
                                            href={sub.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="block rounded-md px-2 py-1.5 text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)]"
                                          >
                                            {sub.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "block rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-[var(--surface-accent)] hover:text-[var(--primary)]",
                          pathname === item.href
                            ? "text-[var(--primary)] font-semibold"
                            : "text-[var(--foreground)]"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-8 border-t border-[var(--border)] pt-6">
                <Button asChild className="w-full">
                  <Link href="/contact" onClick={() => setMobileOpen(false)}>
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
