import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { QspireLogo } from "@/components/shared/QspireLogo";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SUPPORT_LINKS,
  SERVICES_DROPDOWN,
} from "@/lib/content/site";
import type { SiteSettingsData } from "@/lib/cms/store";

export function Footer({ settings }: { settings: SiteSettingsData }) {
  return (
    <footer className="brand-dark border-t border-white/10">
      <div className="site-container py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <QspireLogo variant="dark" placement="footer" />
              <div className="shrink-0 rounded-md bg-white px-2 py-1.5 sm:px-2.5">
                <Image
                  src="/iso.png"
                  alt="ISO 9001:2015 Certified"
                  width={1024}
                  height={395}
                  className="block h-6 w-auto object-contain sm:h-8 lg:h-6 xl:h-7 2xl:h-8"
                />
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              {settings.footerTagline}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#f0b98c]">
              {settings.tagline}
            </p>
          </div>

          {/* Services */}
          <div className="space-y-3 lg:col-span-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="space-y-0.5 text-sm text-white/85">
              {SERVICES_DROPDOWN.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-11 items-center py-1 transition-colors hover:text-white hover:underline"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Support */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-1 lg:gap-6">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
                Quick Links
              </h2>
              <ul className="space-y-0.5 text-sm text-white/85">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center py-1 transition-colors hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Support */}
          <div className="space-y-6 lg:col-span-3">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
                Contact
              </h2>
              <ul className="space-y-2 text-sm text-white/85">
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#f0b98c]" aria-hidden="true" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex min-h-11 items-center break-all transition-colors hover:text-white hover:underline"
                  >
                    {settings.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#f0b98c]" aria-hidden="true" />
                  <a
                    href={settings.phoneHref}
                    className="inline-flex min-h-11 items-center transition-colors hover:text-white hover:underline"
                  >
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5 pt-1">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f0b98c]" aria-hidden="true" />
                  <span className="leading-relaxed">{settings.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Support / Legal Row */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/80">
            &copy; {new Date().getFullYear()} {settings.copyright}
          </p>
          <nav aria-label="Support and Policy Links">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/85">
              {FOOTER_SUPPORT_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center py-1 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
