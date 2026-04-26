import { getStore } from "@netlify/blobs";

export default async (req, context) => {
  const store = getStore("weekly-plans");
  const url = new URL(req.url);
  const week = url.searchParams.get("week") || "default";

  if (req.method === "GET") {
    try {
      const data = await store.get(week, { type: "json" });
      return Response.json(data || {});
    } catch {
      return Response.json({});
    }
  }

  if (req.method === "POST") {
    const body = await req.json();
    await store.setJSON(week, body);
    return Response.json({ success: true });
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: "/api/plan",
};
