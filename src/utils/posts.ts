import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatShortDate(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}-${d}`;
}

export function getReadingStats(markdown: string = ''): { words: number; minutes: number } {
  const stripped = markdown
    .replace(/```[\s\S]*?```/g, (block) => block.slice(0, 120))
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*_`~|-]/g, ' ');

  const cjkChars = (stripped.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = (stripped.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) || []).length;
  const words = cjkChars + latinWords;
  const minutes = Math.max(1, Math.ceil(words / 300));
  return { words, minutes };
}

export function stripMarkdownForSearch(markdown: string = ''): string {
  return markdown
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/```[^\n]*\n?/, '').replace(/```/, ' '))
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#>*`~_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getCategoryCounts(posts: PostEntry[]): Array<{ name: string; count: number }> {
  const map = new Map<string, number>();
  for (const post of posts) {
    const cat = post.data.category || '未分类';
    map.set(cat, (map.get(cat) || 0) + 1);
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function getTagCounts(posts: PostEntry[]): Array<{ name: string; count: number }> {
  const map = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      map.set(tag, (map.get(tag) || 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function groupPostsByYear(posts: PostEntry[]): Array<{ year: number; posts: PostEntry[] }> {
  const map = new Map<number, PostEntry[]>();
  for (const post of posts) {
    const year = post.data.date.getFullYear();
    const list = map.get(year) || [];
    list.push(post);
    map.set(year, list);
  }
  return [...map.entries()]
    .map(([year, list]) => ({ year, posts: list }))
    .sort((a, b) => b.year - a.year);
}
