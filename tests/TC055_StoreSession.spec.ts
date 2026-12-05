import { test, expect } from "@playwright/test";

test("Test for Opencart login", async ({ page }) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    await page.getByPlaceholder("E-Mail Address").fill("test2525@gmail.com");
    await page.getByPlaceholder("Password").fill("test123");
    await page.locator("input[value='Login']").click();

    //store this login session
    //Page.context(): BrowserContext : Get the browser context that the page belongs to.

    /*
    storeState(): Returns storage state for this browser context, contains current cookies, 
    local storage snapshot, IndexedDB snapshot, origin private file system snapshot and virtual WebAuthn credentials.
    
    To store surrent session in to session.json file
    create folder auth in root directory of project
    and add path in storageState() 
    when you run test automatically current browser session will be added
    into session.json file and it will attached into auth folder
    */

    await page.context().storageState({ path: "auth/session.json" });

})