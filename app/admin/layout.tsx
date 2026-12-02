import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "CMS Admin",
    template: "%s | Qspire CMS",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
