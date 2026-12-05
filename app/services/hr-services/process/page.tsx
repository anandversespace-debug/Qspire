import { permanentRedirect } from "next/navigation";

export default function HrProcessRedirectPage() {
  permanentRedirect("/services/hr-services");
}
