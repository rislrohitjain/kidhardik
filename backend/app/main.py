import os
import re
from collections import OrderedDict
from contextlib import asynccontextmanager

import edge_tts
import httpx
from fastapi import FastAPI, HTTPException, Query, Response
from fastapi.middleware.cors import CORSMiddleware

from app.curriculum import DAYS_OF_WEEK, SUBJECTS
from app.database import db_status, get_db, init_db, now_iso
from app.models import (
    ArtworkCreate,
    ArtworkOut,
    BuddyChatRequest,
    BuddyChatResponse,
    ProfileCreate,
    ProfileOut,
    ProgressCreate,
    SubjectDetail,
    SubjectSummary,
)


@asynccontextmanager
async def lifespan(_: FastAPI):
    init_db()
    yield


app = FastAPI(
    title="KidHardik Activity API",
    description="Fun 3D Coloring, Drawing & Learning API for 4-year-old kids",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": "kidhardik-backend",
        "port": "5007",
        "database": db_status(),
    }


@app.get("/api/config")
def public_config() -> dict:
    return {
        "support_phone": os.getenv("SUPPORT_PHONE", "8998946919241"),
        "ollama_model": os.getenv("DEFAULT_OLLAMA_MODEL", "llama3.2:3b"),
        "database": db_status(),
    }


@app.get("/api/subjects", response_model=list[SubjectSummary])
def list_subjects() -> list[SubjectSummary]:
    return [
        SubjectSummary(
            id=s["id"],
            title=s["title"],
            hindi_title=s["hindi_title"],
            subtitle=s["subtitle"],
            icon=s["icon"],
            color=s["color"],
            gradient=s["gradient"],
            badge=s["badge"],
            item_count=len(s["items"]),
        )
        for s in SUBJECTS
    ]


@app.get("/api/subjects/{subject_id}", response_model=SubjectDetail)
def get_subject(subject_id: str) -> SubjectDetail:
    for s in SUBJECTS:
        if s["id"] == subject_id:
            return SubjectDetail(
                id=s["id"],
                title=s["title"],
                hindi_title=s["hindi_title"],
                subtitle=s["subtitle"],
                icon=s["icon"],
                color=s["color"],
                gradient=s["gradient"],
                badge=s["badge"],
                item_count=len(s["items"]),
                items=s["items"],
            )
    raise HTTPException(status_code=404, detail="Subject not found")


@app.get("/api/days")
def get_days() -> list[dict[str, str]]:
    return DAYS_OF_WEEK


@app.get("/api/lookup")
def lookup_word(q: str = Query(..., min_length=1, max_length=80)) -> dict:
    needle = q.strip().lower()
    if not needle:
        raise HTTPException(status_code=400, detail="Query cannot be empty")

    scored_items: list[tuple[int, dict]] = []
    for subj in SUBJECTS:
        for item in subj["items"]:
            label = str(item.get("label", "")).lower()
            word = str(item.get("word", "")).lower()
            hindi = str(item.get("hindi", "")).lower()
            english = str(item.get("english", "")).lower()
            fact = str(item.get("fact", "")).lower()
            score = 0
            if needle == label or needle == word:
                score = 100
            elif label.startswith(needle) or word.startswith(needle):
                score = 70
            elif needle in label or needle in word or needle in hindi or needle in english:
                score = 45
            elif needle in fact:
                score = 20
            if score > 0:
                scored_items.append(
                    (
                        score,
                        {
                            **item,
                            "subject_id": subj["id"],
                            "subject_title": subj["title"],
                        },
                    )
                )

    for d in DAYS_OF_WEEK:
        if needle in d["label"].lower() or needle in d["hindi"].lower():
            scored_items.append(
                (
                    85 if needle == d["label"].lower() else 50,
                    {
                        **d,
                        "motion": "bounce",
                        "sfx": "sparkle",
                        "speak": f"Happy {d['label']}! In Hindi we say {d['hindi']}! What fun game will you play today?",
                        "subject_id": "months",
                        "subject_title": "Months & Days",
                    },
                )
            )

    scored_items.sort(key=lambda pair: pair[0], reverse=True)
    matched_items = [pair[1] for pair in scored_items[:12]]

    like_pat = f"%{needle}%"
    with get_db() as db:
        art_rows = db.fetchall(
            """
            SELECT a.*, p.name AS kid_name, p.avatar AS kid_avatar
            FROM artworks a
            JOIN profiles p ON a.profile_id = p.id
            WHERE LOWER(a.title) LIKE LOWER(?) OR LOWER(a.subject) LIKE LOWER(?)
            ORDER BY a.id DESC
            LIMIT 8
            """,
            (like_pat, like_pat),
        )

    return {
        "query": q.strip(),
        "items": matched_items,
        "artworks": art_rows,
    }


