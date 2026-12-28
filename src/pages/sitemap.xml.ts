import { getCollection, getEntry } from "astro:content";
import type { APIRoute } from "astro";
import { config } from "../config";
import { tagToSlug } from "../utils/tags";

const encodePath = (path: string) =>
  path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

const toLastmod = (date: Date) => date.toISOString().split("T")[0];

type SitemapEntry = { loc: string; lastmod: string; priority?: string };

// Pages served from other repos on this domain (GitHub Pages project sites).
// Bump lastmod here when the sub-site is redeployed.
const extraPages: SitemapEntry[] = [
  { loc: "/creatures/", lastmod: "2026-12-12" },
  { loc: "/pokedex/", lastmod: "2026-12-28" },
];

export const GET: APIRoute = async () => {
  const posts = await getCollection("posts");
  const sortedPosts = [...posts].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );

  const notes = await getCollection("notes");
  const noteDate = (note: (typeof notes)[number]) =>
    note.data.updatedDate ?? note.data.pubDate;
  const sortedNotes = [...notes].sort(
    (a, b) => noteDate(b).getTime() - noteDate(a).getTime(),
  );

  const postsPerPage = config.pagination.postsPerPage;
  const totalPages = Math.ceil(sortedPosts.length / postsPerPage);
  const latestPostDate = sortedPosts[0]?.data.pubDate ?? new Date();
  const siteLastmod = toLastmod(latestPostDate);

  // Collect all unique tags
  const tags = [...new Set(posts.flatMap((post) => post.data.tags || []))];

  const entries: SitemapEntry[] = [{ loc: "/", lastmod: siteLastmod }];

  // Add pagination pages for the index
  for (let i = 2; i <= totalPages; i++) {
    entries.push({ loc: `/${i}/`, lastmod: siteLastmod });
  }

  // Add category index page
  entries.push({ loc: "/categories/", lastmod: siteLastmod });

  // Add pages hosted outside this repo
  entries.push(...extraPages);

  // Add notes index and individual notes
  entries.push({
    loc: "/notes/",
    lastmod: toLastmod(
      sortedNotes[0] ? noteDate(sortedNotes[0]) : latestPostDate,
    ),
    priority: "0.6",
  });

  sortedNotes.forEach((note) => {
    entries.push({
      loc: encodePath(`/notes/${note.slug}/`),
      lastmod: toLastmod(noteDate(note)),
      priority: "0.6",
    });
  });

  // Add the now page
  const nowPage = await getEntry("pages", "now");
  if (nowPage) {
    entries.push({
      loc: "/now/",
      lastmod: toLastmod(nowPage.data.updated),
      priority: "0.6",
    });
  }

  // Add individual tag pages
  tags.forEach((tag) => {
    const tagPosts = sortedPosts.filter((post) =>
      post.data.tags?.includes(tag),
    );
    const tagLastmod = toLastmod(tagPosts[0]?.data.pubDate ?? latestPostDate);

    entries.push({
      loc: encodePath(`/categories/${tagToSlug(tag)}/`),
      lastmod: tagLastmod,
    });

    const tagPages = Math.ceil(tagPosts.length / postsPerPage);
    for (let i = 2; i <= tagPages; i++) {
      entries.push({
        loc: encodePath(`/categories/${tagToSlug(tag)}/${i}/`),
        lastmod: tagLastmod,
      });
    }
  });

  // Add post URLs
  sortedPosts.forEach((post) => {
    entries.push({
      loc: encodePath(`/posts/${post.slug}/`),
      lastmod: toLastmod(post.data.pubDate),
    });
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    ({ loc, lastmod, priority }) => `  <url>
    <loc>${config.site.url}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority ?? (loc === "/" ? "1.0" : "0.8")}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  return new Response(sitemap, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
