import { permanentRedirect } from "next/navigation";

export default function AboutRedirectPage() {
  permanentRedirect("/about/who-we-are");
}
