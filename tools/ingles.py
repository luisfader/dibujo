"""Comprueba que todos los textos de las lecciones tengan su versión en inglés.

Uso:  python3 tools/ingles.py [ruta-a-chrome]
Requiere: pip install playwright
Avisa de los textos sin traducir y de las traducciones de js/en.js que ya no se usan.
"""
import asyncio, pathlib, sys
from playwright.async_api import async_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent

JS = '''() => {
    const seen = new Set(), missing = [];
    const walk = (o, where) => {
        if (!o || typeof o !== 'object') return;
        if (typeof o.es === 'string') {
            if (!o.en && !EN[o.es] && !seen.has(o.es)) missing.push([where, o.es]);
            seen.add(o.es);
        }
        Object.values(o).forEach(v => walk(v, where));
    };
    walk(MODULES, 'temas');
    LESSONS.forEach(l => { walk(l.steps, l.id); walk(l, l.id); });
    return { total: seen.size, missing, unused: Object.keys(EN).filter(k => !seen.has(k)) };
}'''

async def main():
    async with async_playwright() as p:
        kw = {'executable_path': sys.argv[1]} if len(sys.argv) > 1 else {}
        b = await p.chromium.launch(args=['--no-sandbox'], **kw)
        pg = await b.new_page()
        await pg.goto((ROOT / 'index.html').as_uri(), wait_until='domcontentloaded')
        r = await pg.evaluate(JS)
        await b.close()
    for where, es in r['missing']:
        print(f'Sin traducir ({where}): {es}')
    for es in r['unused']:
        print(f'Ya no se usa en ninguna lección: {es}')
    print(r['total'], 'textos,', len(r['missing']), 'sin traducir,', len(r['unused']), 'sobrantes')
    sys.exit(1 if r['missing'] else 0)

asyncio.run(main())
