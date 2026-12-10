import { test, expect } from "@playwright/test";

/*
test.use() - Specifies options or fixtures to use in a single test file or a test.describe([title, details, callback]) group. 
Most useful to set an option, for example set locale to configure context fixture.
*/

test.use({ storageState: "auth/session.json" })

test("Tets for Cart page", async ({ page }) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=checkout/cart");

    await page.waitForTimeout(2000);

})