import { test, expect } from "@playwright/test";

test("Test for screenshots", async ({ page }) => {

    await page.goto("https://www.freshworks.com/", { waitUntil: "domcontentloaded" });

    // await page.waitForLoadState('domcontentloaded');

    await page.locator("h1>span.fw-card__title-text").waitFor({ state: "visible" });

    // let timeStamp = new Date().getTime();
    // await page.screenshot({ path: "src/screenshots/HomePage" + timeStamp + ".png" });

    // full page:fullPage: true 
    // await page.screenshot({ path: "src/screenshots/FullPage" + timeStamp + ".png", fullPage: true });


    //Manually how to attached sceenshot in report
    //screenshot() - Returns the buffer with the captured screenshot.
    let bufferPicture = await page.screenshot({ fullPage: true });

    // test.info() - Returns information about the currently running test. This method can only be called 
    // during the test execution, otherwise it throws.
    await test.info().attach("FreshworksScreenshot", {
        body: bufferPicture,
        contentType: 'image/png'
    })

    await page.waitForTimeout(2000);
})