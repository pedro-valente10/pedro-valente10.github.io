/**
 * Gera a página dupla (spread.png) de cada projeto do livro.
 *
 * Uso:
 *   npm run spreads              # todos os projetos
 *   npm run spreads -- ryth-website   # só os slugs informados
 *
 * Lê o frontmatter de src/content/projects/*.md (título, categoria, logo, mood...),
 * renderiza spread.template.html no Chromium (Playwright) e grava o PNG transparente
 * no caminho indicado pelo campo `spread` do próprio frontmatter.
 *
 * Requisitos (uma vez):
 *   npm i -D playwright
 *   npx playwright install chromium
 *   npm i @fontsource/press-start-2p @fontsource-variable/pixelify-sans
 *
 * Variável opcional: CHROME_PATH aponta para um Chrome/Chromium já instalado.
 */
import { chromium } from "playwright";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { compareProjects, moodFor } from "../../src/features/portfolio/utils/book-order.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const projectsDir = path.join(root, "src/content/projects");
const templateUrl = pathToFileURL(path.join(here, "spread.template.html")).href;

const WIDTH = 1760;
const HEIGHT = 1240;

/** Leitor mínimo de frontmatter: chaves simples e listas com "- item". */
function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error("frontmatter não encontrado");
  const data = {};
  let listKey = null;
  for (const raw of match[1].split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith("#")) continue;
    const item = raw.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      data[listKey].push(unquote(item[1]));
      continue;
    }
    const pair = raw.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!pair) continue;
    if (pair[2] === "") {
      listKey = pair[1];
      data[listKey] = [];
    } else {
      listKey = null;
      data[pair[1]] = unquote(pair[2]);
    }
  }
  return data;
}

function unquote(value) {
  return value.trim().replace(/^["'](.*)["']$/, "$1");
}

async function loadProjects() {
  const files = (await readdir(projectsDir)).filter((f) => f.endsWith(".md"));
  const projects = [];
  for (const file of files) {
    const fm = parseFrontmatter(await readFile(path.join(projectsDir, file), "utf8"));
    for (const field of ["title", "category", "logo", "spread", "publishDate", "status"]) {
      if (!fm[field]) throw new Error(`${file}: campo "${field}" ausente no frontmatter`);
    }
    projects.push({
      slug: file.replace(/\.md$/, ""),
      title: fm.title,
      category: fm.category,
      status: fm.status,
      mood: fm.mood || undefined,
      order: Number(fm.order ?? 100),
      year: String(new Date(fm.publishDate).getUTCFullYear()),
      time: new Date(fm.publishDate).valueOf(),
      logo: path.resolve(projectsDir, fm.logo),
      out: path.resolve(projectsDir, fm.spread),
    });
  }
  // mesma ordem e mesmas cores do livro (código compartilhado com a página /portfolio)
  projects.sort(compareProjects);
  projects.forEach((p, i) => (p.mood = moodFor(i, p.mood)));
  return projects;
}

const only = process.argv.slice(2);
const projects = await loadProjects();
const targets = only.length ? projects.filter((p) => only.includes(p.slug)) : projects;
if (!targets.length) {
  console.error("Nenhum projeto encontrado" + (only.length ? ` para: ${only.join(", ")}` : "") + ".");
  process.exit(1);
}

for (const font of [
  "node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2",
  "node_modules/@fontsource-variable/pixelify-sans/files/pixelify-sans-latin-wght-normal.woff2",
]) {
  if (!existsSync(path.join(root, font))) {
    console.warn(`Aviso: fonte não encontrada (${font}). A página sai com fonte reserva; rode "npm i" das fontes.`);
  }
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
try {
  const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT }, deviceScaleFactor: 1 });
  for (const project of targets) {
    if (!existsSync(project.logo)) {
      throw new Error(`${project.slug}: logo não encontrado em ${project.logo}`);
    }
    await page.goto(templateUrl);
    await page.evaluate(
      (d) => window.renderSpread(d),
      {
        slug: project.slug,
        title: project.title,
        category: project.category,
        status: project.status,
        mood: project.mood,
        year: project.year,
        index: projects.indexOf(project) + 1,
        total: projects.length,
        logo: pathToFileURL(project.logo).href,
      },
    );
    await mkdir(path.dirname(project.out), { recursive: true });
    await page.screenshot({ path: project.out, omitBackground: true });
    console.log(`ok  ${project.slug} -> ${path.relative(root, project.out)}`);
  }
} finally {
  await browser.close();
}
