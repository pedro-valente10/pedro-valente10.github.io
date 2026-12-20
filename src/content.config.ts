import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * Coleções de conteúdo. Regras de uso em docs/CONTENT_GUIDE.md.
 * Qualquer campo novo precisa ser declarado aqui antes de aparecer num .md.
 */
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      publishDate: z.coerce.date(),
      category: z.string(),
      featured: z.boolean().default(false),
      status: z.enum(["completed", "in-progress"]),
      technologies: z.array(z.string()).min(1),
      githubUrl: z.string().url().optional(),
      demoUrl: z.string().url().optional(),

      // Identidade visual na página do livro.
      /** Logo ou imagem original do projeto (em src/assets/images). */
      logo: image(),
      /** Página aberta do livro, gerada por `npm run spreads`. */
      spread: image(),
      /** Clima de cor da página (ver global.css). Opcional: sem ele, as cores se revezam sozinhas (utils/book-order.mjs). */
      mood: z.enum(["space", "cinema", "arcade", "rock"]).optional(),
      /** Ordem das páginas no livro (menor primeiro). */
      order: z.number().default(100),
    }),
});

const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    category: z.string(),
  }),
});

export const collections = { projects, writing };
