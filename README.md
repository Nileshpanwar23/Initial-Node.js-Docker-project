# Python Flask Health API (Docker)

A small portfolio project that demonstrates a Python REST service packaged in Docker. It exposes health and runtime information endpoints useful in basic operations monitoring.

## Endpoints

- `GET /` - project overview
- `GET /health` - health-check response
- `GET /info` - container hostname, platform, Python version and process uptime

## Run with Docker Compose

```bash
docker compose up --build -d
docker compose ps
curl http://localhost:5000/health
curl http://localhost:5000/info
docker compose logs -f
docker compose down
```

## Run without Docker

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Open `http://localhost:5000/health`.

## Docker concepts demonstrated

- Small Python base image and dependency layer caching
- Non-root container user
- Gunicorn production WSGI server
- Docker `HEALTHCHECK`
- Environment-based configuration

## Suggested next improvements

Add automated tests with pytest, structured JSON logging, Prometheus metrics, and a CI workflow that builds the image on each push.
# python-flask-health-api
