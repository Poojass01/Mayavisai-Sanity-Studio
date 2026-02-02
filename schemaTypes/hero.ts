import { defineType, defineField } from "sanity";

export default defineType({
  name: "hero",
  title: "Hero Section",
  type: "document",

  fields: [
    defineField({
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      options: { hotspot: true },
    }),

    defineField({
      name: "name",
      title: "Name",
      type: "string",
    }),

    defineField({
      name: "designation",
      title: "Designation",
      type: "string",
    }),

    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
    }),

    defineField({
      name: "experience",
      title: "Experience",
      type: "string",
    }),

    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),

    defineField({
      name: "instagramFollowers",
      title: "Instagram Followers",
      type: "string",
    }),

    defineField({
      name: "badgeText",
      title: "Badge Text",
      type: "string",
    }),

    // 🔥 Rich text heading (for colored words)
    defineField({
      name: "title",
      title: "Main Title",
      type: "array",
      of: [
        {
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          marks: {
            decorators: [{ title: "Bold", value: "strong" }],
            annotations: [
              {
                name: "highlight",
                title: "Highlight Color",
                type: "object",
                fields: [
                  {
                    name: "tone",
                    type: "string",
                    options: {
                      list: [
                        { title: "Maroon", value: "maroon" },
                      ],
                    },
                  },
                ],
              },
            ],
          },
        },
      ],
    }),

    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    }),

    defineField({
      name: "infoCards",
      title: "Info Cards",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string" },
            { name: "value", type: "string" },
            {
              name: "icon",
              type: "string",
              options: {
                list: [
                  "date",
                  "time",
                  "duration",
                  "language",
                ],
              },
            },
          ],
        },
      ],
    }),
  ],
});
