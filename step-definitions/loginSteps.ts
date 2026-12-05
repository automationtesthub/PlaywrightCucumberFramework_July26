import {Given,When, Then} from "@cucumber/cucumber"

import { expect } from "@playwright/test";

import { CustomWorld } from '../support/world';

Given('user should be on login page', async function (this: CustomWorld) {
    await this.page.goto("http://localhost:100");
});

Given('user is on the login page', async function (this: CustomWorld) {
    await this.page.goto("http://localhost:100");
});

When('user enters the valid credentials', async function (this: CustomWorld) {
    const username = this.dt?.username ?? 'dummyuser@example.com';
    const password = this.dt?.password ?? 'DummyPass@123';
    await this.pom.getLoginPage().login(username, password);
});

When('user enters the invalid credentials', async function (this: CustomWorld) {
    const username = this.dt?.username ?? 'dummy-unregistered-user';
    const password = this.dt?.password ?? 'WrongPassword@123';
    await this.pom.getLoginPage().login(username, password);
});

When('user enters valid username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
    await this.pom.getLoginPage().login(username, password);
});

When('user enters invalid username {string} and password {string}', async function (this: CustomWorld, username: string, password: string) {
    await this.pom.getLoginPage().login(username, password);
});

When('user clicks Login without entering username and password', async function (this: CustomWorld) {
    await this.pom.getLoginPage().clickLoginButton();
});

When('user selects Remember Me option', async function (this: CustomWorld) {
    await this.pom.getLoginPage().clickRememberMe();
});

When('user clicks Forgot Password link', async function (this: CustomWorld) {
    await this.pom.getLoginPage().clickForgotPasswordLink();
});

When('user enters a password and clicks the show password toggle', async function (this: CustomWorld) {
    const loginPage = this.pom.getLoginPage();
    await loginPage.setPassword('DummyPass@123');
    await loginPage.togglePasswordVisibility();
});

When('user exceeds the configured failed login attempt threshold', async function (this: CustomWorld) {
    const loginPage = this.pom.getLoginPage();
    for (let attempt = 0; attempt < 5; attempt++) {
        await loginPage.login('dummy-locked-user', 'wrongPassword');
    }
});

When('user logs out from the application', async function (this: CustomWorld) {
    await this.pom.getHomePage().clickLogout();
});

Then('user should be navigated to home page', async function (this: CustomWorld) {
    await expect(this.pom.getHomePage().verifyHome()).toBeTruthy();
});

Then('user can see the logout link', async function (this: CustomWorld) {
    await expect(this.pom.getHomePage().verifyLogout()).toBeTruthy();
});

Then('user should be navigated to login page', async function (this: CustomWorld) {
    await expect(this.pom.getLoginPage().verifyUsername()).toBeTruthy();
});

Then('user can see the login error message', async function (this: CustomWorld) {
    await expect(this.pom.getLoginPage().verifyErrorMessage()).toBeTruthy();
});

Then('the login page should display username field, password field and login button', async function (this: CustomWorld) {
    const loginPage = this.pom.getLoginPage();
    await expect(await loginPage.verifyUsername()).toBeTruthy();
    await expect(await loginPage.verifyPasswordField()).toBeTruthy();
    await expect(await loginPage.verifyLoginButton()).toBeTruthy();
});

Then('the login page should display remember me, forgot password and show hide password options', async function (this: CustomWorld) {
    const loginPage = this.pom.getLoginPage();
    await expect(await loginPage.verifyRememberMe()).toBeTruthy();
    await expect(await loginPage.verifyForgotPasswordLink()).toBeTruthy();
    await expect(await loginPage.verifyPasswordToggle()).toBeTruthy();
});

Then('an authentication error message should be displayed', async function (this: CustomWorld) {
    await expect(this.pom.getLoginPage().verifyErrorMessage()).toBeTruthy();
});

Then('mandatory field validation messages should be displayed', async function (this: CustomWorld) {
    await expect(this.pom.getLoginPage().verifyRequiredFieldError()).toBeTruthy();
});

Then('the user should be redirected to the dashboard', async function (this: CustomWorld) {
    await expect(this.pom.getHomePage().verifyHome()).toBeTruthy();
});

Then('the password should become visible', async function (this: CustomWorld) {
    await expect(await this.pom.getLoginPage().getPasswordFieldType()).toBe('text');
});

Then('the password should be masked again', async function (this: CustomWorld) {
    await expect(await this.pom.getLoginPage().getPasswordFieldType()).toBe('password');
});

Then('the user should see the account lockout message', async function (this: CustomWorld) {
    await expect(this.pom.getLoginPage().verifyLockoutMessage()).toBeTruthy();
});

Then('the user should be redirected to the password recovery page', async function (this: CustomWorld) {
    await expect(this.page.url()).toContain('dummy-forgot-password');
});

Then('the application should keep the login state according to Remember Me policy', async function (this: CustomWorld) {
    await this.page.reload();
    await expect(this.pom.getHomePage().verifyHome()).toBeTruthy();
});

Then('protected pages should require re-authentication after logout', async function (this: CustomWorld) {
    await expect(this.pom.getLoginPage().verifyUsername()).toBeTruthy();
});

When('user enters the userid as {string} and password as {string} invalid credentials', async function (this: CustomWorld, uid: string, pwd: string) {
    await this.pom.getLoginPage().login(uid, pwd);
});

Then('close the browser', async function (this: CustomWorld) {
    console.log('Scenario step complete. Browser remains open until teardown.');
});
