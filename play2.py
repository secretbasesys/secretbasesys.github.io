import asyncio
from playwright.async_api import async_playwright
EXE="/workspace/.cache/chrome/chrome-linux64/chrome"
async def shot(pg,path):
    await pg.screenshot(path=path)
async def run():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path=EXE,args=["--no-sandbox"])
        # bastion
        ctx=await b.new_context(viewport={"width":1280,"height":720},locale="ko-KR")
        pg=await ctx.new_page()
        await pg.goto("https://secretbasesys.github.io/bastion-architect/",wait_until="load",timeout=40000)
        await pg.wait_for_timeout(2200)
        await pg.get_by_role("button",name="새 성채 짓기").click()
        await pg.wait_for_timeout(1500)
        await shot(pg,"work/arcade-hub/raw_thumbs/bas_s1.png")
        btns=await pg.locator("button").all_inner_texts()
        print("bastion s1 buttons:",[x.strip()[:16] for x in btns if x.strip()][:12])
        await ctx.close()
        # pack forge
        ctx=await b.new_context(viewport={"width":1280,"height":720},locale="ko-KR")
        pg=await ctx.new_page()
        await pg.goto("https://secretbasesys.github.io/pack-forge-tactics/",wait_until="load",timeout=40000)
        await pg.wait_for_timeout(2200)
        await pg.get_by_role("button",name="새로운 여정").click()
        await pg.wait_for_timeout(1500)
        await shot(pg,"work/arcade-hub/raw_thumbs/pf_s1.png")
        btns=await pg.locator("button").all_inner_texts()
        print("packforge s1 buttons:",[x.strip()[:16] for x in btns if x.strip()][:12])
        await ctx.close()
        await b.close()
asyncio.run(run())
