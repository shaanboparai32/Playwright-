class AddToCartPage {

    constructor(page) {
        this.page = page;

        this.addToCartBtn ='#add-to-cart-sauce-labs-backpack';
        this.cartIcon = '.shopping_cart_link';
        this.productName = '.inventory_item_name';
    }

    async addToCart() {
        await this.page.click(this.addToCartBtn);
    }

    async openCart() {
        await this.page.click(this.cartIcon);
    }

    async verifyProduct() {
        return await this.page.locator(this.productName).textContent();
    }

}

module.exports = { AddToCartPage };