//In Playwright, automatic waiting is built into locator actions and web first assertions. 

import { test, expect } from "@playwright/test";

test("Test for timeout", async ({ page }) => {

    //individual setup - Test timeout of 40000ms exceeded.
    test.setTimeout(40000);


    await page.goto("https://automationplayground.com/crm/login.html");

    //await page.getByPlaceholder("Enter email").fill("test@gmail.com");
    //autowaiting for actionable commands(locator action) - 30sec

    //await page.getByPlaceholder("Enter email##").fill("test@gmail.com");//Error: locator.fill: Test timeout of 30000ms exceeded.
    //actionable timeout:locator.fill: Timeout 10000ms exceeded.

    //await page.getByPlaceholder("Enter email##").fill("test@gmail.com",{timeout:10000}); // Timeout 20000ms exceeded.

    //await page.getByPlaceholder("Enter email##").fill("test@gmail.com");// Timeout 20000ms exceeded.

    await page.getByPlaceholder("Password").fill("test123");
    await page.getByText("Submit$$").click();


    //await expect(page).toHaveURL(/customers/);//valid
    //default timeout 5sec:  Expect "toHaveURL" with timeout 3000ms default timeout overridden by global setup

    //await expect(page).toHaveURL(/customersssss/);//Error: expect(page).toHaveURL(expected) failed 5sec
    //Important: An individual assertion timeout overrides the global assertion timeout. 

    //await expect(page).toHaveURL(/customersssss/,{timeout:2000});//local test assertion timeout customized

    console.log("User navigated to customers page!");

})