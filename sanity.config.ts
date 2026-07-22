import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schema } from "./sanity/schemaTypes";
import { structure } from "./sanity/structure";

export default defineConfig({
  basePath: "/studio",
  // The embedded Studio is usable once these values are supplied in `.env.local`.
  // Fallbacks keep the public site buildable when Sanity is intentionally unset.
  projectId: projectId ?? "missing-project-id",
  dataset: dataset ?? "production",
  apiVersion,
  schema,
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
