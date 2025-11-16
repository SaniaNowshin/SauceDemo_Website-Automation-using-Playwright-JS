class ShoppingCartPage{
  constructor(page) {
    this.page = page;
    this.shoppingCart=page.locator('a.shopping_cart_link');
  }

async gotoShoppingCart() {
    await this.shoppingCart.waitFor();
    await this.shoppingCart.click();
  }
}
export default ShoppingCartPage;