@app.get("/api/profiles", response_model=list[ProfileOut])
def list_profiles() -> list[ProfileOut]:
    with get_db() as db:
        rows = db.fetchall("SELECT * FROM profiles ORDER BY id DESC")
    return [ProfileOut(**r) for r in rows]


@app.post("/api/profiles", response_model=ProfileOut)
def create_or_get_profile(payload: ProfileCreate) -> ProfileOut:
    clean_name = payload.name.strip()
    if not clean_name:
        raise HTTPException(status_code=400, detail="Name cannot be empty")
    with get_db() as db:
        existing = db.fetchone(
            "SELECT * FROM profiles WHERE LOWER(name) = LOWER(?)",
            (clean_name,),
        )
        if existing:
            db.execute(
                "UPDATE profiles SET avatar = ?, favorite_color = ?, age = ? WHERE id = ?",
                (payload.avatar, payload.favorite_color, payload.age, existing["id"]),
            )
            updated = db.fetchone("SELECT * FROM profiles WHERE id = ?", (existing["id"],))
            return ProfileOut(**updated)

        new_id = db.insert_returning_id(
            """
            INSERT INTO profiles (name, avatar, favorite_color, age, stars, smilies, created_at)
            VALUES (?, ?, ?, ?, 5, 3, ?)
            """,
            (clean_name, payload.avatar, payload.favorite_color, payload.age, now_iso()),
        )
        created = db.fetchone("SELECT * FROM profiles WHERE id = ?", (new_id,))
        return ProfileOut(**created)


