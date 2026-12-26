"""Create the public Pages artifact and validate local resource paths."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
import re
import shutil

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / '_site'
PUBLIC = ('index.html', '.nojekyll', 'assets', 'materials')


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ('src', 'href') and value:
                self.refs.append(value)


def main():
    # Only this fixed generated directory may be cleared.
    assert OUTPUT.resolve() == ROOT.resolve() / '_site'
    if OUTPUT.is_symlink():
        raise RuntimeError('Refusing to replace a symlinked output directory')
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    for name in PUBLIC:
        source = ROOT / name
        if source.is_dir():
            shutil.copytree(source, OUTPUT / name)
        else:
            shutil.copy2(source, OUTPUT / name)

    checked = 0
    for file in OUTPUT.rglob('*'):
        if file.suffix not in ('.html', '.css', '.js'):
            continue
        text = file.read_text(encoding='utf-8')
        if '\ufffd' in text:
            raise ValueError(f'Invalid replacement character: {file.relative_to(OUTPUT)}')
        refs = []
        if file.suffix == '.html':
            parser = Links()
            parser.feed(text)
            refs = parser.refs
        elif file.suffix == '.css':
            refs = re.findall(r'url\([\s\'\"]*([^\)\'\"\s]+)', text)
        else:
            # App-rendered links resolve against the document, not the JS directory.
            refs = re.findall(r'(?:src|href)=[\'\"]([^\'\"]+)', text)
            if file.name == 'cases.js':
                refs += re.findall(r'"image"\s*:\s*"([^"]+)"', text)
        for ref in refs:
            if ref.startswith(('#', '${')) or urlsplit(ref).scheme or ref.startswith('//'):
                continue
            if ref.startswith('/'):
                raise ValueError(f'Root-absolute path breaks project Pages hosting: {ref}')
            base = (OUTPUT / 'materials/textrebind') if file.name == 'cases.js' else (OUTPUT if file.suffix == '.js' else file.parent)
            target = (base / unquote(urlsplit(ref).path)).resolve()
            if not target.is_relative_to(OUTPUT.resolve()) or not target.exists():
                raise FileNotFoundError(f'{file.relative_to(OUTPUT)} -> {ref}')
            checked += 1
    print(f'Built _site: {sum(p.is_file() for p in OUTPUT.rglob("*"))} files; {checked} local references verified.')


if __name__ == '__main__':
    main()
