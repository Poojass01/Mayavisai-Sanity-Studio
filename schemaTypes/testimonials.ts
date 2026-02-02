import { defineType, defineField } from "sanity";

export default defineType({
  name: "testimonials",
  title: "Testimonials",
  type: "document",

  fields: [
    // 🔥 SINGLE HEADING FIELD
    defineField({
      name: "heading",
      title: "Heading",
      type: "array",
      of: [
        {
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          marks: {
            decorators: [],
            annotations: [
              {
                name: "highlight",
                title: "Highlight (Maroon)",
                type: "object",
                fields: [
                  {
                    name: "enabled",
                    type: "boolean",
                    hidden: true,
                    initialValue: true,
                  },
                ],
              },
            ],
          },
        },
      ],
    }),

    defineField({
      name: "videos",
      title: "Videos",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            {
              name: "src",
              title: "Video File",
              type: "file",
              options: { accept: "video/*" },
            },
            {
              name: "poster",
              title: "Poster Image",
              type: "image",
              options: { hotspot: true },
            },
          ],
        },
      ],
    }),
  ],
});
