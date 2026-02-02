import { defineType, defineField } from "sanity";

export default defineType({
  name: "aboutCoach",
  title: "About Coach",
  type: "document",
  

  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
    }),

    defineField({
      name: "name",
      title: "Coach Name",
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
      name: "profileImage",
      title: "Profile Image",
      type: "image",
      options: { hotspot: true },
    }),

    // ✅ SINGLE RICH TEXT FIELD (PARAGRAPHS + LIST + HIGHLIGHTS)
    defineField({
      name: "rightContent",
      title: "Right Side Content (Paragraphs + List)",
      type: "array",
      of: [
        {
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Large Text", value: "large" },
          ],
          
          lists: [{ title: "Bullet", value: "bullet" }],
          marks: {
            decorators: [
              { title: "Bold (Gold)", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "highlight",
                title: "Highlight Color",
                type: "object",
                fields: [
                  {
                    name: "tone",
                    title: "Color",
                    type: "string",
                    options: {
                      list: [
                        { title: "Gold", value: "gold" },
                        { title: "Maroon", value: "maroon" },
                        { title: "Teal", value: "teal" },
                      ],
                      layout: "radio",
                    },
                  },
                ],
              },
            ],
          },
        },
      ],
    }),
  ],
});
