import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type WorkMeta = {
  slug: string;
  title: string;
  year: string;
  oneLiner: string;
  cover: string;
  tags: string[];
  ownership: string;
  metrics: string[];
  featured: boolean;
};

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  tags: string[];
  /** Pull-quote surfaced on hover in the writing index. */
  takeaway: string;
  readingMinutes: number;
};

export type LifeMeta = {
  slug: string;
  title: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  cover: string;
  featured: boolean;
  readingMinutes: number;
};

export type Doc<TMeta> = { meta: TMeta; content: string };

function readDir(sub: string): string[] {
  const dir = path.join(CONTENT_DIR, sub);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
}

function readFile(sub: string, file: string) {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, sub, file), "utf8");
  return matter(raw);
}

// ---- Work / case studies ----------------------------------------------------

function toWorkMeta(slug: string, data: Record<string, unknown>): WorkMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    year: String(data.year ?? ""),
    oneLiner: String(data.oneLiner ?? ""),
    cover: String(data.cover ?? ""),
    tags: (data.tags as string[]) ?? [],
    ownership: String(data.ownership ?? ""),
    metrics: (data.metrics as string[]) ?? [],
    featured: Boolean(data.featured),
  };
}

export function getAllWork(): WorkMeta[] {
  return readDir("work")
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const { data } = readFile("work", file);
      return toWorkMeta(slug, data);
    })
    .sort((a, b) => b.year.localeCompare(a.year));
}

export function getFeaturedWork(): WorkMeta[] {
  return getAllWork().filter((w) => w.featured);
}

export function getWork(slug: string): Doc<WorkMeta> | null {
  const file = `${slug}.mdx`;
  if (!readDir("work").includes(file)) return null;
  const { data, content } = readFile("work", file);
  return { meta: toWorkMeta(slug, data), content };
}

// ---- Writing / posts --------------------------------------------------------

function toPostMeta(
  slug: string,
  data: Record<string, unknown>,
  content: string,
): PostMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    category: String(data.category ?? "General"),
    excerpt: String(data.excerpt ?? ""),
    tags: (data.tags as string[]) ?? [],
    takeaway: String(data.takeaway ?? ""),
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
  };
}

/** Distinct post categories, for the filter pills. */
export function getPostCategories(): string[] {
  return [...new Set(getAllPosts().map((p) => p.category))].sort();
}

export function getAllPosts(): PostMeta[] {
  return readDir("writing")
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const { data, content } = readFile("writing", file);
      return toPostMeta(slug, data, content);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getRecentPosts(n: number): PostMeta[] {
  return getAllPosts().slice(0, n);
}

export function getPost(slug: string): Doc<PostMeta> | null {
  const file = `${slug}.mdx`;
  if (!readDir("writing").includes(file)) return null;
  const { data, content } = readFile("writing", file);
  return { meta: toPostMeta(slug, data, content), content };
}

// ---- Life / personal stories ------------------------------------------------

function toLifeMeta(
  slug: string,
  data: Record<string, unknown>,
  content: string,
): LifeMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    category: String(data.category ?? "General"),
    excerpt: String(data.excerpt ?? ""),
    cover: String(data.cover ?? ""),
    featured: Boolean(data.featured),
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
  };
}

export function getAllLife(): LifeMeta[] {
  return readDir("life")
    .map((file) => {
      const slug = file.replace(/\.mdx$/, "");
      const { data, content } = readFile("life", file);
      return toLifeMeta(slug, data, content);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** The one story pinned to the top of the Life page. */
export function getFeaturedLife(): LifeMeta | null {
  const all = getAllLife();
  return all.find((s) => s.featured) ?? all[0] ?? null;
}

/** Distinct categories, for the filter pills. */
export function getLifeCategories(): string[] {
  return [...new Set(getAllLife().map((s) => s.category))].sort();
}

export function getLife(slug: string): Doc<LifeMeta> | null {
  const file = `${slug}.mdx`;
  if (!readDir("life").includes(file)) return null;
  const { data, content } = readFile("life", file);
  return { meta: toLifeMeta(slug, data, content), content };
}
