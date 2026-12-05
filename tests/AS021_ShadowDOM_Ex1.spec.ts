/*
Assignment 21: Shadow dom
=========================
Navigate to https://testautomationpractice.blogspot.com/p/playwrightpractice.html app
and automate all shadow dom elements
*/

import { test, expect, Locator } from "@playwright/test";

test("Test for Shadow DOM open root elements", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.getByText("ShadowDOM").scrollIntoViewIfNeeded();

    //Get the text "Mobiles"
    let textMobiles: string = await await page.locator("span.info").innerText();
    console.log("The first text shown in ShadowDOM is: " + textMobiles);

    //Get the text "Laptops"
    let textLaptops: string = await page.getByText("Laptops").last().innerText();
    console.log("The first text shown in ShadowDOM is: " + textLaptops);

    //Click on the link "Blog" & validate the page title 
    await page.getByText("Blog").last().click();
    await page.waitForTimeout(1000);
    expect(page).toHaveTitle(/PlaywrightPractice/);
    console.log("User navigated to BLOG page...!");
    await page.goBack(); //Return to base page
    console.log("User navigated to BASE page...!");
    await page.waitForTimeout(1000);

    //Enter text into text-field
    let textfield: Locator = page.locator("input[type=text]").last();
    textfield.fill("Navi Mumbai International Airport");
    //expect(await textfield.inputValue()).toBe("Navi Mumbai International Airport");

    //Select the checkbox
    let checkbox: Locator = page.locator("input[type=checkbox]").last();
    expect(checkbox).not.toBeChecked();
    checkbox.check();
    expect(checkbox).toBeChecked();
    console.log("Checkbox is selected.");

    //Choose a file & validate the filename
    let chooseFile: Locator = page.locator("input[type='file']").last();
    chooseFile.setInputFiles("src/Files/Appiumsetup.txt");
    //expect(chooseFile).toHaveText(/Appiumsetup/);

    //Click on the link "Youtube"
    await page.getByText("Youtube").click();
    await page.waitForTimeout(1000);
    expect(page).toHaveURL(/playwrightpractice/);
    console.log("User navigated to YOUTUBE page...!");
    await page.goBack(); //Return to base page
    console.log("User navigated to BASE page...!");


    await page.waitForTimeout(2000);

})