import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface QspireLogoProps {
  variant?: "light" | "dark";
  placement?: "header" | "footer";
  className?: string;
}

export function QspireLogo({
  variant = "light",
  placement = "header",
  className,
}: QspireLogoProps) {
  const isDark = variant === "dark";
  const isFooter = placement === "footer";

  return (
    <Link
      href="/"
      aria-label="QSpire Techno — Home"
      className={cn(
        "inline-flex w-fit max-w-full min-w-0 shrink items-center",
        "rounded-md focus-visible:outline-2",
        "focus-visible:outline-offset-4",
        "focus-visible:outline-[var(--ring)]",
        className
      )}
    >
      <div
        className={cn(
          "relative flex items-center justify-center",
          "max-w-full overflow-hidden",
          isFooter
            ? "w-[clamp(180px,52vw,260px)] sm:w-[280px] lg:w-[200px] xl:w-[240px] 2xl:w-[280px]"
            : "w-[clamp(160px,45vw,220px)] sm:w-[260px] md:w-[300px] lg:w-[260px] xl:w-[340px] 2xl:w-[380px]",
          isDark && "rounded-md bg-white px-3 py-2"
        )}
      >
        <Image
          src="/qspire-logo.png"
          alt="QSpire Techno"
          width={1407}
          height={438}
          priority={!isFooter}
          className="block h-auto w-full object-contain"
        />
      </div>
    </Link>
  );
}