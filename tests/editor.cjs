const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({
    executablePath: "/usr/local/bin/chromium",
    args: ["--no-sandbox"],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1450, height: 960 } });
    p.setDefaultTimeout(5500);
    p.on("pageerror", (e) => console.log(e.message));
    await p.goto("http://localhost:9873");
    const f = p.frameLocator("iframe").first(),
      btn = (t) => f.getByRole("button", { name: t, exact: true }),
      click = (t) => btn(t).click(),
      pause = () => p.waitForTimeout(350),
      field = f.locator("article input").first();
    await f.locator(".handle").first().waitFor();
    await pause();
    await f.locator("main").screenshot({ path: "/data/desktop.png" });
    await click("Saved");
    console.log(await f.locator("article").innerText());
    await click("Event");
    await field.fill("Studio test");
    await click("＋ New");
    await p.keyboard.press("Escape");
    await pause();
    assert.equal(await field.inputValue(), "Studio test");
    let handle = btn("Move Artwork");
    const orig = await handle.boundingBox();
    await handle.dragTo(handle, { targetPosition: { x: 25, y: 20 } });
    await pause();
    assert.notEqual((await handle.boundingBox()).x, orig.x);
    await click("↶ Undo");
    await pause();
    assert.equal((await handle.boundingBox()).x, orig.x);
    console.log("undo ok");
    await click("Media");
    const files = f.locator("input[type=file]");
    for (let i = 0; i < 2; i++) {
      await files.nth(i).setInputFiles("blocks/hello-world/src/art/50.png");
      await pause();
    }
    console.log("uploads", await f.locator(".uploads img").count());
    await click("Save");
    await pause();
    console.log(await f.locator("header").innerText());
    await click("Event");
    await field.fill("Updated test");
    await click("Save");
    await pause();
    console.log(await f.locator("header").innerText());
    await click("Saved");
    console.log(await f.locator("article").innerText());
    await f
      .locator(".pick")
      .filter({ hasText: "Updated test" })
      .first()
      .click();
    assert.equal(await field.inputValue(), "Updated test");
    await click("Media");
    assert.equal(await f.locator(".uploads img").count(), 2);
    await click("Event");
    for (const fmt of [
      "Luma thumbnail",
      "LinkedIn / X",
      "Instagram Story",
      "Wallpaper",
    ]) {
      await click(fmt);
      await pause();
      await click("↓ Export PNG");
      let img = f.locator("dialog img");
      await img.waitFor();
      await img.evaluate((i) => i.decode());
      assert.deepEqual(
        await img.evaluate((i) => [i.naturalWidth, i.naturalHeight]),
        {
          "Luma thumbnail": [1080, 1080],
          "LinkedIn / X": [1600, 900],
          "Instagram Story": [1080, 1920],
          Wallpaper: [2378, 454],
        }[fmt],
      );
      console.log(fmt, "passed");
      await click("Done");
    }
    await click("Artwork");
    console.log("wall slots", await f.locator(".wallSlots button").count());
    await f.locator(".wallSlots button").last().click();
    await f.locator(".grid button").first().click();
    await click("Luma thumbnail");
    await click("Event");
    await p.getByText("Appearance", { exact: true }).first().click();
    await p
      .locator('select:has(option[value="dark"])')
      .first()
      .selectOption("dark");
    await p.keyboard.press("Escape");
    await p.setViewportSize({ width: 500, height: 1050 });
    await pause();
    await f.locator("canvas").waitFor();
    await pause();
    console.log(
      await f
        .locator("body")
        .evaluate((e) => [
          e.clientWidth,
          e.scrollWidth,
          getComputedStyle(e).backgroundColor,
        ]),
    );
    await f.locator("main").screenshot({ path: "/data/narrow.png" });
  } finally {
    await b.close();
  }
})();
