"""Render the tab icons and the share-preview image into public/.

Needs Python with Playwright + Chromium and Pillow (not part of the site build):
    python3 scripts/brand/render.py
"""
import asyncio
from pathlib import Path
from PIL import Image
from playwright.async_api import async_playwright

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parent.parent / 'public'
TMP = HERE / '.render'


async def shoot():
    TMP.mkdir(exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 512, 'height': 1600})
        await pg.goto((HERE / 'icon.html').as_uri())
        await pg.evaluate('document.fonts.ready')
        await pg.wait_for_timeout(300)
        for k in ('icon', 'square', 'small'):
            await (await pg.query_selector('#' + k)).screenshot(path=str(TMP / f'{k}.png'), omit_background=True)
        og = await b.new_page(viewport={'width': 1200, 'height': 630})
        await og.goto((HERE / 'og.html').as_uri())
        await og.evaluate('document.fonts.ready')
        await og.wait_for_timeout(300)
        await og.screenshot(path=str(TMP / 'og.png'))
        await b.close()


def main():
    asyncio.run(shoot())
    icon = Image.open(TMP / 'icon.png').convert('RGBA')
    small = Image.open(TMP / 'small.png').convert('RGBA')
    square = Image.open(TMP / 'square.png').convert('RGB')
    brand = PUBLIC / 'images' / 'brand'
    brand.mkdir(parents=True, exist_ok=True)
    # favicon.ico: the larger-letter mark at 16/32, the full mark at 48
    sizes = {16: small, 32: small, 48: icon}
    frames = [sizes[s].resize((s, s), Image.LANCZOS) for s in sizes]
    frames[-1].save(PUBLIC / 'favicon.ico', format='ICO', sizes=[(s, s) for s in sizes], append_images=frames[:-1])
    icon.resize((192, 192), Image.LANCZOS).save(brand / 'icon-192.png')
    icon.resize((512, 512), Image.LANCZOS).save(brand / 'icon-512.png')
    small.resize((32, 32), Image.LANCZOS).save(brand / 'icon-32.png')
    square.resize((180, 180), Image.LANCZOS).save(PUBLIC / 'apple-touch-icon.png')
    Image.open(TMP / 'og.png').convert('RGB').save(brand / 'og-image.jpg', quality=88, optimize=True, progressive=True)
    print('written to', PUBLIC)


if __name__ == '__main__':
    main()
