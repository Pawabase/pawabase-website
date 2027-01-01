"""The Lagos post's cover and share picture, drawn by the post's own globe. Needs the site running (npx vite --port 5199) and Playwright."""
import base64, pathlib
from playwright.sync_api import sync_playwright

POST = pathlib.Path("content/blog/2027/01-01-backend-hosting-in-lagos-nigeria")
DRAW = """async ({ w, h, words }) => {
  const { drawGlobe } = await import('/src/components/blog/diagrams/Globe.tsx');
  await document.fonts.load('400 60px "Timeless Sans"');
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), ctx = c.getContext('2d'), line = (a) => `rgb(154 185 255 / ${a})`;
  const f = (top, left, right) => ({ top, left, right });
  const paint = { blue: f('#2c396b', '#1b2447', '#121835'), lit: f('#53648f', '#36446e', '#232e50'), white: f('#ece5ff', '#a994ee', '#5b46ac'), bad: '#ff9c9c', accent: '#c9d8ff', text: '#f4f5f8', muted: '#a0a3ad', faint: '#70737d', page: '#08090a', line };
  ctx.fillStyle = paint.page; ctx.fillRect(0, 0, w, h); ctx.lineJoin = ctx.lineCap = 'round';
  ctx.save(); if (words) ctx.translate(w * 0.2, 0);
  drawGlobe({ ctx, w, h, t: 1.0, dt: 0, still: true, paint, small: false }, { lon: words ? 2 : 10, lat: 25 }, { name: 'Abuja', lat: 9.06, lon: 7.49 }, true); ctx.restore();
  if (words) {
    const g = ctx.createLinearGradient(0, 0, w * 0.62, 0); g.addColorStop(0.45, paint.page); g.addColorStop(1, 'rgb(8 9 10 / 0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = paint.text; ctx.font = '400 66px "Timeless Sans"'; ctx.letterSpacing = '-2px'; ['We put servers', 'in Lagos, Nigeria.', 'Here\\u2019s what', 'it took'].forEach((s, i) => ctx.fillText(s, 72, 190 + i * 76));
    ctx.letterSpacing = '0px'; ctx.font = '400 26px "Timeless Sans"'; ctx.fillStyle = paint.muted; ctx.fillText('pawabase.com/blog', 72, 556);
  }
  return c.toDataURL('image/png').split(',')[1];
}"""
with sync_playwright() as p:
    page = p.chromium.launch(channel="chrome").new_page()
    page.goto("http://localhost:5199/blog", wait_until="commit"); page.wait_for_selector("h1")
    for out, shape in ((POST / "assets/cover.png", dict(w=1600, h=900, words=False)), (pathlib.Path("public/og/post-backend-hosting-in-lagos-nigeria.png"), dict(w=1200, h=630, words=True))):
        out.write_bytes(base64.b64decode(page.evaluate(DRAW, shape)))
