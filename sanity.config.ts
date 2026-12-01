"use client";

/**
 * Sanity Studio, mounted at /studio (src/app/studio/[[...tool]]/page.studio.tsx).
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "cestazobezity",
  title: "Cesta z obezity",
  basePath: "/studio",
  projectId: projectId || "unconfigured",
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    // GROQ playground — handy while building schemas
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
