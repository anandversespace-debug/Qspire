import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceBannerImage } from "@/components/services/ServiceBannerImage";

export interface ServiceDetailCta {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
}

export interface ServiceDetailViewProps {
  title: string;
  description: string;
  extendedDescription: string;
  imageSrc?: string;
  imageAlt?: string;
  highlightsTitle?: string;
  highlights: readonly string[];
  whoItIsForTitle?: string;
  whoItIsFor: string;
  engagementNote?: string;
  ctas: ServiceDetailCta[];
}

export function ServiceDetailView({
  title,
  description,
  extendedDescription,
  imageSrc,
  imageAlt,
  highlightsTitle = "What This Covers",
  highlights,
  whoItIsForTitle = "Who It Is For",
  whoItIsFor,
  engagementNote,
  ctas,
}: ServiceDetailViewProps) {
  return (
    <div className="space-y-8">
      <section className="space-y-4">
        <ServiceBannerImage
          src={imageSrc}
          alt={imageAlt || title}
          label={title}
          hint="16:9 Service Visual"
          aspectRatio="16/9"
          priority
        />
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {title}
        </h2>
        <p className="text-base leading-[1.7] text-[var(--foreground)]/90">
          {description}
        </p>
        <p className="text-base leading-[1.7] text-[var(--muted-foreground)]">
          {extendedDescription}
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
          {highlightsTitle}
        </h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm leading-relaxed text-[var(--foreground)]"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <Card className="bg-[var(--surface)]">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">{whoItIsForTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm leading-relaxed text-[var(--muted-foreground)]">
          <p>{whoItIsFor}</p>
          {engagementNote && (
            <p className="font-medium text-[var(--foreground)]/85">{engagementNote}</p>
          )}
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
        {ctas.map((cta, idx) => (
          <Button
            key={cta.href + cta.label}
            asChild
            variant={cta.variant ?? (idx === 0 ? "primary" : "secondary")}
          >
            <Link href={cta.href} className="inline-flex items-center gap-2">
              <span>{cta.label}</span>
              {idx === 0 && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
            </Link>
          </Button>
        ))}
      </div>
    </div>
  );
}
