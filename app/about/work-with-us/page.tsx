import { permanentRedirect } from "next/navigation";

export default function AboutWorkWithUsRedirectPage() {
  permanentRedirect("/about/who-we-are");
}
