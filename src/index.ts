import { Worker } from "@notionhq/workers";
const worker = new Worker();
export default worker;
worker.customBlock("studio", {
  name: "Community Studio",
  description: "Design and export event graphics from the Community toolkit.",
  path: "./blocks/hello-world",
  command: "npx vite build",
  output: "dist",
  icon: { type: "emoji", emoji: "🎨" },
  slashCommand: "community-studio",
  version: 1,
  dataSources: {
    designs: {
      name: "Community designs",
      properties: {
        event: { name: "Event", type: "title" },
        design: { name: "Design", type: "rich_text" },
      },
    },
  },
  grants: [
    { action: "page.read", resource: "data_source:designs" },
    { action: "page.insert", resource: "data_source:designs" },
    { action: "page.update", resource: "data_source:designs" },
  ],
});
