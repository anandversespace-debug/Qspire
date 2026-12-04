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
        "inline-flex w-fit max-w-full shrink-0 items-center",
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
            ? "w-[280px] sm:w-[360px]"
            : "w-[200px] sm:w-[270px] lg:w-[340px]",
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