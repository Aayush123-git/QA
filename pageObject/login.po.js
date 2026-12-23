const { expect } = require("@playwright/test");

exports.LoginPage = class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = '#email';
        this.passwordInput = '//input[@placeholder="Password"]';
        this.loginButton = '//button[@id="submit"]';
        this.logOut = '//button[@id="logout"]';
        this.alertMessage = '//spam[@id="error]';
    }

    async login(username, password) {
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
        await this.page.locator(this.loginButton).click();
    }
    async verifyValidLogin() {
        await expect(this.page.locator(this.logOut)).toBeVisible();
    }

    async verifyInvalidLogin() {
        const InvalidLogin = await this.page.locator(this.alertMessage);
        await expect(InvalidLogin).toHaveText('Invalid username or password!');
    }
}