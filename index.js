const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8' };
const MAX_REPORT_BYTES = 12_000;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/reports') {
      if (request.method !== 'POST') {
        return json({ error: 'Method not allowed.' }, 405);
      }
      const length = Number(request.headers.get('content-length') || 0);
      if (length > MAX_REPORT_BYTES) {
        return json({ error: 'Report is too long.' }, 413);
      }

      try {
        const body = await request.text();
        if (new TextEncoder().encode(body).length > MAX_REPORT_BYTES) {
          return json({ error: 'Report is too long.' }, 413);
        }
        const data = JSON.parse(body);
        const report = {
          type: String(data.type || '').trim().slice(0, 100),
          place: String(data.place || '').trim().slice(0, 180),
          details: String(data.details || '').trim().slice(0, 3000),
          createdAt: new Date().toISOString(),
        };
        if (!report.type || !report.place || !report.details) {
          return json({ error: 'Please include an issue type, place, and description.' }, 400);
        }

        await env.REPORTS.prepare(
          'INSERT INTO reports (issue_type, place, details, created_at) VALUES (?, ?, ?, ?)'
        ).bind(report.type, report.place, report.details, report.createdAt).run();
        return json({ ok: true }, 201);
      } catch {
        return json({ error: 'Could not save this report.' }, 400);
      }
    }

    return env.ASSETS.fetch(request);
  },
};
