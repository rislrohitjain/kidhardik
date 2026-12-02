from pathlib import Path
import pytest
from fastapi.testclient import TestClient


@pytest.fixture()
def client(tmp_path: Path, monkeypatch: pytest.MonkeyPatch):
    db_file = tmp_path / "test_kidhardik.db"
    monkeypatch.setenv("KIDHARDIK_FORCE_SQLITE", "1")
    monkeypatch.setenv("KIDHARDIK_DB_PATH", str(db_file))
    from app.main import app
    from app.database import init_db

    init_db()
    with TestClient(app) as test_client:
        yield test_client


def test_health_config_and_subjects(client: TestClient):
    res = client.get("/api/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"

    cfg = client.get("/api/config")
    assert cfg.status_code == 200
    assert "support_phone" in cfg.json()

    subj = client.get("/api/subjects")
    assert subj.status_code == 200
    by_id = {s["id"]: s for s in subj.json()}
    for required in {
        "english", "hindi", "maths", "drawing", "months", "poems",
        "school", "family", "body", "fruits", "vegetables",
        "animals", "colors", "places", "birds", "vehicles",
        "actions", "music", "weather", "household",
    }:
        assert required in by_id

    for fifty_cat in {
        "school", "family", "body", "fruits", "vegetables",
        "animals", "colors", "places", "birds", "vehicles",
        "actions", "music", "weather", "household",
    }:
        assert by_id[fifty_cat]["item_count"] == 50


def test_profile_progress_artworks_and_buddy(client: TestClient):
    prof_res = client.post(
        "/api/profiles",
        json={"name": "Hardik", "avatar": "lion", "favorite_color": "#FF5E7E", "age": 4},
    )
    assert prof_res.status_code == 200
    profile = prof_res.json()
    assert profile["name"] == "Hardik"
    assert profile["stars"] >= 5

    prog_res = client.post(
        "/api/progress",
        json={"profile_id": profile["id"], "subject": "fruits", "item_id": "apple", "activity_type": "learn", "stars_earned": 2},
    )
    assert prog_res.status_code == 200
    assert prog_res.json()["stars"] == profile["stars"] + 2

    art_res = client.post(
        "/api/artworks",
        json={
            "profile_id": profile["id"],
            "title": "My Red Apple",
            "subject": "drawing",
            "mode": "2d-fill",
            "image_data": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
        },
    )
    assert art_res.status_code == 200
    assert art_res.json()["kid_name"] == "Hardik"

    gallery = client.get("/api/artworks").json()
    assert len(gallery) == 1

    buddy = client.post("/api/buddy-chat", json={"kid_name": "Hardik", "subject": "fruits", "topic": "Mango"})
    assert buddy.status_code == 200
    assert "Hardik" in buddy.json()["reply"] or len(buddy.json()["reply"]) > 5

    lookup = client.get("/api/lookup?q=Apple")
    assert lookup.status_code == 200
    data = lookup.json()
    assert len(data["items"]) >= 1
    assert len(data["artworks"]) == 1
