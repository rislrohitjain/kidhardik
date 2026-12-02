import asyncio
import re
from http.server import BaseHTTPRequestHandler
from urllib.parse import parse_qs, urlparse

import edge_tts

_DEVANAGARI_RE = re.compile(r"[\u0900-\u097F]")

_INDIAN_VOICES = {
    ("en", "female"): "en-IN-NeerjaExpressiveNeural",
    ("en", "male"): "en-IN-PrabhatNeural",
    ("hi", "female"): "hi-IN-SwaraNeural",
    ("hi", "male"): "hi-IN-MadhurNeural",
}


async def _synthesize(text: str, voice: str) -> bytes:
    comm = edge_tts.Communicate(text, voice, rate="-4%")
    parts = [chunk["data"] async for chunk in comm.stream() if chunk["type"] == "audio"]
    return b"".join(parts)


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        parsed = urlparse(self.path)
        params = parse_qs(parsed.query)
        raw_text = (params.get("text") or [""])[0]
        clean = " ".join(raw_text.strip().split())[:420]
        if not clean:
            self.send_response(400)
            self.end_headers()
            self.wfile.write(b"Text is required")
            return

        gender = (params.get("gender") or ["female"])[0]
        if gender not in {"female", "male"}:
            gender = "female"

        lang_param = (params.get("lang") or ["en"])[0]
        resolved_lang = "hi" if (lang_param == "hi" or _DEVANAGARI_RE.search(clean)) else "en"
        voice = _INDIAN_VOICES[(resolved_lang, gender)]

        try:
            audio = asyncio.run(_synthesize(clean, voice))
            if not audio:
                self.send_response(502)
                self.end_headers()
                return
            self.send_response(200)
            self.send_header("Content-Type", "audio/mpeg")
            self.send_header("Content-Length", str(len(audio)))
            self.send_header("Cache-Control", "public, max-age=86400")
            self.end_headers()
            self.wfile.write(audio)
        except Exception as exc:
            self.send_response(502)
            self.end_headers()
            self.wfile.write(str(exc).encode("utf-8"))
