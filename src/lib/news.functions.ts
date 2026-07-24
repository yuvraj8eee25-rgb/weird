import { createServerFn } from "@tanstack/react-start";

export type HotTopic = {
  title: string;
  description: string;
  url: string;
  source: string;
  publishedAt: string;
  image?: string;
};

const FALLBACK: HotTopic[] = [
  {
    title: "Global AI regulation talks stall over enforcement rules",
    description:
      "Delegates disagree on liability for foundation model developers and the role of independent audits.",
    url: "https://example.com/ai-regulation",
    source: "Sample Feed",
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Cities pilot congestion pricing to fund transit expansion",
    description:
      "Early results are mixed: revenue targets met, but small businesses report initial demand shocks.",
    url: "https://example.com/congestion",
    source: "Sample Feed",
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Universities rethink admissions as standardized testing rebounds",
    description:
      "Several selective schools reintroduce test requirements, citing predictive validity concerns.",
    url: "https://example.com/admissions",
    source: "Sample Feed",
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Nuclear microreactors approved for first commercial rollout",
    description:
      "Regulators greenlight small modular designs for industrial parks after a decade-long review.",
    url: "https://example.com/nuclear",
    source: "Sample Feed",
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Remote work debate reignites as major banks recall staff",
    description:
      "Productivity data cited by both sides paints a fragmented picture across roles and tenure.",
    url: "https://example.com/remote-work",
    source: "Sample Feed",
    publishedAt: new Date().toISOString(),
  },
  {
    title: "Youth social media bans expand — evidence base still thin",
    description:
      "New laws impose age limits while researchers caution against overinterpreting correlational studies.",
    url: "https://example.com/social-media",
    source: "Sample Feed",
    publishedAt: new Date().toISOString(),
  },
];

let cache: { at: number; items: HotTopic[] } | null = null;
const TTL_MS = 15 * 60 * 1000;

export const getHotTopics = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ items: HotTopic[]; live: boolean }> => {
    const key = process.env.GNEWS_API_KEY;
    if (!key) return { items: FALLBACK, live: false };

    if (cache && Date.now() - cache.at < TTL_MS) {
      return { items: cache.items, live: true };
    }

    try {
      const url = new URL("https://gnews.io/api/v4/top-headlines");
      url.searchParams.set("category", "general");
      url.searchParams.set("lang", "en");
      url.searchParams.set("max", "9");
      url.searchParams.set("apikey", key);
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`GNews ${res.status}`);
      const data = (await res.json()) as {
        articles: Array<{
          title: string;
          description: string;
          url: string;
          image?: string;
          publishedAt: string;
          source: { name: string };
        }>;
      };
      const items: HotTopic[] = data.articles.map((a) => ({
        title: a.title,
        description: a.description ?? "",
        url: a.url,
        image: a.image,
        publishedAt: a.publishedAt,
        source: a.source?.name ?? "Unknown",
      }));
      cache = { at: Date.now(), items };
      return { items, live: true };
    } catch (err) {
      console.error("[hot-topics] fetch failed", err);
      return { items: FALLBACK, live: false };
    }
  },
);
