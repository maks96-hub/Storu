"""Re-encode PNG textures inside a .glb as JPEG to cut download size."""
import io, json, struct, sys
from PIL import Image

src, dst = sys.argv[1], sys.argv[2]
q = int(sys.argv[3]) if len(sys.argv) > 3 else 86
max_side = int(sys.argv[4]) if len(sys.argv) > 4 else 4096
b = open(src, 'rb').read()
jl = struct.unpack('<I', b[12:16])[0]
j = json.loads(b[20:20 + jl])
o = 20 + jl
bl = struct.unpack('<I', b[o:o + 4])[0]
blob = b[o + 8:o + 8 + bl]

views = [blob[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in j['bufferViews']]
for img in j['images']:
    if img.get('mimeType') != 'image/png':
        continue
    im = Image.open(io.BytesIO(views[img['bufferView']]))
    if max(im.size) > max_side:
        im = im.resize((max_side, max_side * im.height // im.width), Image.LANCZOS)
    out = io.BytesIO()
    if im.mode in ('L', 'LA', 'I;16'):
        im.convert('L').save(out, 'JPEG', quality=q, optimize=True)
    else:
        im.convert('RGB').save(out, 'JPEG', quality=q, optimize=True, subsampling=0)
    views[img['bufferView']] = out.getvalue()
    img['mimeType'] = 'image/jpeg'

new = bytearray()
for v, data in zip(j['bufferViews'], views):
    while len(new) % 4:
        new.append(0)
    v['byteOffset'] = len(new)
    v['byteLength'] = len(data)
    new += data
while len(new) % 4:
    new.append(0)
j['buffers'][0]['byteLength'] = len(new)

js = json.dumps(j, separators=(',', ':')).encode()
js += b' ' * ((4 - len(js) % 4) % 4)
total = 12 + 8 + len(js) + 8 + len(new)
with open(dst, 'wb') as f:
    f.write(struct.pack('<III', 0x46546C67, 2, total))
    f.write(struct.pack('<II', len(js), 0x4E4F534A)); f.write(js)
    f.write(struct.pack('<II', len(new), 0x004E4942)); f.write(new)
print(f'{src}: {len(b)//1024} KB -> {dst}: {total//1024} KB')
