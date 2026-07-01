const base = require('@playwright/test');
const { LoginPage } = require('../Page/Login');
const { AddToCartPage } = require('../Page/addtocart');

exports.test = base.test.extend({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await use(loginPage);
    },

    addToCartPage: async ({ page }, use) => {

        const addToCartPage = new AddToCartPage(page);

        await use(addToCartPage);
    }

});

exports.expect = base.expect;