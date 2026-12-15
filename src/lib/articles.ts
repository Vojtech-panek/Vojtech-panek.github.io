import type { CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

export interface ArticleFolder {
  slug: string;
  label: string;
  description: string;
  badgeClass: string;
  articles: Article[];
}

interface FolderMetadata {
  label: string;
  description: string;
  badgeClass: string;
}

const knownFolders: Record<string, FolderMetadata> = {
  sui: {
    label: 'SUI — Artificial Intelligence',
    description: 'University lecture notes and exam prep.',
    badgeClass: 'bg-pastel-blue-bg text-pastel-blue-fg',
  },
  llm: {
    label: 'LLMs & Transformers',
    description: 'Attention, architectures, inference, and training.',
    badgeClass: 'bg-pastel-butter-bg text-pastel-butter-fg',
  },
  'deep-learning': {
    label: 'Deep Learning',
    description: 'Neural networks, optimization, and architectures.',
    badgeClass: 'bg-pastel-lavender-bg text-pastel-lavender-fg',
  },
  math: {
    label: 'Math Foundations',
    description: 'Probability, linear algebra, and calculus for ML.',
    badgeClass: 'bg-pastel-peach-bg text-pastel-peach-fg',
  },
  fundamentals: {
    label: 'ML Fundamentals',
    description: 'Classical machine learning algorithms and theory.',
    badgeClass: 'bg-pastel-mint-bg text-pastel-mint-fg',
  },
};

export function getArticleFolder(article: Article): string {
  const [folder] = article.id.split('/');
  return article.id.includes('/') ? folder : 'general';
}

export function getFolderMetadata(slug: string): FolderMetadata {
  const known = knownFolders[slug];
  if (known) return known;

  const label = slug
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');

  return {
    label,
    description: 'Notes and articles in this topic.',
    badgeClass: 'bg-slate-100 text-slate-700',
  };
}

export function sortArticles(articles: Article[]): Article[] {
  return [...articles].sort((a, b) => {
    const orderA = a.data.order;
    const orderB = b.data.order;

    if (orderA === undefined && orderB !== undefined) return 1;
    if (orderA !== undefined && orderB === undefined) return -1;
    if (orderA !== undefined && orderB !== undefined && orderA !== orderB) {
      return orderA - orderB;
    }

    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

export function getArticleFolders(articles: Article[]): ArticleFolder[] {
  const grouped = new Map<string, Article[]>();

  for (const article of articles) {
    const slug = getArticleFolder(article);
    const group = grouped.get(slug) ?? [];
    group.push(article);
    grouped.set(slug, group);
  }

  return [...grouped.entries()]
    .map(([slug, entries]) => ({
      slug,
      ...getFolderMetadata(slug),
      articles: sortArticles(entries),
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
}
