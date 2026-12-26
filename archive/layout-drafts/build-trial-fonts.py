"""Rebuild the two Chinese webfont subsets after changing the page's content.

Usage: python build-trial-fonts.py --source-dir PATH
PATH contains ZhuqueFangsong-v0.211.zip and LXGWWenKai-Regular.ttf,
downloaded from the official GitHub releases listed in fonts/TRIAL-SOURCES.md.
"""
from pathlib import Path
import argparse
import io
import zipfile
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent
parser = argparse.ArgumentParser()
parser.add_argument('--source-dir', type=Path, required=True)
args = parser.parse_args()
content = ''.join(path.read_text(encoding='utf-8') for pattern in ('*.html', '*.js') for path in root.glob(pattern))
characters = set(content) | set(chr(c) for c in range(32, 127))

with zipfile.ZipFile(args.source_dir / 'ZhuqueFangsong-v0.211.zip') as archive:
    names = [name for name in archive.namelist() if name.lower().endswith(('.ttf', '.otf')) and not name.startswith('__MACOSX/')]
    if not names:
        raise ValueError('No font in Zhuque release archive')
    preferred = next((name for name in names if 'regular' in name.lower()), names[0])
    zhuque = io.BytesIO(archive.read(preferred))
    for name, source in [('zhuque', zhuque), ('wenkai', args.source_dir / 'LXGWWenKai-Regular.ttf')]:
        font = TTFont(source)
        if name == 'wenkai':
            # Preserve the license embedded in the original font, without another download.
            license_text = '\n\n'.join(dict.fromkeys(record.toUnicode() for record in font['name'].names if record.nameID in (13, 14)))
            if 'SIL' not in license_text:
                raise ValueError('Expected embedded SIL font license')
            copyright_text = '\n'.join(dict.fromkeys(record.toUnicode() for record in font['name'].names if record.nameID == 0))
            template = (root / 'fonts' / 'noto-serif-sc-OFL.txt').read_text(encoding='utf-8')
            terms = template[template.index('SIL OPEN FONT LICENSE'):]
            (root / 'fonts' / 'wenkai-OFL.txt').write_text(copyright_text + '\n\n' + license_text + '\n\n' + terms, encoding='utf-8')
        missing = sorted(ord(c) for c in characters if '\u4e00' <= c <= '\u9fff' and ord(c) not in font.getBestCmap())
        if missing:
            raise ValueError(f'{name} missing Chinese characters: {missing}')
        options = subset.Options()
        options.layout_features = ['*']
        sub = subset.Subsetter(options=options)
        sub.populate(text=''.join(sorted(characters)))
        sub.subset(font)
        font.flavor = 'woff'
        destination = root / 'fonts' / f'{name}.woff'
        font.save(destination)
        print(f'{name}: {destination.stat().st_size:,} bytes; all page Chinese characters covered')
