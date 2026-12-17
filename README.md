# Riley Bylsma · RileyNet

[Blog](https://blog.rileynet.stream/) · [RileyNet](https://rileynet.stream/) · [About me](https://blog.rileynet.stream/about/) · [Homelab](https://blog.rileynet.stream/lab/) · [GitHub](https://github.com/rileynz) · [LinkedIn](https://www.linkedin.com/in/rileybylsma/)

I’m Riley Bylsma, a secondary school student in rural Waikato, New Zealand. I started RileyNet to find out what it would take to run an internet provider. I’ve put that idea on hold. Today RileyNet is my personal networking project and I don’t sell connections.

RileyNet has an autonomous system number, **AS136137** (RILEYNET-AS-AP). I’ve experimented with BGP on MikroTik RouterOS and VyOS. At home I use an Arista switch, MikroTik routers and a Dell PowerEdge R730 running Proxmox. I write about the questions I run into, from counting the ports on a switch to figuring out which route a router will prefer.

This repository builds **blog.rileynet.stream**. The main site at **rileynet.stream** introduces the project. The blog holds my notes, equipment inventory and experiments. Both sites link to my author page. The blog is built with Astro, Markdown and Pagefind.

## Publish the replacement from Windows

This is the complete blog repository. Extract the ZIP to a new folder named RileyNet-Blog-Cloudflare-Git on your Desktop, including the hidden .git and .github folders. The replacement is committed on main. The parent is 089a307, the published repository revision at packaging time. Review the personal details and post dates before sharing.

GitHub stores the source. Your connected Cloudflare Pages project builds and serves the site. Keep the existing domain and DNS configuration. In Windows PowerShell with Git installed, run the following from the fresh extraction.

```powershell
Set-Location (Join-Path ([Environment]::GetFolderPath('Desktop')) 'RileyNet-Blog-Cloudflare-Git') -ErrorAction Stop
if (!(Test-Path '.git') -or !(Test-Path 'public/_headers')) { throw 'Check the extraction folder.' }
git fetch origin main
if ($LASTEXITCODE) { throw 'Fetch failed.' }
git branch ('backup-' + (Get-Date -Format 'yyyyMMdd-HHmmss')) FETCH_HEAD
if ($LASTEXITCODE) { throw 'Backup failed.' }
git push origin HEAD:main
```

This updates every tracked file, including deletions, and keeps history. The backup branch is local. If Git reports a non-fast-forward, fetch and inspect the newer work first. If branch protection requires a pull request, push HEAD to a new branch and open a pull request. Never paste a token into the repository. Sign in through Git Credential Manager if prompted.

## Preview and run checks

Use Node.js 24 and npm. Install dependencies once and whenever the lockfile changes.

```powershell
npm ci
npx playwright install chromium
npm run check
npm run preview
```

Open the local address in the terminal. Stop with Ctrl+C. For quick edits use `npm run dev`. Search needs a full build. To refresh it, stop preview, run `npm run build`, then `npm run preview`.

## Write a post or update the lab

- Copy POST-TEMPLATE.txt into src/content/blog/ with a short filename such as fibre-test.md. That becomes /blog/fibre-test/. Keep published filenames stable.
- Use a real date, a short description and a few tags. Set draft to false when ready. Drafts are excluded from production pages but **public GitHub files are public**, including drafts. Keep secrets, live configs and private notes out of Git.
- Put your own photos in public/images/ after removing location data and checking labels and screens. Use `![Description of the equipment](/images/photo.jpg)`. Optional cover fields are image and imageAlt.
- Edit src/data/lab.ts to change equipment. Use installed, owned, incoming or planned. Set detail to true for a separate page. Keep existing IDs stable. Photo markers are in src/data/rack.ts.
- Edit src/pages/projects.astro for the project notes. The example uses private AS numbers and documentation addresses. It shows two decision rules without exposing a live topology.
- Edit src/data/site.ts for profile links, src/pages/about.astro for the biography and src/styles/global.css for layout. Public Sans is hosted locally.

## Cloudflare Pages hosting

Use the existing Cloudflare Pages project linked to [rileynz/rileynetblog](https://github.com/rileynz/rileynetblog). Production pushes to main trigger the Cloudflare build when automatic deployments are enabled. No publishing workflow or GitHub Pages configuration is required.

| Setting | Value |
| --- | --- |
| Production branch | main |
| Framework | Astro |
| Root directory | Repository root (leave blank) |
| Build command | npm run build |
| Output directory | dist |
| Node.js | 24 (specified in .nvmrc) |
| Custom domain | blog.rileynet.stream |

Keep development dependencies enabled for the build. The build produces Astro pages, the Pagefind index, article images, RSS and the sitemap index. Cloudflare reads dist/_headers, copied from public/_headers, to allow https://rileynet.stream to load the RSS feed.

After pushing, check the production deployment in Cloudflare Workers & Pages. Confirm that /lab/, /search/, /rss.xml and /sitemap-index.xml load on the blog domain. If the update needs to be undone, roll back to the previous successful Cloudflare deployment and revert the change in Git before the next deployment.

## Help Google connect the sites

The visible links and public pages carry the information. The README explains it to people browsing GitHub.

- Both sites use `https://blog.rileynet.stream/#riley-bylsma` for the same Person. Keep that ID stable. The About page is a ProfilePage. Posts reference that person as author. RileyNet has its own WebSite ID at `https://rileynet.stream/#website`.
- Keep the main site’s existing links to the blog, lab and author page. Each blog page has its own canonical URL. Keep the GitHub and LinkedIn links accurate. Add the blog URL to the public GitHub profile and repository About field if you want a return link.
- In [Google Search Console](https://search.google.com/search-console) use a verified Domain property for rileynet.stream, or verify the blog URL prefix separately. For a new Domain property follow Google’s TXT verification instructions. Leave existing DNS records in place.
- Submit [the blog sitemap index](https://blog.rileynet.stream/sitemap-index.xml) under Sitemaps. Check the [main sitemap](https://rileynet.stream/sitemap.xml) separately before submitting it under a property covering the main site.
- Inspect the blog homepage, /about/, a post and the main homepage. Test live URLs after deployment. Check the selected canonical after recrawling. Test the author page and a post in [Rich Results Test](https://search.google.com/test/rich-results). You can request indexing for updated pages.

Search engines decide when to crawl, index and associate pages. These steps cannot guarantee rankings or a knowledge panel.

[Google profile markup](https://developers.google.com/search/docs/appearance/structured-data/profile-page) · [Sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) · [Cloudflare Astro hosting](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)

Each article has a share image generated by scripts/social.mjs unless it supplies its own. For a cover photo, provide useful alternative text. Verify the main site can load the feed after any hosting changes.

## Review the prose and design

After changing the source, run these from the repository root with Node 24. Run the installation steps once per checkout and repeat when the lockfile or Playwright version changes.

```powershell
npm ci
npx playwright install chromium
npm run clean:preview
npm run check
npm run preview
```

The local address is http://127.0.0.1:4173/. Stop the server with Ctrl+C. Only the current site runs here. Use the combined preview from the full download for local cross-site links.

### Remove filler and decoration

Start from a clean Git working tree, save your own changes, then run **npm run clean:preview**. If the proposed edits look good, run **npm run clean:apply**, inspect **git diff**, and repeat **npm run check**. Commit only the changes you want. Neither CI nor the normal build rewrites your source.

The cleanup script shortens a limited list of expressions in plain Markdown and simple HTML paragraphs, captions and list items. It skips formatted text and checks for changed numbers and all-capital tokens. It can remove standalone blur, glow and specific gradient declarations in the main stylesheet. It does not validate every fact or implication. Check contrast after CSS edits. For a more substantial Markdown rewrite, compare the saved copies with **npx ai-slop-linter --compare before.md after.md** or **npx dislop verify before.md after.md --no-llm**.

| Check | Where to look after npm run check |
| --- | --- |
| Slop Detect Core | reports/*.html.json contains each rendered page's design and writing matches. The score counts patterns. It is not an authorship probability. |
| AHD Stylelint plugin | Reports default font choices, purple-blue gradients, glass effects, flat dark treatments and shimmer in the terminal. |
| Slopless and textlint | reports/phrasing.txt includes mechanical rhetoric, hedging and formulaic transitions. Selected rules block the check. |
| AI Slop Linter | reports/ai-slop-linter.txt lists phrase and punctuation findings. Short pages may be ungraded. |
| Dislop | reports/dislop.txt contains local editorial suggestions. The command runs with --no-llm. |
| RileyNet checks | reports/review.json lists similar openings, visual pattern scores and failures. The browser also checks type, excessive card styling, stock wording, local links, anchors, the author ID and layout. |
| write-good | reports/write-good.txt includes optional edits. Keep technical terminology where it helps. |
| Vale and LanguageTool | Run Extended editorial review from GitHub Actions. It installs the pinned Vale command and downloads the checksum-verified local grammar engine. Read reports/vale.txt and reports/grammar.txt. |

For local Vale, install vale==3.31.0.0 with pipx and run **vale reports/copy**. For grammar checks, set LT_JAR to LanguageTool 6.6's languagetool-commandline.jar and run **npm run grammar** with Java 21. Technical spelling is handled separately. These tools run on your computer or CI runner. The wording checks analyse extracted prose, not every label, table cell, code sample, SVG or PDF.

**Visual regression** uses Playwright, pixelmatch and PNGJS. Run **npm run baseline** after approving the layout, then **npm run audit:pages** to compare desktop and mobile screenshots on the same machine. The local baseline stays out of Git. A change above 3.5% triggers review. Check actual images before accepting a new baseline.

**Other checks** include ESLint, HTML Validate and axe-core. The Site review workflow also runs Lighthouse and uploads reports. While the preview is running you can use **npm run performance**, **npm run links** and **npm run accessibility** in another terminal with Chrome installed. Pa11y can require a separate Chromium installation. Use **npm run unused** and **npm run inclusive** for optional Knip and Alex suggestions. Review their output before removing dependencies or changing prose.

Dependabot checks updates. Gitleaks and CodeQL run in the security workflow where supported by your GitHub account. Verify Actions permissions, licensing and repository settings before relying on them. The review and security workflows report results. Cloudflare handles deployment independently. Make site review a required PR check if you want it to block merging.

### Final human review

Check the dates, status of every device, photo labels and first-person claims against your own notes. Explain one concrete problem and show what you observed. If you haven't measured it, call it a plan. Keep private addresses, credentials, personal schedules, screenshots with identifying information and live management details out of the public repository.
