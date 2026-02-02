import { defineType, defineField } from "sanity";

export default defineType({
  name: "benefits",
  title: "Benefits",
  type: "document",

  fields: [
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
                  // ✅ REQUIRED DUMMY FIELD
                  {
                    name: "enabled",
                    title: "Enabled",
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
      name: "items",
      title: "Benefit Items",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
});
