import { test, expect } from "@playwright/test";
import jsonData from '../Utils/userData.json';
import LoginPage from "../page_objects/LoginPage.js";
import ProductsPage from "../page_objects/ProductsPage.js";
import ShoppingCartPage from "../page_objects/ShoppingCartPage.js";

test("User logs in, adds product to cart, verifies it in cart, and logs out", async ({ page }) => {
  // Navigate
  await page.goto("/");

  // Login
  const login = new LoginPage(page);
  await login.loginUser(jsonData.username, jsonData.password);
  await expect(page).toHaveURL(/inventory/);

  // Add product to cart
  const addProduct = new ProductsPage(page);
  await addProduct.addProductToCart();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Go to cart
  const cart = new ShoppingCartPage(page);
  await cart.gotoShoppingCart();

  // Verify product name in cart
  const productName = page.locator('[data-test="inventory-item-name"]');
  await expect(productName).toContainText("Sauce Labs Bike Light");

  // Logout
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();

  // Verify redirected back to login page
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  await expect(page).toHaveURL("/");
});
