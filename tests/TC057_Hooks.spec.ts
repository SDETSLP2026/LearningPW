import { test, expect } from "@playwright/test";

test.beforeEach(() => {

    console.log("BeforeEach hook executes before every test case");

})

test.afterEach(() => {

    console.log("AfterEach hook executes after every test case");

})

test.beforeAll(() => {

    console.log("BeforeAll executes one time before all test cases");
    //sert setup: start/database server

})

test.afterAll(() => {

    console.log("AfterAll executes one time after all test cases");

})


test("Test for open aplication", () => {

    console.log("Application Open!");

})

test("Test for register process in aplication", () => {

    console.log("User register!");

})

test("Test for login in  aplication", () => {

    console.log("use logged in...!");

})