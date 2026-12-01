import { test, expect } from "@playwright/test";

test("Test for Shadow DOM element for open root", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    //Scroll to the webelement
    await page.locator("//h2[text()='ShadowDOM']").scrollIntoViewIfNeeded();

    //ShadowDOM element
    let text1: string = await page.locator("span.info").innerText();
    console.log("Text1: " + text1);

    //Nested ShadowDOM element
    let text2: string = await page.getByText("Laptops").last().innerText();
    console.log("Text2: " + text2);

    //blog link: ShadowDOM element
    await page.getByText("Blog").last().click();
    await page.waitForTimeout(2000);

    //Assertion for URL must contains tools
    await expect(page).toHaveURL(/tools/);
    console.log("User navigated to blog page...!");

    //Go Back
    await page.goBack();

    //fileUpload: ShadowDOM element
    await page.locator("input[type='file']").last().setInputFiles("src/Files/Appiumsetup.txt");

    await page.waitForTimeout(2000);
})

test("Test for ShadowDOM elements", async ({ page }) => {

    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");

    await page.getByText("3 · Two-Level Nested Shadow DOM").scrollIntoViewIfNeeded();

    //element is shadow dom element
    await page.getByTestId("inner-input").fill("Hello All!");

    //assertion for value
    await expect(page.getByTestId("inner-input")).toHaveValue("Hello All!");

    //4th example
    await page.locator("#deep-btn").click();

    //assert message
    await expect(page.locator("#deep-output")).toHaveText("🎯 Reached the deepest shadow!");
    console.log("Text is: ", await page.locator("#deep-output").innerText());

    await page.waitForTimeout(2000);
})

test("Test for closed shadow dom element", async ({ page }) => {

    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");

    await page.getByText("6 · Closed Shadow DOM").scrollIntoViewIfNeeded();

    //element is with closed root
    await page.locator("#closed-input").fill("Automating closed dom element");//error

    //error as element is inside closed dom

    await page.waitForTimeout(2000);
})

test.only("Test for closed shadow dom element with solution", async ({ page }) => {

    await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");

    await page.getByText("6 · Closed Shadow DOM").scrollIntoViewIfNeeded();

    //heading
    await page.getByText("6 · Closed Shadow DOM").click();

    await page.keyboard.press('Tab');

    //element is with closed root
    //await page.locator("#closed-input").fill("Automating closed dom element");

    await page.keyboard.type("Automating closed dom element with keyboard op")

    await page.waitForTimeout(2000);
})