import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_CONTENT } from "@/lib/content/pages";
import { getSiteSettings } from "@/lib/cms/store";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Qspire Techno Solutions Pvt. Ltd. in Tirupati for Product Development, Trainings, Placements and HR Services enquiries.",
  path: "/contact",
});

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <Breadcrumb items={CONTACT_CONTENT.breadcrumb} />
          <div className="max-w-[780px] space-y-4">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-[var(--brand-accent-text)]">
              {CONTACT_CONTENT.hero.eyebrow}
            </p>
            <h1 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.04em] text-[var(--foreground)] sm:text-[48px] lg:text-[56px]">
              {CONTACT_CONTENT.hero.heading}
            </h1>
            <p className="text-base text-[var(--muted-foreground)] sm:text-lg">
              {CONTACT_CONTENT.hero.description}
            </p>
          </div>
        </div>
      </section>

      <section className="site-section bg-[var(--background)]">
        <div className="site-container grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading index="01" heading="Contact Details" />

            <Card className="bg-[var(--surface)]">
              <CardHeader>
                <CardTitle className="text-lg">Reach Our Team</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[var(--foreground)]">Email</p>
                    <a
                      href={`mailto:${settings.email}`}
                      className="text-[var(--primary)] hover:underline"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[var(--foreground)]">Phone</p>
                    <a
                      href={settings.phoneHref}
                      className="text-[var(--primary)] hover:underline"
                    >
                      {settings.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-[var(--foreground)]">Address</p>
                    <p className="text-[var(--muted-foreground)] leading-relaxed">
                      {settings.address}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
              <SectionHeading
                index="02"
                heading={CONTACT_CONTENT.form.heading}
                description={CONTACT_CONTENT.form.description}
              />
              <ConsultationForm
                submitLabel={CONTACT_CONTENT.form.buttonLabel}
                includeGeneralOption
                showMessageField
                defaultService="General Enquiry"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="site-section border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container space-y-6">
          <SectionHeading
            index="03"
            heading="Find Us on Google Maps"
            description={settings.address}
          />
          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background)]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.9729490836353!2d79.35152219999999!3d13.606245800000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb2b5999654154b%3A0xc2b6139d1c10d856!2sQspire%20Group%20of%20Companies!5e1!3m2!1sen!2sin!4v1796445113147!5m2!1sen!2sin"
              title="Qspire Group of Companies — Tirupati Office Location"
              className="h-[340px] w-full border-0 sm:h-[420px] lg:h-[450px]"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>
    </>
  );
}
