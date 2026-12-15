# Riley Bylsma's blog (blog.rileynet.stream)

## Post something new
1. On GitHub, open `src/content/blog/` and choose Add file > Create new file (or upload a `.md` file).
2. Copy the top of `POST-TEMPLATE.txt` (the part between the `---` lines), fill it in, then write your post below it.
3. Images: upload to `public/images/` and use `![what the image shows](/images/name.jpg)`.
4. Commit. The site rebuilds and goes live in about a minute. Set `draft: true` to save without publishing.

## Add or change homelab hardware
Edit `src/data/lab.ts`. Copy an existing block, change it, commit. Items marked `detail: true` get their own page.

## Deploy (one time)
1. Create a GitHub repo and upload everything in this folder (not node_modules or dist).
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git > pick the repo.
3. Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`. Add environment variable `NODE_VERSION` = `22`.
4. In the project's Custom domains tab, add `blog.rileynet.stream`.

## Get found (one time)
- Google Search Console: add the property for `blog.rileynet.stream`, verify with the DNS TXT record, submit `sitemap-index.xml`.
- Bing Webmaster Tools: do the same (Bing powers a lot of AI search).
- Link to the blog from rileynet.stream and LinkedIn, and link back from the blog (already done).

## What's new in this version
- Site-wide search at `/search/` (Pagefind). It builds automatically with `npm run build`, so Cloudflare settings do not change.
- Rack photo on the homepage and the lab page. Pins are set in `src/data/rack.ts`. To swap the photo, replace the four `rack-*.webp/jpg` files in `public/images/`.
- Lab status panel on the homepage (built from `src/data/lab.ts`), topic pages at `/tags/`, table of contents, reading progress, copy buttons on code, previous/next and related posts.
- Strip location data from any photo before you upload it. The rack photo here has none.
