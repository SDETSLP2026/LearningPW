/*
-Tags will help you define/store testcases as per there type of functionality
- In PW for every test we can add tags--> @symbol with tagname
@regression @login @smoke

--grep works with tags
1. To run specific tag
npx playwright test --grep "@smoke"

2.To run multiple tags 
npx playwright test --grep "@smoke|@functional"

3. To skip any test from current execution with tag
npx playwright test --grep-invert "@tagname"

object based tag added in version 1.40 or 45 {tag:"@smoke"}

*/


import { test, expect } from "@playwright/test";

test("TC for Google Application @regression", async ({ page }) => {

    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle("Google");

})

test("TC for CRM Application @smoke", async ({ page }) => {

    await page.goto("https://automationplayground.com/crm/");
    await expect(page).toHaveTitle("Customer Service");

})

test("TC for Facebook Application @regression", async ({ page }) => {

    await page.goto("https://www.facebook.com");
    console.log("Application title is: " + await page.title());

})

test("TC for OpenCart Application @functional", async ({ page }) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?");
    await expect(page).toHaveTitle("Your Store##");

})

//object based tag added in version 1.40 or 45 {tag:"@smoke"}

test("Test for Open cart application {tag:'@smoke'}", async ({ page }) => {
    await page.goto("https://tutorialsninja.com/demo/index.php?");
    await expect(page).toHaveTitle("Your Store");

})