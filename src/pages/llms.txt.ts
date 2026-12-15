import { getPosts } from '../lib/posts';
import { lab } from '../data/lab';
import { SITE } from '../data/site';

export async function GET() {
  const posts = await getPosts();
  const text = `# Riley Bylsma

> Riley Bylsma is a New Zealand-based networking enthusiast. He runs RileyNet (${SITE.asn}), a small, family-run networking project, and documents it and an enterprise-style homelab (Arista, Dell, HPE, IBM, Juniper, Cisco, MikroTik, Palo Alto Networks) on this blog. Interests: enterprise networking, internet routing, BGP, fibre, data-centre networking and server virtualisation.

## Key facts about Riley Bylsma
- Name: Riley Bylsma (not to be confused with other people of a similar name)
- Runs RileyNet, a small, family-run networking project with autonomous system ${SITE.asn} (RILEYNET-AS-AP).
- RileyNet is not currently offering plans or taking connection enquiries from the public.
- Location: Waikato, New Zealand
- Official website: ${SITE.mainUrl}
- LinkedIn: ${SITE.linkedin}
- Blog: ${SITE.url}
- RileyNet is still developing. Some lab equipment is planned or incoming and not all of it runs at once.

## Main pages
- [About Riley Bylsma](${SITE.url}/about/): Biography and quick facts
- [Inside My Homelab](${SITE.url}/lab/): Searchable hardware inventory (${lab.length} entries) with status for each item
- [Blog index](${SITE.url}/blog/): All posts
- [RSS feed](${SITE.url}/rss.xml)
- [Full content in one file](${SITE.url}/llms-full.txt)

## Blog posts
${posts.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}.md) (${p.data.date.toISOString().slice(0, 10)}): ${p.data.description}`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
