import { test, expect, Locator } from "@playwright/test"

test("Test for Rightclick action", async ({ page }) => {

    //alert
    page.on('dialog', async (alertBox) => {

        console.log("Alert type: " + alertBox.type());
        console.log("Alert text is: " + alertBox.message());

        if (alertBox.type() === 'alert') {
            await alertBox.accept();
        }
    })

    await page.goto("https://demo.guru99.com/test/simple_context_menu.html");

    await page.getByText("right click me").click({ button: 'right' });

    let allOptions: Locator[] = await page.locator("ul.context-menu-list>li>span").all();
    console.log("Total options are: " + allOptions.length);

    for (let i of allOptions) {

        console.log(await i.innerText());

        if ((await i.innerText()).includes("Delete")) {
            await i.click();
            //alert will open and autodismiss by pw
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