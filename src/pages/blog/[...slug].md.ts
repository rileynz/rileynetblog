import type { APIRoute } from 'astro';
import { getPosts } from '../../lib/posts';
import { SITE } from '../../data/site';

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

// A clean Markdown copy of every post, easy for AI tools and scrapers to read.
export const GET: APIRoute = ({ props }) => {
  const { post } = props as any;
  const d = post.data;
  const text = `# ${d.title}\n\nAuthor: Riley Bylsma (${SITE.url}/about/)\nPublished: ${d.date.toISOString().slice(0, 10)}\nURL: ${SITE.url}/blog/${post.id}/\nSummary: ${d.description}\n\n${post.body}\n`;
  return new Response(text, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
