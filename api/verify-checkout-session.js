function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    console.error("[KenLuxe Stripe] Missing STRIPE_SECRET_KEY environment variable.");
    return sendJson(res, 500, { ok: false, error: "Payment gateway is not configured." });
  }

  let sessionId = "";
  try {
    const reqUrl = new URL(req.url || "", "https://www.kenluxehair.com");
    sessionId = (reqUrl.searchParams.get("session_id") || "").trim();
  } catch {
    sessionId = "";
  }

  if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) {
    return sendJson(res, 400, { ok: false, error: "Invalid Stripe session_id parameter." });
  }

  try {
    const stripeRes = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${secretKey}`
      }
    });

    const session = await stripeRes.json();
    if (!stripeRes.ok) {
      console.error("[KenLuxe Stripe] Verify session failed:", session?.error?.message || stripeRes.status);
      return sendJson(res, stripeRes.status, {
        ok: false,
        error: session?.error?.message || "Unable to verify Stripe payment session."
      });
    }

    const paid = session.payment_status === "paid";
    const shipAddr = session.shipping_details?.address || session.collected_information?.shipping_details?.address || null;
    const formattedStripeShipping = shipAddr
      ? [shipAddr.line1, shipAddr.line2, shipAddr.city, shipAddr.state, shipAddr.postal_code, shipAddr.country].filter(Boolean).join(", ")
      : "";
    return sendJson(res, 200, {
      ok: true,
      id: session.id,
      paid,
      status: session.status,
      paymentStatus: session.payment_status,
      amountTotal: session.amount_total,
      currency: session.currency,
      paymentIntentId: typeof session.payment_intent === "string" ? session.payment_intent : "",
      customerEmail: session.customer_details?.email || session.customer_email || "",
      customerName: session.shipping_details?.name || session.customer_details?.name || "",
      customerPhone: session.customer_details?.phone || "",
      shippingAddress: formattedStripeShipping,
      metadata: session.metadata || {}
    });
  } catch (err) {
    console.error("[KenLuxe Stripe] Verify error:", err?.message || err);
    return sendJson(res, 500, { ok: false, error: "Unexpected error verifying Stripe payment." });
  }
};
