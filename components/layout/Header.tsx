"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, ChevronDown, UserCheck, Building2, Phone, Mail } from "lucide-react";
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
import { ABOUT_DROPDOWN, CONTACT_DETAILS, MAIN_NAV, SERVICES_DROPDOWN } from "@/lib/content/site";
import type { SiteSettingsData } from "@/lib/cms/store";
import { cn } from "@/lib/utils";

export function Header({ settings }: { settings?: SiteSettingsData }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [expandedService, setExpandedService] = React.useState<string | null>(null);
  const [expandedAbout, setExpandedAbout] = React.useState(false);

  const phone = settings?.phone || CONTACT_DETAILS.phone;
  const phoneHref = settings?.phoneHref || CONTACT_DETAILS.phoneHref;
  const email = settings?.email || CONTACT_DETAILS.email;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xs">
      {/* Contact Information Top Bar */}
      <div className="w-full border-b border-white/10 bg-[var(--primary)] text-white">
        <div className="site-container flex min-h-9 flex-wrap items-center justify-center gap-x-4 gap-y-1 py-1.5 text-xs font-medium">
          <a
            href={phoneHref}
            className="inline-flex items-center gap-1.5 text-white/95 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0b98c]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#f0b98c]" aria-hidden="true" />
            <span>{phone}</span>
          </a>
          <span className="hidden h-3.5 w-px bg-white/25 sm:inline-block" aria-hidden="true" />
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 text-white/95 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0b98c]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#f0b98c]" aria-hidden="true" />
            <span>{email}</span>
          </a>
        </div>
      </div>

      <div className="site-container flex min-h-[76px] items-center justify-between gap-3 py-2 sm:min-h-[88px] sm:gap-4 md:min-h-[104px] lg:min-h-[112px] xl:min-h-[124px]">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3 lg:gap-2.5 xl:gap-3.5">
          <QspireLogo />
          <Image
            src="/iso.png"
            alt="ISO 9001:2015 Certified"
            width={1024}
            height={395}
            priority
            className="h-5 w-auto shrink-0 object-contain sm:h-8 md:h-9 lg:h-8 xl:h-10 2xl:h-11"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-3 lg:flex xl:gap-6">
          <NavigationMenu>
            <NavigationMenuList>
              {MAIN_NAV.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.label === "About") {
                  return (
                    <NavigationMenuItem key={item.href}>
                      <NavigationMenuTrigger
                        onClick={() => router.push("/about/who-we-are")}
                        className={cn(isActive && "text-[var(--primary)] font-semibold")}
                      >
                        About
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="w-[240px] space-y-1 p-3">
                          {ABOUT_DROPDOWN.map((sub) => (
                            <li key={sub.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={sub.href}
                                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface-accent)] hover:text-[var(--primary)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
                                >
                                  {sub.label}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  );
                }

                if (item.label === "Services") {
                  return (
                    <NavigationMenuItem key={item.href}>
                      <NavigationMenuTrigger
                        onClick={() => router.push("/services")}
                        className={cn(isActive && "text-[var(--primary)] font-semibold")}
                      >
                        Services
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid w-[min(calc(100vw-2.5rem),840px)] gap-6 p-6 md:grid-cols-2 lg:grid-cols-4">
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
                          "inline-flex min-h-10 items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150 xl:px-3.5",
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

          <div className="relative group flex items-center">
            <Button
              type="button"
              size="sm"
              className="h-10"
              aria-haspopup="true"
            >
              <span className="inline-flex items-center gap-1.5">
                <span>Register</span>
                <ChevronDown
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                  aria-hidden="true"
                />
              </span>
            </Button>
            <div className="pointer-events-none invisible absolute right-0 top-full z-50 w-72 pt-2 opacity-0 transition-all duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-2 shadow-[0_12px_32px_rgb(25_0_108_/_12%)]">
                <Link
                  href="/register/candidate"
                  className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-[var(--surface-accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
                >
                  <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      Candidate
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Employee Registration
                    </p>
                  </div>
                </Link>
                <Link
                  href="/register/employer"
                  className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-[var(--surface-accent)] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
                >
                  <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      Employer Registration
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Company Hiring Enquiry
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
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
                    if (item.label === "About") {
                      return (
                        <div key={item.href} className="border-b border-[var(--border)] py-2">
                          <div className="flex items-center justify-between">
                            <Link
                              href="/about/who-we-are"
                              onClick={() => setMobileOpen(false)}
                              className="flex-1 rounded-lg px-3 py-2.5 text-base font-semibold text-[var(--foreground)] hover:bg-[var(--surface-accent)] hover:text-[var(--primary)]"
                            >
                              About
                            </Link>
                            <button
                              type="button"
                              aria-expanded={expandedAbout}
                              aria-label="Toggle About sub-items"
                              onClick={() => setExpandedAbout((prev) => !prev)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--surface-accent)] cursor-pointer"
                            >
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 transition-transform duration-200",
                                  expandedAbout && "rotate-180"
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                          {expandedAbout && (
                            <ul className="my-1 ml-3 space-y-1 border-l border-[var(--border)] pl-4">
                              {ABOUT_DROPDOWN.map((sub) => (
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
                    }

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

              <div className="mt-8 space-y-2.5 border-t border-[var(--border)] pt-6">
                <p className="px-1 font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
                  Register
                </p>
                <Button asChild className="w-full justify-start">
                  <Link href="/register/candidate" onClick={() => setMobileOpen(false)}>
                    Candidate (Employee Registration)
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="w-full justify-start">
                  <Link href="/register/employer" onClick={() => setMobileOpen(false)}>
                    Employer Registration (Company)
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
