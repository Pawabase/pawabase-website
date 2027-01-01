"""The introduction's cover and share picture, rendered from iceberg.html beside this file. Needs Playwright and a graphics card; about half a minute."""
import base64, io, pathlib

from PIL import Image
from playwright.sync_api import sync_playwright

HERE, POST = pathlib.Path(__file__).resolve().parent, pathlib.Path("content/blog/2027/01-01-introducing-pawabase")
FONT = base64.b64encode(pathlib.Path("public/brand/fonts/TimelessSans.woff2").read_bytes()).decode()
WORDS = """async (font) => { const f = new FontFace('Timeless Sans', `url(data:font/woff2;base64,${font})`, { weight: '300 800' }); document.fonts.add(await f.load()); }"""
DRAW = """async ({ size, words }) => {
  const c = await ice(...size), x = c.getContext('2d');
  if (words) {
    x.fillStyle = '#f4f5f8'; x.font = '500 70px "Timeless Sans"'; x.letterSpacing = '-2.4px'; ['Introducing', 'Pawabase'].forEach((t, i) => x.fillText(t, 72, 330 + i * 76));
    x.letterSpacing = '-0.4px'; x.fillStyle = '#c3cbe6'; x.font = '400 32px "Timeless Sans"'; ['Your whole backend,', 'open source.'].forEach((t, i) => x.fillText(t, 72, 470 + i * 42));
  }
  return c.toDataURL('image/png').split(',')[1];
}"""
with sync_playwright() as p:
    page = p.chromium.launch(channel="chrome", args=["--enable-gpu", "--ignore-gpu-blocklist"]).new_page()
    page.goto((HERE / "iceberg.html").as_uri()); page.evaluate(WORDS, FONT)
    page.evaluate("m => { window.MARK = m; }", base64.b64encode(pathlib.Path("public/brand/mark-white.svg").read_bytes()).decode())
    for out, size, words in ((POST / "assets/cover.png", [1600, 900, 0, 5.75, 0.84], False), (pathlib.Path("public/og/post-introducing-pawabase.png"), [1200, 630, 0.2, 5.75, 0.84], True)):
        picture = Image.open(io.BytesIO(base64.b64decode(page.evaluate(DRAW, {"size": size, "words": words})))).convert("RGB")
        # some apps show no share picture over 600 KB
        (picture.quantize(256, kmeans=4, dither=Image.Dither.FLOYDSTEINBERG) if words else picture).save(out, optimize=True)
