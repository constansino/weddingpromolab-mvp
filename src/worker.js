import { jsonrepair } from "jsonrepair";

const SYSTEM_PROMPT = `You are WeddingPromoLab, a conversion-focused designer for wedding planners, bridal studios, pre-wedding photography teams, proposal planners, and wedding venues.

Return strict JSON with this shape:
{
  "summary": {
    "targetBuyer": "string",
    "positioning": "string",
    "bestUse": "string"
  },
  "promos": [
    {
      "name": "string",
      "headline": "string",
      "subcopy": "string",
      "cta": "string",
      "visualPrompt": "string",
      "editPrompt": "string"
    }
  ],
  "launchMoves": ["string", "string", "string"],
  "serviceOffer": {
    "packageName": "string",
    "priceIdea": "string",
    "upsell": "string"
  }
}

Rules:
- Output exactly 3 promo directions.
- Headlines must feel suitable for wedding campaigns, bridal package posters, social media covers, and lead-gen ads.
- Keep the promos commercially useful for consultations, package bookings, and deposits.
- visualPrompt should work for image generation when there is no source image.
- editPrompt should work for image editing when there is a source image.
- Return valid JSON only.`;

const APP_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>WeddingPromoLab</title>
    <style>
      :root {
        --bg: #fff5f6;
        --bg2: #f8ecef;
        --panel: rgba(255,255,255,0.88);
        --ink: #2b1f24;
        --muted: #7a6670;
        --line: rgba(43,31,36,0.10);
        --brand: #c85f7b;
        --accent: #c9a24b;
        --shadow: 0 28px 72px rgba(55,36,43,0.14);
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: Georgia, "Times New Roman", serif;
        background:
          radial-gradient(circle at 14% 18%, rgba(200,95,123,0.16), transparent 24%),
          radial-gradient(circle at 84% 20%, rgba(201,162,75,0.14), transparent 24%),
          linear-gradient(135deg, var(--bg), var(--bg2));
      }
      .page { width:min(1220px, calc(100vw - 28px)); margin:0 auto; padding:22px 0 56px; }
      .hero, .panel, .card { background:var(--panel); border:1px solid var(--line); box-shadow:var(--shadow); backdrop-filter:blur(14px); }
      .hero { border-radius:34px; padding:30px; }
      .topbar, .row { display:flex; gap:14px; flex-wrap:wrap; align-items:center; justify-content:space-between; }
      .brand { text-transform:uppercase; letter-spacing:0.18em; font-size:0.84rem; color:var(--brand); }
      .chip { display:inline-block; padding:8px 12px; border-radius:999px; background:rgba(200,95,123,0.10); color:var(--brand); font-size:0.86rem; }
      .hero-grid { display:grid; grid-template-columns:1.08fr 0.92fr; gap:26px; align-items:end; margin-top:20px; }
      h1 { margin:12px 0; font-size:clamp(2.8rem, 5vw, 5.2rem); line-height:0.92; max-width:12ch; }
      .lead { max-width:60ch; color:var(--muted); line-height:1.66; }
      .points { display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:12px; margin-top:22px; }
      .point { border-radius:18px; padding:14px; background:rgba(255,255,255,0.62); border:1px solid rgba(43,31,36,0.08); }
      .point strong { display:block; margin-bottom:6px; }
      .pricebox {
        border-radius:28px;
        padding:22px;
        color:#fffafc;
        background:linear-gradient(180deg, rgba(43,31,36,0.98), rgba(200,95,123,0.92));
      }
      .price { font-size:3rem; margin:8px 0; }
      .layout { display:grid; grid-template-columns:0.93fr 1.07fr; gap:18px; margin-top:22px; }
      .panel, .card { border-radius:28px; padding:22px; }
      .sub { color:var(--muted); line-height:1.62; margin:0 0 18px; }
      form { display:grid; gap:14px; }
      label { display:grid; gap:8px; font-size:0.96rem; }
      input, textarea {
        width:100%;
        font:inherit;
        padding:14px 16px;
        border-radius:18px;
        border:1px solid rgba(43,31,36,0.12);
        background:rgba(255,255,255,0.92);
        color:var(--ink);
      }
      textarea { min-height:170px; resize:vertical; }
      button, .ghost { appearance:none; border:0; border-radius:999px; padding:14px 18px; font:inherit; cursor:pointer; }
      button { background:var(--brand); color:white; }
      .ghost { background:rgba(201,162,75,0.12); color:#9a792d; }
      button[disabled] { opacity:0.72; cursor:progress; }
      .results { display:grid; gap:14px; }
      .mini { color:var(--muted); font-size:0.93rem; }
      .promo { margin-top:14px; padding-top:14px; border-top:1px solid rgba(43,31,36,0.08); }
      .promo:first-of-type { margin-top:0; padding-top:0; border-top:0; }
      .ad-image { width:100%; display:block; border-radius:18px; border:1px solid rgba(43,31,36,0.08); margin-top:12px; }
      ul, ol { margin:0; padding-left:20px; }
      li + li { margin-top:8px; }
      .loading, .error { display:none; }
      .loading { color:var(--accent); }
      .error { color:#aa2e2e; }
      @media (max-width: 920px) {
        .hero-grid, .layout, .points { grid-template-columns:1fr; }
        h1 { max-width:none; }
      }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="hero">
        <div class="topbar">
          <div class="brand">WeddingPromoLab</div>
          <div class="chip">Wedding campaign poster generator</div>
        </div>
        <div class="hero-grid">
          <div>
            <div class="chip">For wedding planner, proposal service, bridal studio, wedding photography</div>
            <h1>Turn one wedding brief into three booking-ready romantic promos.</h1>
            <p class="lead">WeddingPromoLab creates high-conversion visuals for wedding packages, proposal planning, venue promotions, pre-wedding shoots, and bridal consultations. Add a public venue or portfolio photo URL if you have one, or let the app generate polished wedding visuals from scratch.</p>
            <div class="points">
              <div class="point"><strong>Built for consultations</strong><span class="mini">Designed to push leads, deposits, and package consultations.</span></div>
              <div class="point"><strong>Real visuals</strong><span class="mini">Edits venue or shoot imagery into posters or generates full campaign creatives.</span></div>
              <div class="point"><strong>High-ticket fit</strong><span class="mini">Useful for premium planners, studios, and venue marketers.</span></div>
            </div>
          </div>
          <aside class="pricebox">
            <small>Suggested pricing</small>
            <div class="price">$119<span style="font-size:1rem">/month</span></div>
            <p class="mini" style="color:rgba(255,250,252,0.82)">Charge per monthly bridal campaign, package launch, or studio subscription. Upsell venue decks, story cards, and proposal moodboard visuals.</p>
          </aside>
        </div>
      </section>

      <section class="layout">
        <section class="panel">
          <h2>Build Promo Pack</h2>
          <p class="sub">Paste the wedding or package brief. Add an optional public venue or portfolio image URL to transform real imagery into designed campaign posters.</p>
          <form id="promoForm">
            <label>
              Wedding or package brief
              <textarea name="notes" placeholder="A premium pre-wedding mountain photography package for engaged couples. We need one early-bird booking poster, one cinematic romance angle, and one limited-session urgency promo. Highlight dress styling, private car transfer, and sunrise shooting." required></textarea>
            </label>
            <label>
              Optional venue or portfolio image URL
              <input name="imageUrl" type="url" placeholder="https://..." />
            </label>
            <div class="row">
              <button id="submitBtn" type="submit">Generate Promo Pack</button>
              <button id="demoBtn" type="button" class="ghost">Load demo brief</button>
            </div>
            <div class="loading" id="loading">Writing romance angles and rendering wedding visuals...</div>
            <div class="error" id="error"></div>
          </form>
        </section>

        <section class="panel">
          <h2>Live Output</h2>
          <p class="sub">Three promo directions with generated visuals, copy, and launch suggestions.</p>
          <div id="empty" class="results">
            <div class="card">
              <h3>No promo pack yet</h3>
              <p class="mini">Generate one to get 3 wedding promo directions.</p>
            </div>
          </div>
          <div id="results" class="results" hidden></div>
        </section>
      </section>
    </div>

    <script>
      const form = document.getElementById("promoForm");
      const submitBtn = document.getElementById("submitBtn");
      const demoBtn = document.getElementById("demoBtn");
      const loading = document.getElementById("loading");
      const error = document.getElementById("error");
      const empty = document.getElementById("empty");
      const results = document.getElementById("results");

      demoBtn.addEventListener("click", () => {
        form.notes.value = "A premium pre-wedding mountain photography package for engaged couples. We need one early-bird booking poster, one cinematic romance angle, and one limited-session urgency promo. Highlight dress styling, private car transfer, and sunrise shooting.";
        form.imageUrl.value = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80";
      });

      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submitBtn.disabled = true;
        loading.style.display = "block";
        error.style.display = "none";

        try {
          const response = await fetch("/api/promo-pack", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error || "Generation failed");
          render(data);
          empty.hidden = true;
          results.hidden = false;
        } catch (err) {
          error.textContent = err.message || "Unknown error";
          error.style.display = "block";
        } finally {
          submitBtn.disabled = false;
          loading.style.display = "none";
        }
      });

      function render(data) {
        const promos = (data.promos || []).map((item) => {
          const image = item.imageUrl ? '<img class="ad-image" src="' + escapeHtml(item.imageUrl) + '" alt="Wedding promo" />' : "";
          const status = item.statusNote ? '<p class="mini"><strong>Status:</strong> ' + escapeHtml(item.statusNote) + '</p>' : "";
          return '<div class="promo">' +
            '<strong>' + escapeHtml(item.name || "Promo") + '</strong>' +
            '<p class="mini"><strong>Headline:</strong> ' + escapeHtml(item.headline || "") + '</p>' +
            '<p class="mini"><strong>Subcopy:</strong> ' + escapeHtml(item.subcopy || "") + '</p>' +
            '<p class="mini"><strong>CTA:</strong> ' + escapeHtml(item.cta || "") + '</p>' +
            '<p class="mini"><strong>Visual prompt:</strong> ' + escapeHtml(item.visualPrompt || "") + '</p>' +
            status +
            image +
          '</div>';
        }).join("");

        results.innerHTML = '<section class="card">' +
          '<h3>Summary</h3>' +
          '<p class="mini"><strong>Target buyer:</strong> ' + escapeHtml(data.summary?.targetBuyer || "") + '</p>' +
          '<p class="mini"><strong>Positioning:</strong> ' + escapeHtml(data.summary?.positioning || "") + '</p>' +
          '<p class="mini"><strong>Best use:</strong> ' + escapeHtml(data.summary?.bestUse || "") + '</p>' +
          '</section>' +
          '<section class="card">' +
          '<h3>Promo Directions</h3>' +
          (promos || "<p class=mini>No promos returned.</p>") +
          '</section>' +
          '<section class="card">' +
          '<h3>Launch Moves</h3>' +
          renderList(data.launchMoves) +
          '</section>' +
          '<section class="card">' +
          '<h3>Service Offer</h3>' +
          '<p class="mini"><strong>Package:</strong> ' + escapeHtml(data.serviceOffer?.packageName || "") + '</p>' +
          '<p class="mini"><strong>Price idea:</strong> ' + escapeHtml(data.serviceOffer?.priceIdea || "") + '</p>' +
          '<p class="mini"><strong>Upsell:</strong> ' + escapeHtml(data.serviceOffer?.upsell || "") + '</p>' +
          '</section>';
        window.scrollTo({ top: results.offsetTop - 12, behavior: "smooth" });
      }

      function renderList(items) {
        if (!Array.isArray(items) || !items.length) return '<p class="mini">No notes returned.</p>';
        return '<ol>' + items.map((item) => '<li>' + escapeHtml(item) + '</li>').join("") + '</ol>';
      }

      function escapeHtml(value) {
        return String(value ?? "")
          .replaceAll("&", "&amp;")
          .replaceAll("<", "&lt;")
          .replaceAll(">", "&gt;")
          .replaceAll('"', "&quot;")
          .replaceAll("'", "&#39;");
      }
    </script>
  </body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/") {
      return new Response(APP_HTML, {
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }

    if (request.method === "POST" && url.pathname === "/api/promo-pack") {
      try {
        const { notes, imageUrl } = await request.json();
        if (!notes?.trim()) {
          return json({ error: "Wedding brief is required." }, 400);
        }

        const strategy = await buildStrategy(env, notes.trim(), imageUrl?.trim());
        const promos = await Promise.all(
          (strategy.promos || []).slice(0, 3).map((promo) => renderPromo(env, promo, imageUrl?.trim()))
        );

        return json({
          summary: strategy.summary,
          promos,
          launchMoves: strategy.launchMoves || [],
          serviceOffer: strategy.serviceOffer || {}
        });
      } catch (error) {
        return json({ error: error.message || "Failed to generate promo pack." }, 500);
      }
    }

    return new Response("Not found", { status: 404 });
  }
};

