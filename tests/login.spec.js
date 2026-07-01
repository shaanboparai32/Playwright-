const { test, expect } = require('../Fixtures/fixture');

test("Login Test", async ({ loginPage, page }) => {

    await loginPage.openWebsite();

    await loginPage.login();

    await expect(page).toHaveURL(/inventory/);

});
