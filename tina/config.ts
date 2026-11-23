import { defineConfig } from "tinacms";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Tina Cloud saves edits as commits to this branch. `tinacms dev` ignores
// these and edits local files instead.
const branch =
  process.env.NEXT_PUBLIC_TINA_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  "main";

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    tina: {
      // Root of the media library; blog images live in images/blogs,
      // newsletter covers in images/newsletters
      mediaRoot: "images",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      {
        name: "newsletter",
        label: "Newsletters",
        path: "content/newsletters",
        format: "json",
        ui: {
          filename: {
            // e.g. 2026-11-thankful-for-what-grows
            slugify: (values) =>
              `${values?.year || "year"}-${String(
                MONTHS.indexOf(values?.month) + 1
              ).padStart(2, "0")}-${String(values?.subtitle || "newsletter")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-|-$/g, "")
                .slice(0, 50)}`,
          },
        },
        defaultItem: () => ({
          title: "YUVABEAT",
          month: MONTHS[new Date().getMonth()],
          year: String(new Date().getFullYear()),
        }),
        fields: [
          {
            type: "string",
            name: "subtitle",
            label: "Headline",
            description: "The newsletter's headline, e.g. \"Thankful for What Grows\"",
            isTitle: true,
            required: true,
          },
          {
            type: "string",
            name: "title",
            label: "Series name",
            description: "Shown above the headline on the card. Usually YUVABEAT.",
            required: true,
          },
          {
            type: "string",
            name: "month",
            label: "Month",
            options: MONTHS,
            required: true,
          },
          {
            type: "string",
            name: "year",
            label: "Year",
            required: true,
            ui: {
              validate: (value) =>
                value && !/^\d{4}$/.test(value) ? "Enter a 4-digit year, e.g. 2026" : undefined,
            },
          },
          {
            type: "string",
            name: "description",
            label: "Short description",
            description: "One or two sentences shown next to the card",
            required: true,
            ui: { component: "textarea" },
          },
          {
            type: "image",
            name: "image",
            label: "Cover image",
            description: "Upload to the newsletters folder. Landscape photos work best.",
            required: true,
          },
          {
            type: "string",
            name: "link",
            label: "Mailchimp link",
            description: "The public link to the newsletter (mailchi.mp/...)",
            required: true,
            ui: {
              validate: (value) =>
                value && !/^https?:\/\//.test(value) ? "Must start with https://" : undefined,
            },
          },
        ],
      },
      {
        name: "blog",
        label: "Blogs",
        path: "content/blogs",
        format: "md", // Or "mdx"
        ui: {
          filename: {
            showFirst: true,
          },
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            isTitle: true,
            required: true,
          },
          {
            type: "boolean",
            name: "isfeaturedpost",
            label: "Is Featured Post",
          },
          {
            type: "image",
            name: "featuredImage",
            label: "Featured Image",
            required: true,
          },
          {
            name: "imagePosition",
            label: "Featured Image Position",
            type: "string", // Custom position for the featured image
            description:
              "Set custom position for the featured image (e.g., '50% 30%' or 'center')",
            required: false,
            ui: {
              component: "text", // A single line input for entering positions like '50% 30%' or 'center'
            },
          },
          {
            type: "rich-text",
            name: "content",
            label: "Content",
            isBody: true,
            required: true,
          },
          {
            type: "string",
            name: "excerpt",
            label: "Excerpt",
            required: true,
          },
          {
            type: "datetime",
            name: "datePublished",
            label: "Date Published",
            required: true,
          },
          {
            type: "string",
            name: "readingTime",
            label: "Reading Time (e.g. '3 mins')",
            ui: {
              defaultValue: "3 mins", // Use this to set default value in the UI
            },
          },
          {
            type: "string",
            name: "category",
            label: "Categories",
            list: true,
            options: [
              { label: "Our Youth", value: "our-youth" },
              { label: "We Work", value: "we-work" },
              { label: "We Serve", value: "we-serve" },
              { label: "We Evolve", value: "we-evolve" },
              {
                label: "Sustainability Initiatives",
                value: "sustainability-initiatives",
              },
              { label: "Partnerships", value: "partnerships" },
            ],
            required: true,
          },
          {
            type: "string",
            name: "tags",
            label: "Tags",
            list: true,
            options: [
              { label: "Auroville", value: "auroville" },
              { label: "Yuvabe", value: "yuvabe" },
              { label: "Evolve", value: "evolve" },
              { label: "Expert Talks", value: "expert-talks" },
              { label: "Youth empowerment", value: "youth-empowerment" },
              { label: "sustainability", value: "sustainability" },
              { label: "Our Youth", value: "our-youth" },
              { label: "Empowerment", value: "empowerment" },
              { label: "Education", value: "education" },
              { label: "Workshops", value: "workshops" },
              { label: "Digital Marketing", value: "digital-marketing" },
              { label: "Youth", value: "youth" },
              { label: "Work", value: "work" },
              { label: "Impact Assessment", value: "impact-assessment" },
            ],
          },
          {
            type: "string",
            name: "author",
            label: "Author",
            options: [
              { label: "John Doe", value: "john-doe" },
              { label: "Jane Smith", value: "jane-smith" },
            ],
          },
        ],
      },
    ],
  },
});
