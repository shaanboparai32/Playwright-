class LoginPage {

    constructor(page) {

        this.page = page;

        this.username = page.locator("#user-name");
        this.password = page.locator("#password");
        this.loginBtn = page.locator("#login-button");

    }

    async openWebsite() {
        await this.page.goto("/");
    }

    async login() {
        await this.username.fill("standard_user");
        await this.password.fill("secret_sauce");
        await this.loginBtn.click();
    }

}

module.exports = { LoginPage };