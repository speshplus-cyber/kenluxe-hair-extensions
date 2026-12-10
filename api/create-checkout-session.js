const { BRAND, PROMOS, BOOKING_DEPOSITS, PRODUCTS } = require("./_catalog");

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
      if (size > 1024 * 1024) {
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

function resolveBaseOrigin(req) {
  const proto = (req.headers["x-forwarded-proto"] || "https").split(",")[0].trim();
  const host = (req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  if (
    host === "www.kenluxehair.com" ||
    host === "kenluxehair.com" ||
    host.endsWith(".vercel.app") ||
    host.startsWith("localhost:") ||
    host.startsWith("127.0.0.1:")
  ) {
    return `${proto === "http" ? "http" : "https"}://${host}`;
  }
  return "https://www.kenluxehair.com";
}

function isValidEmail(val) {
  return typeof val === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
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

  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    console.error("[KenLuxe Stripe] Missing STRIPE_SECRET_KEY environment variable.");
    return sendJson(res, 500, { ok: false, error: "Payment gateway is not configured on the server." });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { ok: false, error: "Invalid JSON request body." });
  }

  const origin = resolveBaseOrigin(req);
  const mode = body.mode === "booking" ? "booking" : "cart";
  const params = new URLSearchParams();
  params.set("mode", "payment");

  try {
    if (mode === "booking") {
      const booking = body.booking || {};
      const serviceName = String(booking.service || "").trim();
      const depositUsd = BOOKING_DEPOSITS[serviceName];
      if (!depositUsd || depositUsd <= 0) {
        return sendJson(res, 400, { ok: false, error: "Selected booking service does not require an online deposit." });
      }
      const ref = String(booking.ref || `BK-${Math.floor(10000 + Math.random() * 89999)}`).slice(0, 32);
      const desc = `${booking.hair || "KenLuxe Hair"} (${booking.length || '18"'}) — ${booking.date || "TBD"} at ${booking.time || "TBD"} (${booking.mode || "In-Studio"})`;

      params.set("line_items[0][price_data][currency]", "usd");
      params.set("line_items[0][price_data][product_data][name]", `KenLuxe Deposit: ${serviceName}`);
      params.set("line_items[0][price_data][product_data][description]", desc.slice(0, 450));
      params.set("line_items[0][price_data][unit_amount]", String(Math.round(depositUsd * 100)));
      params.set("line_items[0][quantity]", "1");

      if (isValidEmail(booking.email)) {
        params.set("customer_email", booking.email.trim());
        params.set("payment_intent_data[receipt_email]", booking.email.trim());
      }

      params.set("success_url", `${origin}/book?payment=success&session_id={CHECKOUT_SESSION_ID}`);
      params.set("cancel_url", `${origin}/book?payment=cancelled`);

      params.set("metadata[checkout_mode]", "booking");
      params.set("metadata[booking_ref]", ref);
      params.set("metadata[service]", serviceName.slice(0, 120));
      params.set("metadata[customer_name]", String(booking.name || "Guest").slice(0, 120));
      params.set("metadata[customer_phone]", String(booking.phone || "N/A").slice(0, 60));
      params.set("metadata[appointment]", `${booking.date || ""} ${booking.time || ""}`.trim().slice(0, 100));

      params.set("payment_intent_data[description]", `KenLuxe Appointment Deposit #${ref} — ${serviceName}`.slice(0, 350));
      params.set("payment_intent_data[metadata][booking_ref]", ref);
    } else {
      const items = Array.isArray(body.items) ? body.items : [];
      if (items.length === 0) {
        return sendJson(res, 400, { ok: false, error: "Your shopping bag is empty." });
      }

      const promoCode = String(body.promoCode || "").trim().toUpperCase();
      const promo = PROMOS[promoCode] || null;
      const discountPct = promo ? promo.percent : 0;

      const resolvedItems = [];
      let rawSubtotalUsd = 0;

      for (const rawItem of items.slice(0, 30)) {
        const pid = String(rawItem.productId || "").trim();
        const product = PRODUCTS[pid];
        if (!product) {
          return sendJson(res, 400, { ok: false, error: `Unknown product in bag: ${pid || "missing id"}` });
        }
        const length = String(rawItem.length || "").trim();
        const unitUsd = product.lengths[length] ?? product.basePrice;
        const qty = Math.max(1, Math.min(20, parseInt(rawItem.qty || 1, 10) || 1));
        rawSubtotalUsd += unitUsd * qty;

        const discountedUnitCents = Math.max(50, Math.round(unitUsd * ((100 - discountPct) / 100) * 100));
        const label = promo
          ? `${product.name} (${length || "Standard"}) — ${promoCode} ${discountPct}% OFF`
          : `${product.name} (${length || "Standard"})`;

        resolvedItems.push({
          name: label.slice(0, 200),
          description: `Texture: ${String(rawItem.texture || "Natural").slice(0, 60)} | Color: ${String(rawItem.color || "Natural 1B").slice(0, 40)}`,
          unitCents: discountedUnitCents,
          qty
        });
      }

      const afterDiscountUsd = Math.max(0, rawSubtotalUsd * ((100 - discountPct) / 100));
      const shippingMethod = ["standard", "express", "pickup"].includes(body.shippingMethod)
        ? body.shippingMethod
        : "standard";

      let shippingUsd = 0;
      let shippingLabel = "Complimentary Boutique Studio Pickup (Owings Mills, MD)";
      if (shippingMethod === "standard") {
        shippingUsd = afterDiscountUsd >= BRAND.freeShippingThreshold ? 0 : BRAND.standardShippingFee;
        shippingLabel = shippingUsd === 0 ? "Free Standard Insured Shipping" : "Insured Standard US Shipping (3–5 Days)";
      } else if (shippingMethod === "express") {
        shippingUsd = afterDiscountUsd >= BRAND.expressFreeThreshold ? 0 : BRAND.expressShippingFee;
        shippingLabel = shippingUsd === 0 ? "Complimentary Express Overnight Courier" : "Express Overnight Courier";
      }

      if (shippingUsd > 0) {
        resolvedItems.push({
          name: shippingLabel,
          description: "Signature KenLuxe Insured Delivery",
          unitCents: Math.round(shippingUsd * 100),
          qty: 1
        });
      }

      resolvedItems.forEach((line, idx) => {
        params.set(`line_items[${idx}][price_data][currency]`, "usd");
        params.set(`line_items[${idx}][price_data][product_data][name]`, line.name);
        if (line.description) {
          params.set(`line_items[${idx}][price_data][product_data][description]`, line.description);
        }
        params.set(`line_items[${idx}][price_data][unit_amount]`, String(line.unitCents));
        params.set(`line_items[${idx}][quantity]`, String(line.qty));
      });

      const customer = body.customer || {};
      const orderNumber = String(body.orderNumber || `KL-${Math.floor(100000 + Math.random() * 900000)}`).slice(0, 32);
      const customerName = `${String(customer.fname || "VIP").trim()} ${String(customer.lname || "Client").trim()}`.trim();
      const shippingAddress =
        shippingMethod === "pickup"
          ? "Boutique Studio Pickup (4604 Runnymeade Rd, Owings Mills, MD 21117, USA)"
          : [customer.address, customer.city, customer.state, customer.zip]
              .map((v) => String(v || "").trim())
              .filter(Boolean)
              .join(", ") || "Shipping address collected at Stripe Checkout";

      if (isValidEmail(customer.email)) {
        params.set("customer_email", customer.email.trim());
        params.set("payment_intent_data[receipt_email]", customer.email.trim());
      }
      if (shippingMethod !== "pickup") {
        params.set("shipping_address_collection[allowed_countries][0]", "US");
        params.set("shipping_address_collection[allowed_countries][1]", "CA");
        params.set("shipping_address_collection[allowed_countries][2]", "GB");
      }
      params.set("phone_number_collection[enabled]", "true");
      params.set("success_url", `${origin}/bag?payment=success&session_id={CHECKOUT_SESSION_ID}`);
      params.set("cancel_url", `${origin}/bag?payment=cancelled`);

      const summaryText = resolvedItems.map((i) => `${i.qty}x ${i.name}`).join(" | ");
      params.set("metadata[checkout_mode]", "cart");
      params.set("metadata[order_number]", orderNumber);
      params.set("metadata[customer_name]", customerName.slice(0, 120));
      params.set("metadata[customer_phone]", String(customer.phone || "N/A").slice(0, 60));
      params.set("metadata[shipping_method]", shippingMethod);
      params.set("metadata[shipping_address]", shippingAddress.slice(0, 450));
      params.set("metadata[promo_code]", promoCode || "None");
      params.set("metadata[items_summary]", summaryText.slice(0, 480));

      params.set("payment_intent_data[description]", `KenLuxe Hair Order #${orderNumber} — ${customerName}`.slice(0, 350));
      params.set("payment_intent_data[metadata][order_number]", orderNumber);
    }

    const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: params.toString()
    });

    const stripeJson = await stripeRes.json();
    if (!stripeRes.ok) {
      console.error("[KenLuxe Stripe] Create session failed:", stripeJson?.error?.message || stripeRes.status);
      return sendJson(res, stripeRes.status, {
        ok: false,
        error: stripeJson?.error?.message || "Unable to create Stripe checkout session."
      });
    }

    return sendJson(res, 200, {
      ok: true,
      id: stripeJson.id,
      url: stripeJson.url
    });
  } catch (err) {
    console.error("[KenLuxe Stripe] Server error:", err?.message || err);
    return sendJson(res, 500, { ok: false, error: "Unexpected error connecting to Stripe." });
  }
};
