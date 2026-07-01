const { test, expect } = require('../Fixtures/fixture');

test('Add product to cart', async ({ loginPage, addToCartPage, page }) => {

    await loginPage.openWebsite();
    await loginPage.login();

    await addToCartPage.addToCart();
    await addToCartPage.openCart();

    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
});