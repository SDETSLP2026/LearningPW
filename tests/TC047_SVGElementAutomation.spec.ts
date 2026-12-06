/*
SVG i.e. scalar vector graph elements (icons) sometimes cannot identified using xPaths
    //*[name()='svg']
    //*[local-name()='svg']
*/

import { test, expect, Locator } from "@playwright/test";

test("Test for SVG elements with xpath name()/local-name()", async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await expect(page.locator("input[name='username']")).toBeVisible();

    let allLinks: Locator[] = await page.locator("//a/*[local-name()='svg']").all();

    // allLinks.forEach(async(link)=>{
    // await link.click();
    // })

    for (let i of allLinks) {
        await i.click();
    }

    await page.waitForTimeout(2000);
})

test("Test for forecasting map which is a SVG element", async ({ page }) => {

    await page.goto("https://petdiseasealerts.org/alerts-map#/");

    await page.waitForLoadState('domcontentloaded');

    //WaitFor({state:"visible" | "attached" | "detached" | "hidden" | undefined; })
    await page.locator("g[id='features']>g[id='states']>g").first().waitFor({ state: 'visible' });

    let allStates: Locator[] = await page.locator("g[id='features']>g[id='states']>g").all();

    console.log("Total states are: " + allStates.length);

    //<g id="washington" class="state">
    for (let state of allStates) {
        //value of id attribute
        console.log(await state.getAttribute("id"));
    }

    await page.waitForTimeout(2000);
})