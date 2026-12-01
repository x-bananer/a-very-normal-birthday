const escapeHtml = (value) =>
  value.replace(/[&<>'"]/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char],
  );

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("allow", "POST");
    return response.status(405).send("Method not allowed");
  }

  const { RESEND_API_KEY, ORGANIZER_EMAIL, RSVP_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !ORGANIZER_EMAIL || !RSVP_FROM_EMAIL) {
    return response.status(503).json({ error: "RSVP email delivery is not configured yet." });
  }

  let payload = request.body;
  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload);
    } catch {
      return response.status(400).json({ error: "Invalid RSVP." });
    }
  }

  const name = typeof payload?.name === "string" ? payload.name.trim().replace(/\s+/g, " ") : "";
  const answer = payload?.answer === "yes" || payload?.answer === "no" ? payload.answer : "";
  if (!name || name.length > 120 || !answer) {
    return response.status(400).json({ error: "Please enter a name and choose an answer." });
  }

  const attendance = answer === "yes" ? "I'M IN" : "CAN'T MAKE IT";
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${RESEND_API_KEY}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: RSVP_FROM_EMAIL,
      to: [ORGANIZER_EMAIL],
      subject: `RSVP: ${attendance} — ${name}`,
      html: `<h1>Birthday RSVP</h1><p><strong>${escapeHtml(name)}</strong> selected <strong>${attendance}</strong>.</p>`,
    }),
  });

  if (!sent.ok) {
    return response.status(502).json({ error: "The RSVP could not be delivered. Please try again later." });
  }

  return response.status(200).json({ ok: true });
}
