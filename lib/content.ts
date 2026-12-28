export type AppEntry = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  platforms: string[];
  status: "available" | "coming-soon" | "in-development";
  accent: "violet" | "blue" | "teal";
  featured?: boolean;
  appStoreUrl?: string;
  supportUrl?: string;
};

export type NewsEntry = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  body: string[];
  published: boolean;
};

export const apps: AppEntry[] = [
  {
    slug: "poddy",
    name: "Poddy",
    tagline: "A calmer way to listen.",
    description: "A thoughtful podcast player built around your listening habits. Keep your next episode close, stay in control of your queue and make room for the shows you love.",
    category: "Audio",
    platforms: ["iPhone", "iPad"],
    status: "in-development",
    accent: "violet",
    featured: true
  }
];

export const news: NewsEntry[] = [];

export function getApp(slug: string) {
  return apps.find((app) => app.slug === slug);
}

export function getPublishedNews() {
  return news.filter((article) => article.published).sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsArticle(slug: string) {
  return getPublishedNews().find((article) => article.slug === slug);
}
