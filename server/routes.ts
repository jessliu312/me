import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.posts.list.path, async (req, res) => {
    const posts = await storage.getPosts();
    res.json(posts);
  });

  app.get(api.posts.get.path, async (req, res) => {
    const post = await storage.getPostBySlug(req.params.slug);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Seed data
  const posts = await storage.getPosts();
  if (posts.length === 0) {
    await storage.createPost({
      title: "The Art of Slow Living",
      slug: "art-of-slow-living",
      summary: "Reflections on finding peace in a busy world.",
      content: "In the quiet corners of our day, we find the moments that truly matter. The gentle steam rising from a cup of tea, the way the light filters through the leaves, the sound of rain against the windowpane. These are the anchors that hold us steady...",
      coverImage: "/random_1766787556122.png",
    });
    await storage.createPost({
      title: "Coastal Dreams",
      slug: "coastal-dreams",
      summary: "A journey through the seaside villages of Japan.",
      content: "The salt air mingles with the scent of pine. Fishing boats bob gently in the harbor, their colors faded by the sun and sea. Here, time seems to move at the pace of the tides...",
      coverImage: "/background_1766787540625.png",
    });
    await storage.createPost({
      title: "Watercolor Sketches",
      slug: "watercolor-sketches",
      summary: "My latest collection of daily observations.",
      content: "Capturing the world in washes of color is an exercise in letting go. Water has a mind of its own, and sometimes the most beautiful accidents happen when we stop trying to control every stroke...",
      coverImage: "/foreground_1766787543571.png",
    });
  }

  return httpServer;
}