@app.post("/api/progress", response_model=ProfileOut)
def record_progress(payload: ProgressCreate) -> ProfileOut:
    with get_db() as db:
        prof = db.fetchone("SELECT * FROM profiles WHERE id = ?", (payload.profile_id,))
        if not prof:
            raise HTTPException(status_code=404, detail="Profile not found")

        db.insert_returning_id(
            """
            INSERT INTO progress (profile_id, subject, item_id, activity_type, stars_earned, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                payload.profile_id,
                payload.subject,
                payload.item_id,
                payload.activity_type,
                payload.stars_earned,
                now_iso(),
            ),
        )
        db.execute(
            "UPDATE profiles SET stars = stars + ?, smilies = smilies + 1 WHERE id = ?",
            (payload.stars_earned, payload.profile_id),
        )
        updated = db.fetchone("SELECT * FROM profiles WHERE id = ?", (payload.profile_id,))
        return ProfileOut(**updated)


@app.get("/api/progress/{profile_id}")
def get_profile_progress(profile_id: int) -> dict:
    with get_db() as db:
        prof = db.fetchone("SELECT * FROM profiles WHERE id = ?", (profile_id,))
        if not prof:
            raise HTTPException(status_code=404, detail="Profile not found")
        rows = db.fetchall(
            """
            SELECT subject, COUNT(*) as activities, SUM(stars_earned) as stars
            FROM progress
            WHERE profile_id = ?
            GROUP BY subject
            """,
            (profile_id,),
        )
    return {
        "profile": prof,
        "by_subject": rows,
    }


@app.get("/api/artworks", response_model=list[ArtworkOut])
def list_artworks(profile_id: int | None = None) -> list[ArtworkOut]:
    query = """
        SELECT a.*, p.name AS kid_name, p.avatar AS kid_avatar
        FROM artworks a
        JOIN profiles p ON a.profile_id = p.id
    """
    params: tuple = ()
    if profile_id is not None:
        query += " WHERE a.profile_id = ?"
        params = (profile_id,)
    query += " ORDER BY a.id DESC LIMIT 40"

    with get_db() as db:
        rows = db.fetchall(query, params)
    return [ArtworkOut(**r) for r in rows]


@app.post("/api/artworks", response_model=ArtworkOut)
def save_artwork(payload: ArtworkCreate) -> ArtworkOut:
    with get_db() as db:
        prof = db.fetchone("SELECT * FROM profiles WHERE id = ?", (payload.profile_id,))
        if not prof:
            raise HTTPException(status_code=404, detail="Profile not found")

        new_id = db.insert_returning_id(
            """
            INSERT INTO artworks (profile_id, title, subject, mode, image_data, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (
                payload.profile_id,
                payload.title.strip(),
                payload.subject,
                payload.mode,
                payload.image_data,
                now_iso(),
            ),
        )
        db.execute(
            "UPDATE profiles SET stars = stars + 3, smilies = smilies + 2 WHERE id = ?",
            (payload.profile_id,),
        )
        row = db.fetchone(
            """
            SELECT a.*, p.name AS kid_name, p.avatar AS kid_avatar
            FROM artworks a
            JOIN profiles p ON a.profile_id = p.id
            WHERE a.id = ?
            """,
            (new_id,),
        )
        return ArtworkOut(**row)


@app.delete("/api/artworks/{artwork_id}")
def delete_artwork(artwork_id: int) -> dict[str, bool]:
    with get_db() as db:
        deleted = db.execute("DELETE FROM artworks WHERE id = ?", (artwork_id,))
        if deleted == 0:
            raise HTTPException(status_code=404, detail="Artwork not found")
    return {"deleted": True}


@app.post("/api/buddy-chat", response_model=BuddyChatResponse)
async def buddy_chat(payload: BuddyChatRequest) -> BuddyChatResponse:
    ollama_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").rstrip("/")
    model = os.getenv("DEFAULT_OLLAMA_MODEL", "llama3.2:3b")
    prompt = (
        f"You are a cheerful, gentle, smiling cartoon friend talking to a 4-year-old child named {payload.kid_name}. "
        f"In 2 short, super happy, easy sentences with 1-2 cute emojis, teach or cheer about: {payload.topic} "
        f"(subject: {payload.subject}). Keep words simple for age 4."
    )
    try:
        async with httpx.AsyncClient(timeout=8.0) as client:
            resp = await client.post(
                f"{ollama_url}/api/generate",
                json={"model": model, "prompt": prompt, "stream": False},
            )
            if resp.status_code == 200:
                text = (resp.json().get("response") or "").strip()
                if text:
                    return BuddyChatResponse(reply=text, source="ollama", model=model)
    except Exception:
        pass

    fallback = (
        f"Yay {payload.kid_name}! {payload.topic} is super fun to learn and color! "
        f"Let's smile big and earn more shiny stars together! 🌟😊"
    )
    return BuddyChatResponse(reply=fallback, source="built-in-buddy", model=model)


_TTS_CACHE: OrderedDict[str, bytes] = OrderedDict()
_TTS_CACHE_MAX = 256
_DEVANAGARI_RE = re.compile(r"[\u0900-\u097F]")

_INDIAN_VOICES = {
    ("en", "female"): "en-IN-NeerjaExpressiveNeural",
    ("en", "male"): "en-IN-PrabhatNeural",
    ("hi", "female"): "hi-IN-SwaraNeural",
    ("hi", "male"): "hi-IN-MadhurNeural",
}


@app.get("/api/tts")
async def indian_tts(
    text: str = Query(..., min_length=1, max_length=420),
    gender: str = Query(default="female", pattern="^(female|male)$"),
    lang: str = Query(default="en", pattern="^(en|hi)$"),
) -> Response:
    clean = " ".join(text.strip().split())
    if not clean:
        raise HTTPException(status_code=400, detail="Text is required")

    resolved_lang = "hi" if (lang == "hi" or _DEVANAGARI_RE.search(clean)) else "en"
    voice = _INDIAN_VOICES[(resolved_lang, gender)]
    cache_key = f"{voice}::{clean}"

    cached = _TTS_CACHE.get(cache_key)
    if cached:
        _TTS_CACHE.move_to_end(cache_key)
        return Response(content=cached, media_type="audio/mpeg")

    try:
        comm = edge_tts.Communicate(clean, voice, rate="-4%")
        audio_parts = [chunk["data"] async for chunk in comm.stream() if chunk["type"] == "audio"]
        audio_bytes = b"".join(audio_parts)
        if not audio_bytes:
            raise HTTPException(status_code=502, detail="Empty TTS audio")
        _TTS_CACHE[cache_key] = audio_bytes
        if len(_TTS_CACHE) > _TTS_CACHE_MAX:
            _TTS_CACHE.popitem(last=False)
        return Response(
            content=audio_bytes,
            media_type="audio/mpeg",
            headers={"Cache-Control": "public, max-age=86400"},
        )
    except HTTPException:
        raise
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"TTS unavailable: {exc}") from exc
