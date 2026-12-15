import rss from '@astrojs/rss';
import { getPosts } from '../lib/posts';
import { SITE } from '../data/site';

export async function GET() {
  const posts = await getPosts();
  return rss({
    title: SITE.blogName, description: SITE.description, site: SITE.url,
    customData: '<language>en-nz</language>',
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/`, categories: p.data.tags, author: 'Riley Bylsma' })),
  });
}
