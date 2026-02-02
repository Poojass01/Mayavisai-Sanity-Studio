import { defineType, defineField } from "sanity";

export default defineType({
  name: "maayaVisaiTamilIntro",
  title: "Maaya Visai Tamil Intro",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Main Title (Tamil)",
      type: "string",
    }),

    defineField({
      name: "subtitle",
      title: "Subtitle (Tamil)",
      type: "string",
    }),

    defineField({
      name: "introParagraph",
      title: "Intro Paragraph",
      type: "text",
    }),

    defineField({
      name: "introPoints",
      title: "Intro Bullet Points",
      type: "array",
      of: [{ type: "string" }],
    }),

    defineField({
      name: "introNote",
      title: "Intro Note (with clock icon)",
      type: "string",
    }),

    defineField({
      name: "questionPoints",
      title: "Question List (Second Card)",
      type: "array",
      of: [{ type: "string" }],
    }),

    

    defineField({
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
    }),

    defineField({
      name: "ctaSubtitle",
      title: "CTA Subtitle",
      type: "string",
    }),
  ],
});
