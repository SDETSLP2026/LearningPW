import { test, expect } from "@playwright/test";

//create test suite: collection of test cases
//to run any test suite in sequence : use serial property

test.describe.serial("This is a test suite - 1", () => {

    test("TC for Google Application", async ({ page }) => {

        await page.goto("https://www.google.com");
        await expect(page).toHaveTitle("Google");

    })
    test("TC for CRM Application", async ({ page }) => {

        await page.goto("https://automationplayground.com/crm/");
        await expect(page).toHaveTitle("Customer Service");

    })
    test("TC for OpenCart Application", async ({ page }) => {

        await page.goto("https://tutorialsninja.com/demo/index.php?");
        await expect(page).toHaveTitle("Your Store##");

    })

})

test.describe.skip("This is a test suite - 2", () => {

    test("TC for Facebook Application", async ({ page }) => {

        await page.goto("https://www.facebook.com");
        console.log("Application title is: " + await page.title());

    })

})