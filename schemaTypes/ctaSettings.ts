import { defineType, defineField } from "sanity";

export default defineType({
  name: "ctaSettings",
  title: "CTA Button Settings",
  type: "document",

  fields: [
    defineField({
      name: "text",
      title: "Button Text",
      type: "string",
    }),

    defineField({
      name: "originalPrice",
      title: "Original Price",
      type: "string",
    }),

    defineField({
      name: "offerPrice",
      title: "Offer Price",
      type: "string",
    }),

    defineField({
      name: "subtitle",
      title: "Subtitle",
      type: "string",
    }),

    defineField({
      name: "href",
      title: "Button Link",
      type: "url",
    }),
  ],
});
