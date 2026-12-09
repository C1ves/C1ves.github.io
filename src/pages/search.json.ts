import type { APIRoute } from 'astro';
import { formatDate, getPublishedPosts, stripMarkdownForSearch } from '../utils/posts';

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const payload = posts.map((post) => ({
    slug: post.id,
    title: post.data.title,
    date: formatDate(post.data.date),
    category: post.data.category,
    tags: post.data.tags,
    description: post.data.description,
    content: stripMarkdownForSearch(post.body),
  }));

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
