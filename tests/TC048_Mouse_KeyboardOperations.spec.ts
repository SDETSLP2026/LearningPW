/*
Mouse operations - Right Click, Left Click, Mouse Hover, Drag & Drop

Actions class
*/

import { test, expect, Locator } from "@playwright/test";

test("Test for Rightclick action", async ({ page }) => {

    //alert handling event
    page.on('dialog', async (alertBox) => {

        console.log("Alert type: " + alertBox.type());
        console.log("Alert text is: " + alertBox.message());

        if (alertBox.type() === 'alert') {
            await alertBox.accept();
        }
    })

    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

    //Right click action on "right click me" button
    await page.getByText("right click me").click({ button: 'right' });

    //Fetching all the options from the opened list
    let allOptions: Locator[] = await page.locator("ul.context-menu-list>li>span").all();
    console.log("Total options are: " + allOptions.length); //6

    for (let option of allOptions) {

        console.log(await option.innerText());

        if ((await option.innerText()).includes("Delete")) {
            await option.click();
            //alert will open and autodismiss by PW
        }
    }
    await page.waitForTimeout(2000);
})

test("Test for Doubleclick action", async ({ page }) => {

    //alert
    page.on('dialog', async (alertBox) => {

        console.log("Alert type: " + alertBox.type());
        //assert alert message  
        expect(alertBox.message()).toBe("You double clicked me.. Thank You..");
        console.log("Alert text is: " + alertBox.message());

        if (alertBox.type() === 'alert') {
            await alertBox.accept();
        }
    })

    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

    await page.getByText("Double-Click Me To See Alert").dblclick();

})

test("Test for Mouse hover on element", async ({ page }) => {

    await page.goto("https://www.naukri.com/");

    //Hover over the matching element.
    await page.getByText("Jobs").first().hover();

    //all elements
    let allOptions: Locator[] = await page.locator("div.nI-gNb-Jobs>ul>li>a").all();

    for (let i of allOptions) {
        console.log(await i.innerText());
        if ((await i.innerText()).includes("MNC jobs")) {
            await i.click();
            break;
        }
    }

    await page.locator("//h1[text()='Mnc Jobs']").waitFor({ state: 'visible' });

    await page.waitForTimeout(2000);
})


test("Test for Drag and drop ", async ({ page }) => {

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");

    await page.getByText("Drag and Drop").scrollIntoViewIfNeeded();

    let sourceEle = page.locator("#draggable");
    let targetEle = page.locator("#droppable");

    //Drag the source element towards the target element and drop it.
    await sourceEle.dragTo(targetEle);

    await page.waitForTimeout(2000);
})


test("Test for copy and paste scenario", async ({ page }) => {


    /*
    windows
    ----------------
    Control+A: select entire text
    Control+C: Copy
    Control+V: paste

    Mac
    ---------------
    Meta+A: select all
    Meta+C: copy
    Meta+V: paste

    common solution
    =====================
    ControlOrMeta+A: select all
    ControlOrMeta+C: copy
    ControlOrMeta+V: paste

    */
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    //To extract & copy username text - 'Admin'
    await page.locator("//p[text()='Username : Admin']").waitFor({ state: 'visible' });

    let text1: string = await page.locator("//p[text()='Username : Admin']").innerText();
    console.log(text1); //Username : Admin

    let userName = text1.split(" : ")[1];
    console.log(userName); //Admin

    //paste
    await page.getByPlaceholder("Username").fill(userName); //Admin is entered
    await page.getByPlaceholder("Username").press("ControlOrMeta+A"); //Select all
    await page.getByPlaceholder("Username").press("ControlOrMeta+C"); //Copied text from username field
    await page.getByPlaceholder("Password").press("ControlOrMeta+V");//Pasted text in password field

    expect(page.getByPlaceholder("Password")).toHaveValue("Admin");

    await page.waitForTimeout(2000);

})

test("Test for Register page automation with keywboard command", async ({ page }) => {

    await page.goto("https://tutorialsninja.com/demo/index.php?route=account/register");

    //special keyboard scenarios to press one by one key
    await page.getByPlaceholder("First Name").pressSequentially("Amit", { delay: 400 });

    //press tab + type: lastname
    await page.keyboard.press('Tab');
    await page.keyboard.type("Sharma");

    //dynamic email
    let email = "amit" + new Date().getTime() + "@gmail.com";
    console.log(email);

    //email
    await page.keyboard.press('Tab');
    await page.keyboard.type(email);


    //telephone

    await page.keyboard.press('Tab');
    await page.keyboard.type("787898098");

    //password
    await page.keyboard.press('Tab');
    await page.keyboard.type("test123");


    //confirm password
    await page.keyboard.press('Tab');
    await page.keyboard.type("test123");

    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');


    //Space is key which we can use to activate any checkbox,radiobutton or link
    await page.keyboard.press('Space');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');//click
    await page.waitForTimeout(2000);
})