async function buildStrategy(env, notes, imageUrl) {
  const response = await fetch("https://wuju.de5.net/v1/chat/completions", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${env.WUJU_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-5.1-codex",
      temperature: 0.9,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Wedding brief:\n${notes}\n\nSource image URL: ${imageUrl || "none"}`
        }
      ]
    })
  });

  if (!response.ok) {
    throw new Error(`Strategy request failed with ${response.status}`);
  }

  const data = await response.json();
  const raw = data?.choices?.[0]?.message?.content;
  if (!raw) {
    throw new Error("No strategy content returned.");
  }

  const parsed = JSON.parse(jsonrepair(extractJson(raw)));
  if (!Array.isArray(parsed.promos) || !parsed.promos.length) {
    throw new Error("Model did not return promo directions.");
  }
  return parsed;
}

async function renderPromo(env, promo, imageUrl) {
  if (imageUrl) {
    try {
      return await editPromo(env, promo, imageUrl);
    } catch (error) {
      const fallback = await generatePromo(env, promo);
      return {
        ...fallback,
        statusNote: `Source-image edit failed, used generation fallback: ${error.message}`
      };
    }
  }
  return generatePromo(env, promo);
}

async function editPromo(env, promo, imageUrl) {
  const sourceResponse = await fetch(imageUrl);
  if (!sourceResponse.ok) {
    throw new Error(`Unable to fetch source image (${sourceResponse.status})`);
  }

  const contentType = sourceResponse.headers.get("content-type") || "image/jpeg";
  const extension = contentType.includes("png") ? "png" : "jpg";
  const imageBlob = await sourceResponse.blob();
  const form = new FormData();
  form.append("model", "grok-imagine-1.0-edit");
  form.append("prompt", promo.editPrompt || promo.visualPrompt || promo.headline || "Create a polished wedding campaign poster.");
  form.append("size", "1024x1792");
  form.append("image", new File([imageBlob], `source.${extension}`, { type: contentType }));

  const response = await fetch("https://wuju.de5.net/v1/images/edits", {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.WUJU_API_KEY}`
    },
    body: form
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Edit failed (${response.status}): ${text.slice(0, 220)}`);
  }

  const data = await response.json();
  const resultUrl = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!resultUrl) {
    throw new Error("No edited image returned.");
  }

  return {
    ...pickPromoFields(promo),
    imageUrl: normalizeImage(resultUrl),
    statusNote: "Used source image edit flow."
  };
}

async function generatePromo(env, promo) {
  const response = await fetch("https://wuju.de5.net/v1/images/generations", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${env.WUJU_API_KEY}`
    },
    body: JSON.stringify({
      model: "grok-imagine-1.0",
      prompt: promo.visualPrompt || promo.editPrompt || promo.headline || "Create a wedding campaign marketing poster.",
      size: "1024x1792"
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Generation failed (${response.status}): ${text.slice(0, 220)}`);
  }

  const data = await response.json();
  const resultUrl = data?.data?.[0]?.url || data?.data?.[0]?.b64_json;
  if (!resultUrl) {
    throw new Error("No generated image returned.");
  }

  return {
    ...pickPromoFields(promo),
    imageUrl: normalizeImage(resultUrl),
    statusNote: "Used text-to-image generation flow."
  };
}

function pickPromoFields(promo) {
  return {
    name: promo.name || "Promo direction",
    headline: promo.headline || "",
    subcopy: promo.subcopy || "",
    cta: promo.cta || "",
    visualPrompt: promo.visualPrompt || "",
    editPrompt: promo.editPrompt || ""
  };
}

function normalizeImage(value) {
  if (value.startsWith("http")) return value;
  return `data:image/png;base64,${value}`;
}

function extractJson(value) {
  const match = value.match(/\{[\s\S]*\}/);
  return match ? match[0] : value;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}
