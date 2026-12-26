"""Serve only the built site, including a Pages project-path alias."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / '_site'


class Handler(SimpleHTTPRequestHandler):
    def guess_type(self, path):
        # Avoid relying on Windows registry MIME associations.
        return {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
                '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg',
                '.png': 'image/png', '.svg': 'image/svg+xml',
                '.woff': 'font/woff', '.woff2': 'font/woff2',
                '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8'
                }.get(Path(path).suffix, 'application/octet-stream')

    def translate_path(self, path):
        if path.startswith('/laias_archive/'):
            path = path[len('/laias_archive'):]
        return super().translate_path(path)


if __name__ == '__main__':
    if not (ROOT / 'index.html').is_file():
        raise SystemExit('Run python scripts/build.py first.')
    print('Preview: http://127.0.0.1:4194/laias_archive/', flush=True)
    ThreadingHTTPServer(('127.0.0.1', 4194), partial(Handler, directory=str(ROOT))).serve_forever()
