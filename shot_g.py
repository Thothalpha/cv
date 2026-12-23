import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        for w, h in ((1280, 900), (390, 844)):
            pg = await b.new_page(viewport={"width": w, "height": h})
            await pg.goto("file:///home/claude/cv-web/index.html"); await pg.wait_for_timeout(5000)
            for c in ["clear", "sh juegos/5-en-raya.sh", "1", "8 8", "7 7", "9 8"]:
                await pg.fill("#cmdin", c); await pg.press("#cmdin", "Enter"); await pg.wait_for_timeout(120)
            await pg.wait_for_timeout(600)
            await pg.evaluate("screen.scrollTop = screen.scrollHeight")
            await pg.wait_for_timeout(400)
            await pg.screenshot(path=f"shot-g-{w}.png")
            print(w, await pg.evaluate("(() => { const e = [...document.querySelectorAll('.board5')].pop(); return [e.scrollWidth, e.clientWidth, getComputedStyle(e).fontSize]; })()"))
        await b.close()
asyncio.run(main())
