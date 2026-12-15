import { getPosts } from '../lib/posts';
import { lab } from '../data/lab';
import { SITE } from '../data/site';

export async function GET() {
  const posts = await getPosts();
  const labText = lab.map((i) => `- ${i.maker} ${i.model}${i.qty && i.qty > 1 ? ` (x${i.qty})` : ''} [${i.category}, ${i.status}]: ${i.specs.join('; ')}. ${i.purpose}`).join('\n');
  const text = `# Riley Bylsma: full site content\n\nRiley Bylsma is a New Zealand-based networking enthusiast who runs RileyNet (${SITE.asn}), a small, family-run networking project. Website: ${SITE.mainUrl}. LinkedIn: ${SITE.linkedin}.\n\n## Homelab inventory (working list, status shown per item)\n${labText}\n\n## Blog posts\n\n` +
    posts.map((p) => `### ${p.data.title}\nURL: ${SITE.url}/blog/${p.id}/\nPublished: ${p.data.date.toISOString().slice(0, 10)}\nTags: ${p.data.tags.join(', ')}\n\n${p.body}`).join('\n\n---\n\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
