FROM python:3.12-slim

COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

ENV UV_COMPILE_BYTECODE=1 \
    UV_LINK_MODE=copy \
    KIDHARDIK_DB_PATH=/app/data/kidhardik.db

COPY pyproject.toml ./
RUN uv venv --python 3.12 && uv sync --no-install-project

COPY app ./app
RUN mkdir -p /app/data

EXPOSE 5007 5008

CMD ["uv", "run", "--no-sync", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "5007"]
