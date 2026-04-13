import { config, collection, fields } from "@keystatic/core";
import { block } from "@keystatic/core/content-components";

export default config({
  storage: {
    kind: "cloud",
  },
  cloud: { project: "thinkmill-labs/keystatic-site" },
  collections: {
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "posts/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        content: fields.mdx({
          label: "Content",
          components: {
            MyWidget: block({
              label: "My widget",
              description: "Just a test widget",
              schema: {},
            }),
          },
        }),
        related: fields.array(
          fields.relationship({ collection: "posts", label: "Related post" }),
        ),
      },
    }),
  },
});
