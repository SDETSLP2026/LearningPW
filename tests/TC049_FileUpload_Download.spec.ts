import { test, expect } from "@playwright/test";

test("Test for single file upload", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.getByText("Upload Files").scrollIntoViewIfNeeded();

    //File selection
    //Upload file or multiple files into <input type="file">
    //For inputs with a [webkitdirectory] attribute, only a single directory path is supported.

    await page.locator("#singleFileInput").setInputFiles("src/Files/Appiumsetup.txt");

    //Click on the "Upload Single File" button
    await page.getByText("Upload Single File").click();

    //Single file selection
    let statusMessage: string = await page.locator("#singleFileStatus").innerText();

    //Assert for text
    await expect(page.locator("#singleFileStatus")).toHaveText(/Single file selected/);
    console.log("File status is: " + statusMessage);

    await page.waitForTimeout(2000);
})

test("Test for multiple files upload", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.getByText("Upload Files").scrollIntoViewIfNeeded();

    //File selection
    //Upload file or multiple files into <input type="file">
    //For inputs with a [webkitdirectory] attribute, only a single directory path is supported.

    //Array of files are provided with multiple file names
    await page.locator("#multipleFilesInput").setInputFiles(["src/Files/Appiumsetup.txt", "src/Files/Automate API E2E scenarios.pdf"]);

    await page.getByText("Upload Multiple Files").click();

    let statusMessage = await page.locator("#multipleFilesStatus").innerText();

    await expect(page.locator("#multipleFilesStatus")).toHaveText(/Multiple files selected/);
    console.log("Message is: " + statusMessage);

    await page.waitForTimeout(2000);
})

test("Test file upload where type=file is not available", async ({ page }) => {

    await page.goto("https://naveenautomationlabs.com/opencart/ui/file-upload.html");

    //Trigger an event here
    let [fileUploadWindow] =
        await Promise.all([
            //to monitor that file chooser window start even
            page.waitForEvent('filechooser'),
            page.locator("#custom-upload-btn").click()
        ])

    //on that window we select file
    await fileUploadWindow.setFiles("src/Files/Appiumsetup.txt");

    await page.waitForTimeout(2000);
})

test("Test for File Download", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/download");

    //This step downloads the file on PW browser and not on the actual downloads folder
    //await page.locator("//a[text()='hello.txt']").click();

    //We can create a folder in our project folder and download a file there.
    let [downloadedFile] =
        await Promise.all([
            page.waitForEvent('download'),
            page.locator("//a[text()='textfile.txt']").click()
        ])

    //Get the filename: suggestedFileName
    console.log("File name is: " + downloadedFile.suggestedFilename());

    //save file in download folder
    //Copy the download to a user-specified path.
    await downloadedFile.saveAs("src/download/" + downloadedFile.suggestedFilename())

    await page.waitForTimeout(2000);
})

