export const SITE = {
  url: 'https://blog.rileynet.stream',
  mainUrl: 'https://rileynet.stream',
  name: 'Riley Bylsma',
  blogName: "Riley Bylsma's Blog",
  tagline: 'Networking, RileyNet and homelab notes',
  description:
    'Riley Bylsma writes about RileyNet (AS136137), a small, family-run networking project, and an enterprise-style homelab covering BGP, VyOS, MikroTik, Arista, Proxmox and fibre.',
  linkedin: 'https://www.linkedin.com/in/rileybylsma/',
  asn: 'AS136137',
};

// One consistent identity, referenced from every page and post.
export const personLd = {
  '@type': 'Person',
  '@id': `${SITE.url}/#riley-bylsma`,
  name: 'Riley Bylsma',
  url: `${SITE.url}/about/`,
  mainEntityOfPage: `${SITE.url}/about/`,
  description:
    'Riley Bylsma is a New Zealand-based networking enthusiast who runs RileyNet (AS136137), a small, family-run networking project and homelab, and writes about enterprise networking and internet routing.',
  nationality: { '@type': 'Country', name: 'New Zealand' },
  homeLocation: { '@type': 'Place', name: 'Waikato, New Zealand' },
  sameAs: [SITE.mainUrl, SITE.linkedin],
  knowsAbout: [
    'Enterprise networking', 'Internet routing', 'BGP', 'Autonomous systems', 'IPv4 and IPv6',
    'VyOS', 'MikroTik RouterOS', 'Proxmox VE', 'Fibre networking', 'Data-centre networking', 'Homelab',
  ],
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: SITE.url,
  name: SITE.blogName,
  description: SITE.description,
  inLanguage: 'en-NZ',
  publisher: { '@id': personLd['@id'] },
  author: { '@id': personLd['@id'] },
};
