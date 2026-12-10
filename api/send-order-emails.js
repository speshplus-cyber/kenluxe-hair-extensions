const OWNER_EMAIL = process.env.KENLUXE_ORDER_EMAIL || "kenluxehair@gmail.com";

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 512 * 1024) {
        reject(new Error("Payload too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function isValidEmail(val) {
  return typeof val === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

function buildRowsHtml(rows) {
  return rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#555;font-weight:600;width:38%;vertical-align:top;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #eee;color:#111;">${escapeHtml(value)}</td></tr>`
    )
    .join("");
}

function wrapKenLuxeEmail(title, intro, rows) {
  return `<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#f7f4f8;font-family:Arial,Helvetica,sans-serif;color:#1b1520;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #eadff0;">
    <div style="background:#140f17;padding:24px 28px;text-align:center;">
      <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#e7c873;font-weight:700;">KenLuxe Hair Extensions</div>
      <h1 style="margin:8px 0 0;font-size:22px;color:#ffffff;font-weight:700;">${escapeHtml(title)}</h1>
    </div>
    <div style="padding:24px 28px;">
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#3d3345;">${escapeHtml(intro)}</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;background:#fbf9fc;border-radius:10px;overflow:hidden;">
        ${buildRowsHtml(rows)}
      </table>
      <div style="margin-top:22px;padding:14px 16px;background:#faf5e8;border-radius:10px;font-size:12px;color:#4a3b14;line-height:1.5;">
        <strong>Boutique &amp; Studio:</strong> 4604 Runnymeade Rd, Owings Mills, MD 21117, USA<br/>
        <strong>Concierge:</strong> +1 (443) 544-4482 &bull; ${escapeHtml(OWNER_EMAIL)}
      </div>
    </div>
  </div>
</body></html>`;
}

async function sendViaResend({ apiKey, from, to, replyTo, subject, html }) {
  const payload = { from, to: [to], subject, html };
  if (replyTo) payload.reply_to = replyTo;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok, id: j.id || "", error: j.message || "" };
}

module.exports = async function handler(req, res) {
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }
  if (req.method !== "POST") {
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { ok: false, error: "Invalid JSON request body." });
  }

  const customerEmail = isValidEmail(body.customerEmail) ? body.customerEmail.trim() : "";
  const customerName = String(body.customerName || "Valued Client").trim();
  const orderNumber = String(body.orderNumber || "KL-ORDER").trim();
  const kind = body.kind === "booking" ? "booking" : "order";
  const fields = body.fields && typeof body.fields === "object" ? body.fields : {};
  const rows = Object.entries(fields).map(([k, v]) => [k, String(v ?? "")]);

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    return sendJson(res, 200, {
      ok: true,
      configured: false,
      ownerSent: false,
      customerSent: false,
      reason: "RESEND_API_KEY not configured; using FormSubmit owner notification + Stripe customer receipt."
    });
  }

  const fromAddress = process.env.KENLUXE_FROM_EMAIL || "KenLuxe Hair Extensions <onboarding@resend.dev>";

  try {
    const ownerSubject =
      kind === "booking"
        ? `PAID Booking #${orderNumber} — ${customerName}`
        : `PAID KenLuxe Order #${orderNumber} — ${fields["Total Paid"] || ""}`.trim();
    const ownerHtml = wrapKenLuxeEmail(
      kind === "booking" ? `New Paid Studio Booking #${orderNumber}` : `New Paid Order #${orderNumber}`,
      `A customer has completed payment at KenLuxe Hair Extensions. Full fulfillment details are below:`,
      rows
    );

    const tasks = [
      sendViaResend({
        apiKey: resendApiKey,
        from: fromAddress,
        to: OWNER_EMAIL,
        replyTo: customerEmail || undefined,
        subject: ownerSubject,
        html: ownerHtml
      })
    ];

    if (customerEmail) {
      const custSubject =
        kind === "booking"
          ? `Your KenLuxe Appointment Is Confirmed (#${orderNumber})`
          : `Your KenLuxe Hair Extensions Order Confirmation (#${orderNumber})`;
      const custHtml = wrapKenLuxeEmail(
        kind === "booking" ? `Appointment Confirmed (#${orderNumber})` : `Thank You For Your Order (#${orderNumber})`,
        `Hello ${customerName}, thank you for shopping with KenLuxe Hair Extensions! We have received your payment and our Owings Mills boutique is preparing your order.`,
        rows
      );
      tasks.push(
        sendViaResend({
          apiKey: resendApiKey,
          from: fromAddress,
          to: customerEmail,
          replyTo: OWNER_EMAIL,
          subject: custSubject,
          html: custHtml
        })
      );
    }

    const [ownerRes, custRes] = await Promise.all(tasks);
    return sendJson(res, 200, {
      ok: Boolean(ownerRes?.ok),
      configured: true,
      ownerSent: Boolean(ownerRes?.ok),
      customerSent: Boolean(custRes?.ok),
      ownerError: ownerRes?.error || "",
      customerError: custRes?.error || ""
    });
  } catch (err) {
    console.error("[KenLuxe Email] Send failed:", err?.message || err);
    return sendJson(res, 500, { ok: false, error: "Failed to dispatch emails." });
  }
};
