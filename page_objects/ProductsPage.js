class ProductsPage {
  constructor(page) {
    this.page = page;
    this.productName = page.locator('button[name="add-to-cart-sauce-labs-bike-light"]')
  }

  async addProductToCart() {
    await this.productName.click();
  }
}

export default ProductsPage;
