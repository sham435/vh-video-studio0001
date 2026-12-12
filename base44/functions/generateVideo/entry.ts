import { createClientFromRequest } from "npm:@base44/sdk";

// Video generation via the Base44 AI Gateway (OpenAI-compatible /videos API).
// Actions:
//   { action: "start", model, prompt, seconds?, size?, image_url? } -> { id, status }
//   { action: "status", id } -> gateway job payload (proxied verbatim)
Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const { baseURL, token, headers } = base44.asServiceRole.aiGateway.connection();
    const auth = { ...headers, Authorization: `Bearer ${token}` };

    if (body.action === "status") {
      const id = String(body.id || "");
      if (!id) {
        return Response.json({ error: "Missing video job id" }, { status: 400 });
      }
      const r = await fetch(`${baseURL}/videos/${encodeURIComponent(id)}`, { headers: auth });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        return Response.json(
          { error: data?.error?.message || data?.message || `Gateway error ${r.status}`, data },
          { status: 502 },
        );
      }
      return Response.json({ status: "ok", data });
    }

    const model = String(body.model || "veo_3_1_fast");
    const prompt = String(body.prompt || "").trim();
    if (!prompt) {
      return Response.json({ error: "Prompt is required" }, { status: 400 });
    }
    const payload: Record<string, unknown> = {
      model,
      prompt,
      seconds: Number(body.seconds || 8),
    };
    if (body.size) payload.size = String(body.size);
    if (body.image_url) payload.image_url = String(body.image_url);

    const r = await fetch(`${baseURL}/videos`, {
      method: "POST",
      headers: { ...auth, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      const msg = data?.error?.message || data?.message || `Gateway error ${r.status}`;
      const quota = /quota|limit of integrations|insufficient/i.test(msg);
      return Response.json({ error: msg, data }, { status: quota ? 429 : 502 });
    }
    return Response.json({ id: data.id, status: data.status || "queued", data });
  } catch (error) {
    return Response.json({ error: String((error as Error)?.message || error) }, { status: 500 });
  }
});
