import asyncio
from playwright.async_api import async_playwright
EXE="/workspace/.cache/chrome/chrome-linux64/chrome"
async def run():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=EXE,args=["--no-sandbox"])
        for g in ["bastion-architect","pack-forge-tactics"]:
            ctx=await b.new_context(viewport={"width":1280,"height":800},locale="ko-KR")
            pg=await ctx.new_page()
            await pg.goto(f"https://secretbasesys.github.io/{g}/",wait_until="load",timeout=40000)
            await pg.wait_for_timeout(2500)
            btns=await pg.locator("button").all_inner_texts()
            print(g, [b.strip()[:20] for b in btns if b.strip()][:14])
            await ctx.close()
        await b.close()
asyncio.run(run())
