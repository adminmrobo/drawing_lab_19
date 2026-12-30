"""12장 연습장 판정 점검: 조작 전에는 도장이 없고, 정답 조작을 하면 네 개가 모인다. (로컬 서버 8765)"""
import asyncio, sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"]); pg = await b.new_page(viewport=dict(width=int(sys.argv[1]) if len(sys.argv) > 1 else 390, height=844))
        await pg.route("**/fonts.g*/**", lambda r: r.abort()); await pg.goto("http://localhost:8765/12_practice.html"); await pg.wait_for_timeout(1200)
        n = lambda: pg.inner_text("#stamp-n"); log = [("시작", await n())]
        setT = "([k,v])=>{const i=document.querySelector('#ba input');i.value=v;i.dispatchEvent(new Event('input'))}"
        for t in (5, 26, 45, 54, 65):
            await pg.evaluate(setT, ["", t]); await pg.click("#ba .ctrl button"); log.append((t, (await pg.inner_text("#ba .readout"))[:40]))
        log.append(("a", await n()))
        for i, j in [(0, 0), (1, 0), (0, 1), (1, 2), (2, 0), (3, 2), (4, 1)]:
            await pg.click(f'#bb [data-i="{i}"][data-j="{j}"]')
            if (i, j) == (1, 0): await pg.wait_for_timeout(400); await (await pg.query_selector("#bb")).screenshot(path="/tmp/bb.png")
        log.append(("b", await n()))
        async def cuts(L):
            while await pg.query_selector('#bc [data-r=slot] button'): await pg.click('#bc [data-r=slot] button')
            for c in L: await pg.click(f'#bc [data-r=pool] [data-c="{c}"]')
            await pg.click("#bc .ctrl button"); return await pg.inner_text("#bc .readout")
        for L in ([1, 5, 6, 4], [1, 3, 7, 4], [0, 1, 2, 3]): log.append((L, await cuts(L), await n()))
        log.append(([1, 3, 6, 4], await cuts([1, 3, 6, 4]), await n())); await (await pg.query_selector("#bc")).screenshot(path="/tmp/bc.png")
        for k, (x, y) in enumerate([(43, 60), (53, 15), (69, 19), (70, 33), (45, 9), (62, 12)]):
            async def hit(x, y):
                await pg.locator("#bd .dgbox").scroll_into_view_if_needed(); q = await (await pg.query_selector("#bd .dgbox img")).bounding_box(); await pg.mouse.click(q["x"] + q["width"] * x / 100, q["y"] + q["height"] * y / 100)
            if k == 0: await hit(80, 20); await hit(85, 20)
            await pg.wait_for_timeout(300); await hit(x, y); log.append((k, (await pg.inner_text("#bd .readout"))[:50]))
            if k == 0: await (await pg.query_selector("#bd")).screenshot(path="/tmp/bd.png")
            await pg.click("#bd .ctrl button:nth-child(2)")
        log.append(("d", await n(), await pg.is_visible("#finale")))
        for z in log: print(z)
        await b.close(); raise SystemExit(log[-1][1:] != ("4", True))
asyncio.run(main())
