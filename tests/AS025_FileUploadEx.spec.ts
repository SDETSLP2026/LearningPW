/*
Assignment 25: File Upload
==========================
Navigate to https://naveenautomationlabs.com/opencart/ui/file-upload.html and 
automate all file upload scenarios
*/

import { test, expect } from "@playwright/test";

test.describe("Tests for file upload scenarios", () => {

    test("Test for single file upload", async ({ page }) => {

        await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");

        await page.getByText("Single File Upload").scrollIntoViewIfNeeded();

        await page.locator("input#single-file").setInputFiles("src/Files/Appiumsetup.txt");

        await expect(page.locator("div.file-item")).toBeVisible();
        await expect(page.locator("div.file-name")).toHaveText(/Appiumsetup/);

        console.log("Uploaded file name is: " + await page.locator("div.file-name").innerText());

        await page.waitForTimeout(2000);

    })


    test("Test for multiple files upload", async ({ page }) => {
        await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");

        await page.getByText("Multiple Files Upload").scrollIntoViewIfNeeded();

        await page.locator("input#multi-file").setInputFiles(["src/Files/Appiumsetup.txt", "src/Files/Automate API E2E scenarios.pdf"]);

        //await expect(page.locator("div.file-item")).toBeVisible();

        let uploadedFileNames: string[] = await page.locator("div.file-name").allInnerTexts();

        if (uploadedFileNames.includes("Appiumsetup.txt") || uploadedFileNames.includes("Automate API E2E scenarios.pdf")) {
            console.log("Multiple files upload successful...");
            console.log("Uploaded file names are: " + uploadedFileNames);
        }

        await page.waitForTimeout(2000);
    })


    test("Test for file upload where type=file not available", async ({ page }) => {

        await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");

        await page.getByRole('heading', { name: 'Upload Without <input type="file">' }).scrollIntoViewIfNeeded();

        //Trigger an event here
        let [fileUploadWindow] =
            await Promise.all([
                //to monitor that file chooser window start even
                page.waitForEvent('filechooser'),
                page.locator("button#custom-upload-btn").click()
            ])

        await fileUploadWindow.setFiles("src/Files/Appiumsetup.txt");

        await expect(page.locator("div.file-item")).toBeVisible();
        await expect(page.locator("div.file-name")).toHaveText(/Appiumsetup/);

        console.log("Uploaded file name is: " + await page.locator("div.file-name").innerText());

        await page.waitForTimeout(2000);

    })

})