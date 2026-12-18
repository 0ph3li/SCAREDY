"""SCAREDY — packs the drawings into js, so they can be printed on the cans and on
the posters also when the site is opened with a double click (no server).
run it again after changing a drawing:  python3 tools/logos.py
ghostly.grl ♥"""
import base64, io, pathlib
from PIL import Image

root = pathlib.Path(__file__).resolve().parent.parent

def pack(pick, name, file, what):
    out = []
    for key, path in pick.items():
        im = Image.open(path).convert('RGBA')
        im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 20 else 0).getbbox())
        im.thumbnail((900, 900), Image.LANCZOS)
        b = io.BytesIO(); im.save(b, 'WEBP', quality=88)
        out.append(f"  '{key}': 'data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}',")
        print(key, im.size, len(b.getvalue()) // 1024, 'KB')
    (root / file).write_text(f'/* SCAREDY: {what}. made by tools/logos.py · ghostly.grl ♥ */\nwindow.{name} = {{\n' + '\n'.join(out) + '\n};\n')

pack({p.stem: p for p in sorted((root / 'img/CANS').glob('*.png'))}, 'SY_LOGOS', 'js/logos.js', 'the drawings printed on the cans')
pack({'tiger': root / 'img/WALL/tiger.png', 'lost': root / 'img/WALL/lost.png', 'nails': root / 'img/WALL/nails.png', 'magpie': root / 'img/TIGER/magpie.png'}, 'SY_INK', 'js/ink.js', 'the other drawings, for the posters')
