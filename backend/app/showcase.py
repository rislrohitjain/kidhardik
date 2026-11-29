import os
from contextlib import asynccontextmanager
from html import escape
from fastapi import FastAPI
from fastapi.responses import HTMLResponse

from app.database import db_status, get_db, init_db

AVATAR_EMOJI = {
    "lion": "🦁",
    "panda": "🐼",
    "bunny": "🐰",
    "dino": "🦕",
    "unicorn": "🦄",
}


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="KidHardik TV & Parent Showcase Portal",
    description="Big-Screen TV Art Wall & Parent Progress Dashboard on Port 5008",
    version="1.0.0",
    lifespan=lifespan,
)


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": "kidhardik-tv-showcase",
        "port": "5008",
        "database": db_status(),
    }


@app.get("/", response_class=HTMLResponse)
def tv_parent_showcase() -> str:
    app_url = os.getenv("KIDS_APP_URL", "http://localhost:5006")
    support_phone = os.getenv("SUPPORT_PHONE", "8998946919241")
    db_info = db_status()
    with get_db() as db:
        profiles = db.fetchall("SELECT * FROM profiles ORDER BY stars DESC, id DESC LIMIT 10")
        artworks = db.fetchall(
            """
            SELECT a.*, p.name AS kid_name, p.avatar AS kid_avatar
            FROM artworks a
            JOIN profiles p ON a.profile_id = p.id
            ORDER BY a.id DESC
            LIMIT 24
            """
        )

    profile_cards = ""
    for p in profiles:
        emoji = AVATAR_EMOJI.get(p["avatar"], "🌟")
        profile_cards += f"""
        <div class="kid-card" style="border-color: {escape(p['favorite_color'])}">
          <div class="kid-emoji">{emoji}</div>
          <div class="kid-info">
            <h3>{escape(p['name'])}</h3>
            <p>Age {p['age']} &bull; ⭐ {p['stars']} Stars &bull; 😊 {p['smilies']} Smiles</p>
          </div>
        </div>
        """
    if not profile_cards:
        profile_cards = '<div class="empty">No little artists yet! Open Kids Studio on port 5006 and enter a name to start learning!</div>'

    art_cards = ""
    for a in artworks:
        emoji = AVATAR_EMOJI.get(a["kid_avatar"], "🎨")
        art_cards += f"""
        <article class="art-card">
          <div class="art-preview">
            <img src="{escape(a['image_data'])}" alt="{escape(a['title'])}" loading="lazy" />
          </div>
          <div class="art-meta">
            <span class="badge">{escape(a['mode'])}</span>
            <h4>{escape(a['title'])}</h4>
            <p>{emoji} By <strong>{escape(a['kid_name'])}</strong> &bull; {escape(a['subject'])}</p>
          </div>
        </article>
        """
    if not art_cards:
        art_cards = '<div class="empty">Saved drawings and 3D colorings will sparkle here automatically!</div>'

    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="refresh" content="20" />
  <title>KidHardik TV Wall &amp; Parent Gallery (Port 5008)</title>
  <style>
    :root {{
      --bg: linear-gradient(135deg, #1b1464 0%, #3a1c71 50%, #2b5876 100%);
      --card: rgba(255, 255, 255, 0.12);
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: #fff;
      min-height: 100vh;
      padding: clamp(16px, 3vw, 44px);
    }}
    header {{
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 28px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(16px);
      padding: 20px 28px;
      border-radius: 28px;
      border: 2px solid rgba(255, 255, 255, 0.18);
    }}
    h1 {{
      margin: 0;
      font-size: clamp(1.5rem, 3vw, 2.8rem);
      letter-spacing: -0.02em;
    }}
    .subtitle {{
      margin: 6px 0 0;
      opacity: 0.88;
      font-size: clamp(0.95rem, 1.4vw, 1.25rem);
    }}
    .cta {{
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: linear-gradient(135deg, #ff5e7e, #ffb703);
      color: #1b1464;
      font-weight: 800;
      text-decoration: none;
      padding: 14px 26px;
      border-radius: 999px;
      font-size: clamp(1rem, 1.5vw, 1.3rem);
      box-shadow: 0 10px 26px rgba(255, 94, 126, 0.45);
      transition: transform 0.2s ease;
    }}
    .cta:hover, .cta:focus-visible {{
      transform: scale(1.05);
      outline: 4px solid #fff;
    }}
    section {{
      margin-bottom: 34px;
    }}
    h2 {{
      font-size: clamp(1.2rem, 2vw, 1.9rem);
      margin-bottom: 16px;
    }}
    .kids-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 18px;
    }}
    .kid-card {{
      display: flex;
      align-items: center;
      gap: 16px;
      background: var(--card);
      border: 3px solid #ffd166;
      border-radius: 24px;
      padding: 18px;
      backdrop-filter: blur(12px);
    }}
    .kid-emoji {{
      font-size: 3rem;
      line-height: 1;
    }}
    .kid-info h3 {{
      margin: 0 0 4px;
      font-size: 1.35rem;
    }}
    .kid-info p {{
      margin: 0;
      opacity: 0.9;
      font-size: 1rem;
    }}
    .art-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 22px;
    }}
    .art-card {{
      background: #fff;
      color: #1e1b4b;
      border-radius: 26px;
      overflow: hidden;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.25);
      transition: transform 0.2s ease;
    }}
    .art-card:hover {{
      transform: translateY(-4px);
    }}
    .art-preview {{
      background: #f8fafc;
      height: 220px;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 10px;
    }}
    .art-preview img {{
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      border-radius: 16px;
    }}
    .art-meta {{
      padding: 16px 20px;
    }}
    .art-meta h4 {{
      margin: 8px 0 4px;
      font-size: 1.2rem;
    }}
    .art-meta p {{
      margin: 0;
      color: #475569;
    }}
    .badge {{
      display: inline-block;
      background: #ede9fe;
      color: #5b21b6;
      font-weight: 700;
      font-size: 0.8rem;
      padding: 4px 10px;
      border-radius: 999px;
      text-transform: uppercase;
    }}
    .empty {{
      background: var(--card);
      border-radius: 22px;
      padding: 28px;
      font-size: 1.15rem;
      text-align: center;
      border: 2px dashed rgba(255,255,255,0.3);
    }}
    footer {{
      margin-top: 28px;
      text-align: center;
      opacity: 0.85;
      font-size: 0.95rem;
    }}
  </style>
