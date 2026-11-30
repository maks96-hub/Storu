"""Shrink a .glb: re-encode textures as JPEG and optionally move them out to separate files.

usage: compress_glb.py SRC DST [quality] [max_side] [--external]
With --external, textures are written next to DST as <name>-tex<N>.jpg and referenced by URI,
so the .glb holds geometry only and images load like ordinary <img> files.
"""
import io, json, os, struct, sys
from PIL import Image

args = [a for a in sys.argv[1:] if not a.startswith('--')]
external = '--external' in sys.argv
src, dst = args[0], args[1]
q = int(args[2]) if len(args) > 2 else 86
max_side = int(args[3]) if len(args) > 3 else 4096

b = open(src, 'rb').read()
jl = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + jl])
o = 20 + jl
bl = struct.unpack('<I', b[o:o + 4])[0]
blob = b[o + 8:o + 8 + bl]
views = [blob[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in j['bufferViews']]

drop = set()
base = os.path.splitext(os.path.basename(dst))[0]
for n, img in enumerate(j['images']):
    im = Image.open(io.BytesIO(views[img['bufferView']]))
    if max(im.size) > max_side:
        im = im.resize((max_side, max_side * im.height // im.width), Image.LANCZOS)
    out = io.BytesIO()
    if im.mode in ('L', 'LA', 'I;16'):
        im.convert('L').save(out, 'JPEG', quality=q, optimize=True)
    else:
        im.convert('RGB').save(out, 'JPEG', quality=q, optimize=True, subsampling=0)
    if external:
        name = f'{base}-tex{n}.jpg'
        open(os.path.join(os.path.dirname(dst), name), 'wb').write(out.getvalue())
        drop.add(img.pop('bufferView'))
        img.pop('mimeType', None)
        img['uri'] = name
    else:
        views[img['bufferView']] = out.getvalue()
        img['mimeType'] = 'image/jpeg'

# Rebuild buffer views, dropping externalised ones and renumbering references.
remap, new_views, new = {}, [], bytearray()
for i, (v, data) in enumerate(zip(j['bufferViews'], views)):
    if i in drop:
        continue
    while len(new) % 4:
        new.append(0)
    v['byteOffset'] = len(new)
    v['byteLength'] = len(data)
    remap[i] = len(new_views)
    new_views.append(v)
    new += data
while len(new) % 4:
    new.append(0)
j['bufferViews'] = new_views
for coll in ('accessors', 'images'):
    for it in j.get(coll, []):
        if 'bufferView' in it:
            it['bufferView'] = remap[it['bufferView']]
j['buffers'][0]['byteLength'] = len(new)

js = json.dumps(j, separators=(',', ':')).encode()
js += b' ' * ((4 - len(js) % 4) % 4)
total = 12 + 8 + len(js) + 8 + len(new)
with open(dst, 'wb') as f:
    f.write(struct.pack('<III', 0x46546C67, 2, total))
    f.write(struct.pack('<II', len(js), 0x4E4F534A)); f.write(js)
    f.write(struct.pack('<II', len(new), 0x004E4942)); f.write(new)
print(f'{src}: {len(b)//1024} KB -> {dst}: {total//1024} KB' + (' (+ external textures)' if external else ''))
