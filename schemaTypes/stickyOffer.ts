import { defineType, defineField } from "sanity";

export default defineType({
  name: "stickyOffer",
  title: "Sticky Offer Bar",
  type: "document",

  fields: [
    defineField({
      name: "offerEnd",
      title: "Offer End Date & Time (IST)",
      type: "datetime",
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
      name: "ctaText",
      title: "CTA Button Text",
      type: "string",
    }),
  ],
});
