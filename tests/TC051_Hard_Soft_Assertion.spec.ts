import { test, expect, Locator } from "@playwright/test";

test("Test for Hard Assertion", async ({ page }) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    //generic assertion:nodejs: autowait 5sec is not applicable here
    expect(page.url()).toBe("https://tutorialsninja.com/demo/index.php?route=account/login");

    //partial match
    expect(page.url()).toContain("account/login");

    //playwright level assertion: autowait is applicable :5sec
    await expect(page).toHaveURL("https://tutorialsninja.com/demo/index.php?route=account/login");

    //partial match with regular expression
    await expect(page).toHaveURL(/account\/login/);

    //title
    await expect(page).toHaveTitle("Account Login");

    //toHaveText():Returning Customer
    await expect(page.getByText("Returning Customer").first()).toHaveText("Returning Customer");
    console.log("Text is: " + await page.getByText("Returning Customer").first().innerText());

    //toHaveValue()
    let inputEmailElement: Locator = page.locator("#input-email");

    //element is visible
    await expect(inputEmailElement).toBeVisible();

    //element is enabled
    await expect(inputEmailElement).toBeEnabled();

    //element is editable
    await expect(inputEmailElement).toBeEditable();

    await inputEmailElement.fill("test@gmail.com");

    await expect(inputEmailElement).toHaveValue("test@gmail.com");

    //test for dom attribute attached or not: placeholder="E-Mail Address"
    await expect(inputEmailElement).toHaveAttribute("placeholder", "E-Mail Address");

    //toHaveCount()
    await expect(page.locator("footer a")).toHaveCount(16);

})

test("Test for Soft Assertion", async ({ page }) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/login");

    //generic assertion:nodejs: autowait 5sec is not applicable
    expect.soft(page.url()).toBe("https://tutorialsninja.com/demo/index.php?route=account/login");

    //partial match
    expect.soft(page.url()).toContain("account/login");

    //playwright level assertion: autowait is applicable :5sec
    await expect.soft(page).toHaveURL("https://tutorialsninja.com/demo/index.php?route=account/login")

    //partial match with regular expression
    await expect.soft(page).toHaveURL(/account\/login/);

    //title
    await expect.soft(page).toHaveTitle("Account Login");

    //toHaveText():Returning Customer
    await expect.soft(page.getByText("Returning Customer").first()).toHaveText("Returning Customer$$$");
    console.log("Text is: " + await page.getByText("Returning Customer").first().innerText());

    //toHaveValue()
    let inputEmailElement: Locator = page.locator("#input-email");

    //element is visible
    await expect.soft(inputEmailElement).toBeVisible();

    //element is enabled
    await expect.soft(inputEmailElement).toBeEnabled();

    //element is editable
    await expect.soft(inputEmailElement).toBeEditable();

    await inputEmailElement.fill("test@gmail.com");

    await expect.soft(inputEmailElement).toHaveValue("test@gmail.com");

    //test for dom attribute attached or not: placeholder="E-Mail Address"
    await expect.soft(inputEmailElement).toHaveAttribute("placeholder", "E-Mail Address");

    //toHaveCount()
    await expect.soft(page.locator("footer a")).toHaveCount(16);

})