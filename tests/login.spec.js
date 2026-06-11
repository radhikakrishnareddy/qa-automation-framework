const { test, expect } = require('@playwright/test');

test('valid login should go to products page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');    
});

test('invalid login should show error message', async ({ page }) => {
    
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('invalid_password');
    await page.click('#login-button');
    
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service'); 
});

test('empty username and password should show error', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
   // Click login without filling anything
    await page.locator('[data-test="login-button"]').click();
    
    // Check error is visible
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    
    // Check exact error message
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username is required');
});

test('missing password should show error', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Fill username but leave password empty
    await page.locator('[data-test="username"]').fill('standard_user');
    
    // Click login
    await page.locator('[data-test="login-button"]').click();
    
    // Check error message
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Password is required');
});

test('successful login should show products page with title', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    
    // Fill login form using data-test selectors
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    
    // Verify URL changed
    await expect(page).toHaveURL(/inventory/);
    
    // Verify page title is visible
    await expect(page.locator('.title')).toHaveText('Products');
    
    // Verify at least one product is visible
    await expect(page.locator('.inventory_item').first()).toBeVisible();
});
