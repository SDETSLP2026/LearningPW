/*
Assignment 23:Mouse hover
==========================
Navigate to https://www.naukri.com/ page 
then mouse hover on Jobs,Companies,Services and get all sub options in console
*/

import { test, expect, Locator } from "@playwright/test";

test.describe("Test for Naukri portal - mousehover on Jobs, Companies, Services and get all sub options in console", () => {

    test("TC01 - Hover mouse on Jobs & capture the list", async ({ page }) => {

        await page.goto("https://www.naukri.com/");

        await page.getByText("Jobs").first().hover();

        //all elements
        let allJobsOptions: string[] = await page.locator("div.nI-gNb-Jobs>ul>li>a").allInnerTexts();

        //Fetching & printing suboptions
        console.log("The options available under Jobs section are:- ");
        for (let jobOption of allJobsOptions) {
            console.log(jobOption);
        }
        await page.waitForTimeout(2000);
    })

    test("TC02 - Hover mouse on Companies & capture the list", async ({ page }) => {

        await page.goto("https://www.naukri.com/");

        await page.getByText("Companies").first().hover();

        //all elements
        let allCompaniesOptions: string[] = await page.locator("div.nI-gNb-Companies>ul>li>a").allInnerTexts();

        //Fetching & printing suboptions
        console.log("The options available under Companies section are:- ");
        for (let companiesOption of allCompaniesOptions) {
            console.log(companiesOption);
        }
        await page.waitForTimeout(2000);
    })

    test("TC03 - Hover mouse on Services & capture the list", async ({ page }) => {

        await page.goto("https://www.naukri.com/");

        await page.getByText("Services").first().hover();

        //all elements
        let allServicesOptions: string[] = await page.locator("div.nI-gNb-Services>ul>li>a").allInnerTexts();

        //Fetching & printing suboptions
        console.log("The options available under Services section are:- ");
        for (let servicesOption of allServicesOptions) {
            console.log(servicesOption);
        }
        await page.waitForTimeout(2000);
    })
})