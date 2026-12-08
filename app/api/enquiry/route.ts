// Website enquiry -> Brandsdoor CRM.
// The browser posts here; this server route adds the API key (which must stay secret) and forwards the
// enquiry to indiadealss_backend, which saves it as a new website lead in the Brandsdoor CRM.
//
// Server settings (.env.local / Vercel project settings):
//   CRM_API_URL       backend API base, default https://api.indiadealsgroup.com/api
//   CRM_FORM_API_KEY  the backend's FORM_API_KEY

const API = (process.env.CRM_API_URL || "https://api.indiadealsgroup.com/api").replace(/\/$/, "");

const FIELDS = ["name", "phone", "email", "service", "website", "message", "page"] as const;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, message: "Invalid request" }, { status: 400 });
  }

  // honeypot: people never see this field, bots fill it in. Pretend it worked.
  if (typeof body.company_url === "string" && body.company_url.trim()) {
    return Response.json({ success: true });
  }

  const enquiry: Record<string, string> = {};
  for (const k of FIELDS) if (typeof body[k] === "string") enquiry[k] = (body[k] as string).trim().slice(0, 2000);

  try {
    const res = await fetch(`${API}/form/brandsdoor-enquiry`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CRM_FORM_API_KEY ? { "x-api-key": process.env.CRM_FORM_API_KEY } : {}),
      },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(10_000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) console.error("CRM enquiry rejected:", res.status, data?.message);
    // validation messages (400) are safe to show; anything else gets a generic message
    const message = res.status === 400 ? data?.message : res.ok ? undefined : "Could not send your enquiry right now.";
    return Response.json({ success: res.ok, message }, { status: res.ok ? 201 : res.status === 400 ? 400 : 502 });
  } catch (err) {
    console.error("CRM enquiry failed:", err);
    return Response.json({ success: false, message: "Could not send your enquiry right now." }, { status: 502 });
  }
}
