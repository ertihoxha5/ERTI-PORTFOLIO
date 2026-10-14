import { permanentRedirect } from "next/navigation";

/** Experience now lives in the About storyline. */
export default function ExperiencePage() {
  permanentRedirect("/about#story");
}
