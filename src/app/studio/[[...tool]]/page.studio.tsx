/**
 * Sanity Studio at /studio.
 * The ".studio.tsx" extension is only enabled for the normal build (see next.config.ts),
 * so the static export for uitherapy.com doesn't include the Studio.
 */
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
