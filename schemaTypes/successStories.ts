import { defineType, defineField } from "sanity";

export default defineType({
  name: "successStories",
  title: "Success Stories Section",
  type: "document",

  fields: [
    // 🔥 SINGLE HEADING FIELD (LIKE HERO)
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
      name: "stories",
      title: "Stories",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            {
              name: "name",
              title: "Person Name",
              type: "string",
            },
            {
              name: "role",
              title: "Role / Program",
              type: "string",
            },
            {
              name: "text",
              title: "Feedback Text",
              type: "text",
            },
          ],
        },
      ],
    }),
  ],
});
