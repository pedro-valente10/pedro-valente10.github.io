/**
 * Ordem e cores das páginas do livro. Usado pela página /portfolio e pelo gerador
 * de páginas duplas (scripts/generate-spreads), para os dois sempre concordarem.
 */

/** Climas de cor (ver global.css) em rodízio: a cada 3 projetos a sequência recomeça. */
export const MOOD_CYCLE = ["space", "cinema", "rock"];

/** Ordem das páginas: `order` crescente, depois data mais recente, depois slug (desempate fixo). */
export function compareProjects(a, b) {
  return a.order - b.order || b.time - a.time || a.slug.localeCompare(b.slug);
}

/** Clima da página `index` (0-based): o do frontmatter, se houver; senão o do rodízio. */
export function moodFor(index, override) {
  return override || MOOD_CYCLE[index % MOOD_CYCLE.length];
}