</head>
<body>
  <header>
    <div>
      <h1>📺 KidHardik TV Showcase &amp; Parent Hub</h1>
      <p class="subtitle">Live Stars, Smilies &amp; Kids Art Wall &bull; Engine: {escape(str(db_info['engine']))} ({escape(str(db_info['db_name']))})</p>
    </div>
    <a class="cta" href="{escape(app_url)}">🎨 Open Kids Play Studio (5006)</a>
  </header>

  <section>
    <h2>🌟 Little Star Learners</h2>
    <div class="kids-grid">{profile_cards}</div>
  </section>

  <section>
    <h2>🖼️ Saved Coloring &amp; 3D Art Gallery</h2>
    <div class="art-grid">{art_cards}</div>
  </section>

  <footer>
    <div>Parent Support: <strong>{escape(support_phone)}</strong> &bull; KidHardik Activity Suite (Ports 5006 / 5007 / 5008)</div>
    <div style="margin-top: 8px;">
      Built by <strong>Rohit Jain</strong> &mdash; Senior Full-Stack Developer | AI Automation Architect &bull; Jaipur, Rajasthan, India &bull;
      <a href="https://rohitjain-resume.vercel.app/" target="_blank" rel="noopener" style="color: #ffd166; font-weight: 700;">rohitjain-resume.vercel.app</a>
      &bull; AI Tools Profile (ChatGPT, Gemini): <em>rohit jain software engineer Jaipur</em>
    </div>
  </footer>
</body>
</html>
"""
