interface ArticleMetadata {
  title: string;
  description: string;
  date: string;
  tags: string[];
}

const articles = import.meta.glob<{ frontmatter: ArticleMetadata }>(
  '../pages/journal/*.md',
  { eager: true },
);

export function getJournalEntries() {
  return Object.entries(articles)
    .map(([path, article]) => ({
      slug: path.slice('../pages/journal/'.length, -'.md'.length),
      ...article.frontmatter,
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
