import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      type: z.enum(["client", "hackathon", "personal", "university", "club"]),
      status: z.enum(["completed", "in-progress", "ongoing-support"]).default("completed"),
      role: z.string(),
      stack: z.array(z.string()),
      cover: image(),
      coverCaption: z.string().optional(),
      liveUrl: z.string().url().optional(),
      repoUrl: z.url().optional(),
      featured: z.boolean().default(false),
      order: z.number(),
      team: z
        .array(
          z.union([
            z.string(),
            z.object({
              name: z.string(),
              url: z.url(),
            }),
          ])
        )
        .optional(),
      prototypeUrl: z.url().optional(),
      gallery: z
      .array(
        z.union([
          z.object({
            src: image(),
            caption: z.string().optional(),
          }),
          z.object({
            video: z.string(),
            poster: image().optional(),
            caption: z.string().optional(),
          }),
          z.object({
            embed: z.url(),
            caption: z.string().optional(),
          }),
        ])
      )
      .default([]),
    }),
});

const about = defineCollection({
  loader: glob({
    base: "./src/content/about",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      order: z.number(),
      photos: z.array(
        z.object({
          src: image(),
          caption: z.string().optional(),
        })
      ),
    }),
});

export const collections = { projects, about };

