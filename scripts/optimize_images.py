"""Convert JPEGs in assets/img to WebP in two sizes and write a width manifest."""
import json, os, sys
from PIL import Image

IMG = 'assets/img'
SMALL = 560
manifest = {}
for f in sorted(os.listdir(IMG)):
    if not f.endswith('.jpg'):
        continue
    name = f[:-4]
    im = Image.open(os.path.join(IMG, f)).convert('RGB')
    w, h = im.size
    im.save(os.path.join(IMG, name + '.webp'), 'WEBP', quality=74, method=6)
    entry = {'w': w, 'h': h}
    if w > SMALL * 1.3:
        sm = im.resize((SMALL, round(h * SMALL / w)), Image.LANCZOS)
        sm.save(os.path.join(IMG, name + '-s.webp'), 'WEBP', quality=72, method=6)
        entry['s'] = SMALL
    manifest[name] = entry
json.dump(manifest, open(os.path.join(IMG, 'manifest.json'), 'w'), indent=0)
print(json.dumps(manifest))
