import { permanentRedirect } from "next/navigation";

/** The blog was removed from the simplified site. */
export default function BlogPage() {
  permanentRedirect("/");
}
