/*
Assignment 22: Shadow dom
==========================
Navigate to https://naveenautomationlabs.com/opencart/ui/shadow-dom.html app
and automate all given examples

[Open]			1 · Single Shadow DOM	
[Open] 			2 · Shadow DOM Form
[Nested] 		3 · Two-Level Nested Shadow DOM 
[3-Deep]		4 · Three-Level Deep Shadow DOM 
[Open + Slots] 	5 · Shadow DOM with Slots 
[Closed] 		6 · Closed Shadow DOM 
[Open]			7 · Shadow DOM Todo List
[Nested]		8 · Nested Shadow Dropdown 

*/

import { test, expect, Locator } from "@playwright/test";
test.describe("Test suite for OpenCart application - ShadowDOM elements", () => {

    test("TC:- 1 · Open Single Shadow DOM", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("1 · Single Shadow DOM").scrollIntoViewIfNeeded();

        //Capture the introduction text 
        console.log("Intro Text is shown as: " + await page.locator("p#shadow-text").innerText());

        //Click on Click Me button
        await page.locator("button#shadow-btn").click();

        //Postclick - Capture & print the message 
        console.log("The message shown after button click is: " + await page.locator("div#shadow-output").innerText());

        await page.waitForTimeout(2000);

    })

    test("TC:- 2 · Open Shadow DOM Form", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("2 · Shadow DOM Form").scrollIntoViewIfNeeded();

        //Filling a form
        await page.getByPlaceholder("Enter username").fill("Swapnil Padekar");
        await page.getByPlaceholder("Enter email").fill("sdet.slpadekar2026@gmail.com");
        await page.getByPlaceholder("Tell us about yourself...").fill("I am a SDET aspirant.");

        await page.locator("button#submit-btn").click();

        console.log("The confirmation message shown here: " + await page.locator("div#form-result").innerText());
    })

    test("TC:- 3 · Two-Level Nested Shadow DOM", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("3 · Two-Level Nested Shadow DOM").scrollIntoViewIfNeeded();

        //Text-field - enter text
        await page.getByTestId("inner-input").fill("Hello All!");

        //assertion for the entered value
        await expect(page.getByTestId("inner-input")).toHaveValue("Hello All!");

        await page.waitForTimeout(2000);
    })

    test("TC:- 4 · Three-Level Deep Shadow DOM", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("4 · Three-Level Deep Shadow DOM").scrollIntoViewIfNeeded();

        //Click on the 'Deep Click' button
        await page.locator("#deep-btn").click();

        //assert message
        await expect(page.locator("#deep-output")).toHaveText("🎯 Reached the deepest shadow!");
        console.log("Text is: ", await page.locator("#deep-output").innerText());

        await page.waitForTimeout(2000);
    })

    test("TC:- 5 · Open Shadow DOM with Slots", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("5 · Shadow DOM with Slots").scrollIntoViewIfNeeded();

        //Click on the Slotted Button
        let slottedBtn = page.getByRole('button', { name: 'Slotted Button' });

        // 1. Initial state
        await expect(slottedBtn).toBeVisible();
        await expect(slottedBtn).toHaveText("Slotted Button");

        // 2. Click
        await slottedBtn.click();

        // 3. Text changes temporarily
        let clickedBtn = page.getByRole('button', { name: '✓ Slotted button clicked!' });
        await expect(clickedBtn).toBeVisible();
        await expect(clickedBtn).toHaveText("✓ Slotted button clicked!");

        // 4. Text is restored after a few seconds
        await expect(slottedBtn).toHaveText("Slotted Button", { timeout: 3000 });

        await page.waitForTimeout(2000);
    })

    test("TC:- 6 · Closed Shadow DOM", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("6 · Closed Shadow DOM ").scrollIntoViewIfNeeded();

        //heading
        await page.getByText("6 · Closed Shadow DOM").click();

        await page.keyboard.press('Tab');

        //element is with closed root
        //await page.locator("#closed-input").fill("Automating closed dom element");

        await page.keyboard.type("Automating closed dom element with keyboard actions.")

        await page.waitForTimeout(2000);

    })

    test("TC:- 7 · Open Shadow DOM Todo List", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("7 · Shadow DOM Todo List").scrollIntoViewIfNeeded();

        let newTask = "New-Task added on Sun_06122026";

        //Add a new todo
        await page.locator("input#new-todo").fill(newTask);
        await page.locator("button#add-btn").click();

        //Capture all the list items
        let allToDos: string[] = await page.locator("ul#todo-list>li").allInnerTexts();
        console.log(allToDos);

        for (let toDo of allToDos) {
            if (toDo.includes(newTask)) {
                await page.locator("ul#todo-list>li>input").last().check();
                await expect(page.locator("ul#todo-list>li>input").last()).toBeChecked();
                console.log("The checkbox is checked for - " + newTask);
            }
        }
    })

    test("TC:- 8 · Nested Shadow Dropdown", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/shadow-dom.html");
        await page.getByText("8 · Nested Shadow Dropdown").scrollIntoViewIfNeeded();

        //Capturing all the elements from Dropdown list
        let allDropdownOptions: string[] = await page.locator("select#framework-select>option").allInnerTexts();
        console.log("Count of all dropdown options are: " + allDropdownOptions.length);

        console.log("Here is a list of all dropdown options - ");
        for (let dropdownOption of allDropdownOptions) {
            console.log(dropdownOption);
        }

        //Select 'Playwright'
        await page.getByTestId("framework-select").selectOption("Playwright");

        //Validate shown message - Selected: playwright
        expect(await page.locator("div#select-output").innerText()).toBe("Selected: playwright");
        console.log("Dropdown option - " + await page.locator("div#select-output").innerText());
    })
})