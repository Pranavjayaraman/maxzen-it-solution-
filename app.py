"""
Maxzen IT Solutions - Python Web Server & Inquiry API
Serves the colorful catalog website and handles quote/support inquiries.
Run with: python app.py
"""

from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
CATALOG_FILE = DATA_DIR / "catalog.json"
INQUIRIES_FILE = DATA_DIR / "inquiries.json"

HOST = os.environ.get("MAXZEN_HOST", "127.0.0.1")
PORT = int(os.environ.get("MAXZEN_PORT", "5000"))


def load_catalog() -> dict:
    """Load company catalog data from data/catalog.json."""
    if not CATALOG_FILE.exists():
        return {}
    with CATALOG_FILE.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def save_inquiry(payload: dict) -> dict:
    """Validate and append a customer inquiry to data/inquiries.json."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    inquiries = []
    if INQUIRIES_FILE.exists():
        try:
            with INQUIRIES_FILE.open("r", encoding="utf-8") as fh:
                loaded = json.load(fh)
                if isinstance(loaded, list):
                    inquiries = loaded
        except json.JSONDecodeError:
            inquiries = []

    record = {
        "id": f"MXZ-{len(inquiries) + 1:04d}",
        "name": payload.get("name", "").strip(),
        "phone": payload.get("phone", "").strip(),
        "email": payload.get("email", "").strip(),
        "service": payload.get("service", "General IT Consultation").strip(),
        "message": payload.get("message", "").strip(),
        "submitted_at": datetime.now(timezone.utc).isoformat(),
    }
    inquiries.append(record)

    with INQUIRIES_FILE.open("w", encoding="utf-8") as fh:
        json.dump(inquiries, fh, indent=2, ensure_ascii=False)

    return record


class MaxzenHandler(SimpleHTTPRequestHandler):
    """Custom HTTP handler for static files and JSON REST endpoints."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def _send_json(self, status: int, data: dict) -> None:
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)

        if parsed.path == "/api/health":
            self._send_json(
                HTTPStatus.OK,
                {"status": "ok", "service": "Maxzen IT Solutions Web Server"},
            )
            return

        if parsed.path == "/api/catalog":
            self._send_json(HTTPStatus.OK, load_catalog())
            return

        if parsed.path == "/api/inquiries":
            inquiries = []
            if INQUIRIES_FILE.exists():
                try:
                    with INQUIRIES_FILE.open("r", encoding="utf-8") as fh:
                        inquiries = json.load(fh)
                except json.JSONDecodeError:
                    inquiries = []
            self._send_json(HTTPStatus.OK, {"count": len(inquiries), "items": inquiries})
            return

        if parsed.path == "/":
            self.path = "/index.html"

        super().do_GET()

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path != "/api/contact":
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint not found"})
            return

        content_length = int(self.headers.get("Content-Length", "0"))
        if content_length <= 0 or content_length > 65536:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid request payload size"})
            return

        try:
            raw_body = self.rfile.read(content_length).decode("utf-8")
            payload = json.loads(raw_body)
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Malformed JSON payload"})
            return

        name = str(payload.get("name", "")).strip()
        phone = str(payload.get("phone", "")).strip()
        message = str(payload.get("message", "")).strip()

        if not name or not phone or not message:
            self._send_json(
                HTTPStatus.BAD_REQUEST,
                {"error": "Please provide your name, phone number, and project details."},
            )
            return

        record = save_inquiry(payload)
        self._send_json(
            HTTPStatus.CREATED,
            {
                "status": "received",
                "reference_id": record["id"],
                "message": "Thank you! Our Maxzen technical team will reach out shortly.",
            },
        )


def run_server() -> None:
    """Start the threaded Maxzen HTTP server."""
    server = ThreadingHTTPServer((HOST, PORT), MaxzenHandler)
    print(f"Maxzen IT Solutions running at http://{HOST}:{PORT}")
    print("Press Ctrl+C to stop the server.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Maxzen server...")
    finally:
        server.server_close()


if __name__ == "__main__":
    run_server()
