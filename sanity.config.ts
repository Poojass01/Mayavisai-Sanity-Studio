import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "default",
  title: "mayavisai-cms",

  projectId: "ape1q3ed",
  dataset: "production",

  plugins: [
    structureTool({
      document: {
        actions: (prevActions: any[]) =>
          prevActions.filter(
            (action) => (action as any).action !== "delete"
          ),
      },
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
