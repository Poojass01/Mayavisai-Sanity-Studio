import { defineType, defineField } from "sanity";

export default defineType({
  name: "learn",
  title: "What You Will Learn",
  type: "document",

  fields: [
    // 🔥 SINGLE HEADING FIELD (LIKE HERO & BENEFITS)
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
      name: "topics",
      title: "Topics",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", type: "string" },
            { name: "desc", type: "string" },
            {
              name: "image",
              type: "image",
              options: { hotspot: true },
            },
          ],
        },
      ],
    }),
  ],
});
