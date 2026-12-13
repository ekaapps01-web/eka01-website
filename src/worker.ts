interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  EKA01_VOTES?: {
    get(key: string): Promise<string | null>;
    put(key: string, value: string): Promise<void>;
  };
}

const VOTES_KEY = "more_to_come_votes";

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/votes") {
      if (!env.EKA01_VOTES) {
        return json({ votes: {}, kvConfigured: false });
      }

      const raw = await env.EKA01_VOTES.get(VOTES_KEY);
      const votes: Record<string, number> = raw ? JSON.parse(raw) : {};

      if (request.method === "GET") {
        return json({ votes, kvConfigured: true });
      }

      if (request.method === "POST") {
        try {
          const body = (await request.json()) as { slug?: string; delta?: number };
          const slug = typeof body.slug === "string" ? body.slug.trim() : "";
          const delta = body.delta === -1 ? -1 : 1;

          if (!/^[a-z0-9-]{1,40}$/.test(slug)) {
            return json({ error: "Invalid slug" }, 400);
          }

          const nextCount = Math.max(0, (Number(votes[slug]) || 0) + delta);
          votes[slug] = nextCount;
          await env.EKA01_VOTES.put(VOTES_KEY, JSON.stringify(votes));
          return json({ slug, count: nextCount, votes });
        } catch {
          return json({ error: "Invalid request" }, 400);
        }
      }

      return json({ error: "Method not allowed" }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};
