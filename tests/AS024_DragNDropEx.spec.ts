/*
Assignment 24: drag and drop
==========================
Navigate to https://jqueryui.com/droppable/#default app and 
take the source element and drag it to target element
*/

import { test, expect, Locator, FrameLocator } from "@playwright/test";

test("Test for Drag & Drop feature automation", async ({ page }) => {

    await page.goto("https://jqueryui.com/droppable/#default");

    let iFrame: FrameLocator = page.frameLocator("iframe.demo-frame");

    let sourceEle: Locator = iFrame.locator("div#draggable");
    let targetEle: Locator = iFrame.locator("div#droppable");

    await sourceEle.dragTo(targetEle);
    console.log("The source element is dragged & dropped to target element.");

    await page.waitForTimeout(2000);
})