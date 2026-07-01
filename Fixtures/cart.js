const base = require('@playwright/test');
const { AddToCartPage } = require('../Page/addtocart');

exports.test = base.test.extend({
  addToCartPage: async ({ page }, use) => {
    const addToCartPage = new AddToCartPage(page);
    await use(addToCartPage);
  }
});

exports.expect = base.expect;