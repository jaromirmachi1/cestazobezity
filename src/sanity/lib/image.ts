import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { dataset, projectId } from "../env";

const builder = createImageUrlBuilder({ projectId: projectId || "unconfigured", dataset });

/** urlFor(image).width(1200).url() */
export const urlFor = (source: SanityImageSource) => builder.image(source);
