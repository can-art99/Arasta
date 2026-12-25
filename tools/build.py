#!/usr/bin/env python3
"""Arasta derleme betiği.

src/js/*.js dosyalarını (ad sırasıyla) tek bir game.js içinde birleştirir, src/style.css'i kopyalar.

  python3 tools/build.py          -> ana oyun: kökteki game.js, style.css ve index.html sürüm etiketleri
  python3 tools/build.py test     -> temel test sürümü: test/ klasörü (window.ARASTA_TEMEL=true)
  python3 tools/build.py ios      -> iPhone uygulamasının içeriği: ios/web/ (repoya girmez, Mac derlemesi üretir)
  python3 tools/build.py --hook   -> #test adresinde konsoldan erişilen test kancasını bırakır (yerel test için)

Ardından:  node --check game.js   (veya test/game.js)  ile sözdizimini kontrol et.
"""
import datetime, glob, hashlib, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
TEST = 'test' in sys.argv[1:]
IOS = 'ios' in sys.argv[1:]
HOOK = '--hook' in sys.argv[1:]
VER = datetime.datetime.now().strftime('%y%m%d.%H%M') + ('T' if TEST else 'i' if IOS else '')


def read(p):
    with open(p, encoding='utf8') as f:
        return f.read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf8') as f:
        f.write(s)


# model/ses dosyalarının özetleri: değişen dosya önbellekte takılı kalmasın
av = {}
for d in ('models', 'sounds'):
    for f in sorted(glob.glob(os.path.join(ROOT, d, '*'))):
        if f.endswith(('.glb', '.mp3', '.ogg', '.wav', '.json')):
            with open(f, 'rb') as fh:
                av[f'{d}/' + os.path.basename(f)] = hashlib.md5(fh.read()).hexdigest()[:8]

body = '\n'.join(read(f) for f in sorted(glob.glob(os.path.join(SRC, 'js', '*.js'))))
body = body.replace('/*__AV__*/{}', json.dumps(av, separators=(',', ':'))).replace('__VER__', VER)
if not HOOK:
    body = '\n'.join(l for l in body.split('\n') if not l.startswith("if(location.hash==='#test')window.__k"))
js = '\n(()=>{\n' + body + '\n})();\n'
css = read(os.path.join(SRC, 'style.css'))
html = read(os.path.join(ROOT, 'index.html'))  # kökteki index.html şablon olarak kullanılır

def degistir(kalip, yeni, metin):
    # kalıp tutmazsa sessizce geçme: uygulama internete bağımlı kalır
    metin, n = re.subn(kalip, lambda m: yeni, metin)
    if n != 1:
        sys.exit(f'index.html değişmiş, kalıp {n} kez bulundu: {kalip}')
    return metin


if IOS:
    # Temel sürüm, internet olmadan: three.js ve yazı tipleri de içinde
    out = os.path.join(ROOT, 'ios', 'web')
    shutil.rmtree(out, ignore_errors=True)
    for d in ('models', 'sounds', 'font', 'vendor'):
        shutil.copytree(os.path.join(ROOT, d), os.path.join(out, d))
    for f in ('arka-dikey.svg', 'arka-genis.svg', 'icon-512.png'):
        shutil.copy(os.path.join(ROOT, f), out)
    write(os.path.join(out, 'game.js'), js)
    write(os.path.join(out, 'style.css'), css)
    h = degistir(r'<head>\n', '<head>\n<script>window.ARASTA_TEMEL=true;window.ARASTA_IOS=true</script>\n', html)
    h = degistir(r'<link rel="preconnect"[^>]*>\n', '', h)
    h = degistir(r'<link href="https://fonts\.googleapis\.com[^>]*>', '<link rel="stylesheet" href="font/font.css">', h)
    h = degistir(r'<link rel="apple-touch-icon"[^>]*>\n', '', h)
    h = degistir(r'<link rel="manifest"[^>]*>\n', '', h)
    h = degistir(r'https://cdnjs\.cloudflare\.com/[^"]*/three\.min\.js', 'vendor/three.min.js', h)
    h = degistir(r'https://cdn\.jsdelivr\.net/[^"]*/GLTFLoader\.js', 'vendor/GLTFLoader.js', h)
    h = degistir(r'https://cdn\.jsdelivr\.net/[^"]*/SkeletonUtils\.js', 'vendor/SkeletonUtils.js', h)
    h = degistir(r'href="style\.css\?v=[^"]*"', 'href="style.css"', h)
    h = degistir(r'src="game\.js\?v=[^"]*"', 'src="game.js"', h)
    if 'http' in re.sub(r'http-equiv', '', h):
        sys.exit('index.html içinde hâlâ dış bağlantı var')
    write(os.path.join(out, 'index.html'), h)
elif TEST:
    out = os.path.join(ROOT, 'test')
    write(os.path.join(out, 'game.js'), js)
    write(os.path.join(out, 'style.css'), css.replace('url(arka-', 'url(../arka-'))
    h = html.replace('<head>\n', '<head>\n<base href="../">\n<script>window.ARASTA_TEMEL=true</script>\n', 1)
    h = re.sub(r'href="style\.css\?v=[^"]*"', f'href="test/style.css?v={VER}"', h)
    h = re.sub(r'src="game\.js\?v=[^"]*"', f'src="test/game.js?v={VER}"', h)
    h = h.replace('<title>Arasta</title>', '<title>Arasta · Temel test</title>')
    write(os.path.join(out, 'index.html'), h)
else:
    write(os.path.join(ROOT, 'game.js'), js)
    write(os.path.join(ROOT, 'style.css'), css)
    h = re.sub(r'(style\.css|game\.js)\?v=[^"]*"', lambda m: f'{m.group(1)}?v={VER}"', html)
    write(os.path.join(ROOT, 'index.html'), h)

print('derlendi:', 'ios/web/' if IOS else 'test/' if TEST else 'kök', VER, f'({len(js)//1024} KB)')
