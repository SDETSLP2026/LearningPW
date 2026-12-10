import { test, expect } from "@playwright/test";

test("Test for Opencart login", async ({ page }) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    await page.getByPlaceholder("E-Mail Address").fill("test2525@gmail.com");
    await page.getByPlaceholder("Password").fill("test123");
    await page.locator("input[value='Login']").click();

    //store this login session
    //Page.context(): BrowserContext : Get the browser context that the page belongs to.

    /*
    storageState(): Returns storage state for this browser context, 
    which contains current cookies, local storage snapshot, IndexedDB snapshot, 
    origin private file system snapshot and virtual WebAuthn credentials.
    
    StorageState
    ==================
    - Here In PW we can store login session and reuse it for further test
    - To store current session in to 'session.json' file
        -- create folder auth in root directory of project
        -- add path in storageState() 
    - when you run test, automatically current browser session will be added into session.json file 
    and it will be attached into auth folder.

    To reuse
    test.use({storageState:"auth/session.json"})
    */

    await page.context().storageState({ path: "auth/session.json" });

})