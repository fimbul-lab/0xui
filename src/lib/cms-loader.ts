// Loads blog posts from the Fimbul CMS at build time. Posts are static, so a
// post published in the CMS shows up on the next build.
import type { Loader } from "astro/loaders";
import type { MarkdownHeading } from "astro";
import { fromHtml } from "hast-util-from-html";
import { toHtml } from "hast-util-to-html";
import { toString } from "hast-util-to-string";
import GithubSlugger from "github-slugger";
import { z } from "astro/zod";

/** The CMS's 0xui domain. Its posts list and post endpoints hang off this. */
const API = "https://cms.fimbul.io/api/v1/domains/2";
const SITE = "https://0xui.io";

// hast's types come from the parser, not @types/hast: the hast utilities pin
// their own copy, and a second one makes their node types incompatible.
type Root = ReturnType<typeof fromHtml>;
type Node = Root | Root["children"][number];
type Element = Extract<Node, { type: "element" }>;

/** A post as the list endpoint returns it. Only the fields used here. */
const PostList = z.object({
  data: z.array(z.object({ slug: z.string() })),
  links: z.object({ next: z.string().nullable() }),
});

/** A post as the single post endpoint returns it. Only the fields used here. */
const Post = z.object({
  data: z.object({
    slug: z.string(),
    title: z.string(),
    excerpt: z.string(),
    published_at: z.string(),
    reading_time: z.number(),
    author: z
      .object({
        name: z.string(),
        avatar: z.string().nullable(),
        job_title: z.string().nullable(),
      })
      .nullable(),
    html: z.string(),
    seo: z.object({ description: z.string().nullable() }).nullable(),
  }),
});

async function get<T extends z.ZodType>(url: string, schema: T): Promise<z.infer<T>> {
  // A read-only key from the CMS (Content domains, API keys). Without it the
  // CMS refuses single posts to anything but the site itself.
  const key: unknown = import.meta.env.CMS_API_KEY;
  const headers = new Headers({ Accept: "application/json" });
  if (typeof key === "string" && key) {
    headers.set("Authorization", `Bearer ${key}`);
  }
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`CMS request failed: ${response.status} ${response.statusText} (${url})`);
  }
  return schema.parse(await response.json());
}

/** Every page of the posts list. */
async function listSlugs(): Promise<Array<string>> {
  const slugs: Array<string> = [];
  let url: string | null = `${API}/posts`;
  while (url) {
    const page: z.infer<typeof PostList> = await get(url, PostList);
    slugs.push(...page.data.map((post) => post.slug));
    url = page.links.next;
  }
  return slugs;
}

/**
 * The post body, ready to render: headings get ids for "On this page", and
 * links to 0xui.io become relative and open in the same tab.
 */
function prepare(html: string) {
  const tree = fromHtml(html, { fragment: true });
  const slugger = new GithubSlugger();
  const headings: Array<MarkdownHeading> = [];

  const visit = (node: Node) => {
    if (node.type !== "root" && node.type !== "element") {
      return;
    }
    if (node.type === "element") {
      const depth = /^h([1-6])$/.exec(node.tagName)?.[1];
      if (depth) {
        const text = toString(node);
        const slug = slugger.slug(text);
        node.properties.id = slug;
        headings.push({ depth: Number(depth), slug, text });
      }
      if (node.tagName === "a") {
        sameSite(node);
      }
    }
    node.children.forEach(visit);
  };
  visit(tree);

  return { html: toHtml(tree), headings };
}

function sameSite(link: Element) {
  const href = link.properties.href;
  if (typeof href !== "string" || !href.startsWith(`${SITE}/`)) {
    return;
  }
  const url = new URL(href);
  link.properties.href = `${url.pathname}${url.search}${url.hash}`;
  delete link.properties.target;
  delete link.properties.rel;
}

export function cmsLoader(): Loader {
  return {
    name: "fimbul-cms",
    async load({ store, parseData, logger }) {
      // CI checks the site without talking to the CMS, so it needs no key.
      if (import.meta.env.SKIP_CMS) {
        store.clear();
        logger.warn("SKIP_CMS is set: building without blog posts");
        return;
      }
      const slugs = await listSlugs();
      const posts = await Promise.all(
        slugs.map(async (slug) => (await get(`${API}/posts/${slug}`, Post)).data),
      );

      store.clear();
      for (const post of posts) {
        const data = await parseData({
          id: post.slug,
          data: {
            title: post.title,
            description: post.seo?.description || post.excerpt,
            date: post.published_at,
            readTime: post.reading_time,
            author: post.author ?? undefined,
          },
        });
        const { html, headings } = prepare(post.html);
        store.set({ id: post.slug, data, rendered: { html, metadata: { headings } } });
      }
      logger.info(`Loaded ${posts.length} posts`);
    },
  };
}
