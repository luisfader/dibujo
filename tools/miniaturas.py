"""Genera las miniaturas fijas de la portada (img/lecciones/<id>.webp).

Uso:  python3 tools/miniaturas.py [ruta-a-chrome]
Requiere: pip install playwright pillow
Vuelve a ejecutarlo cada vez que cambie el dibujo de una lección.
"""
import asyncio, io, pathlib, sys
from PIL import Image
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'img' / 'lecciones'

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        kw = {'executable_path': sys.argv[1]} if len(sys.argv) > 1 else {}
        b = await p.chromium.launch(args=['--no-sandbox'], **kw)
        pg = await b.new_page(viewport={'width': 960, 'height': 720}, device_scale_factor=1)
        await pg.goto((ROOT / 'index.html').as_uri())
        await pg.wait_for_timeout(800)
        ids = await pg.evaluate('LESSONS.map(l => l.id)')
        await pg.evaluate('''() => {
            document.body.innerHTML = '<div id="t" style="width:960px;height:720px;background:#fbf8f1"><svg class="board" viewBox="0 0 800 600" style="width:960px;height:720px;display:block"></svg></div>';
            document.body.style.background = '#fbf8f1';
        }''')
        for lid in ids:
            await pg.evaluate('''lid => {
                const l = LESSONS.find(x => x.id === lid);
                new LFA.Board(document.querySelector('#t svg'), { labels: false }).render(l, l.steps.length);
            }''', lid)
            png = await pg.locator('#t').screenshot()
            im = Image.open(io.BytesIO(png)).convert('RGB').resize((480, 360), Image.LANCZOS)
            im.save(OUT / f'{lid}.webp', 'WEBP', quality=78, method=6)
            print(lid, (OUT / f'{lid}.webp').stat().st_size // 1024, 'KB')
        await b.close()

asyncio.run(main())
