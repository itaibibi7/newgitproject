import { test, expect } from '@playwright/test';
import loginpage from '../pages/loginpage.js'
import homepage from '../pages/homepage.js';
import cart from '../pages/cartpage.js';
import checkoutpage from '../pages/checkoutpage.js';
import General from '../pages/general.js';
import FinishPage from '../pages/FinishPage.js';
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/v1/')
  const logs = new loginpage (page)
  await logs.username.fill('itai')
  await logs.password.fill('secret_sauce' )
  await logs.loginbutton.click()
  await expect(logs.errorbutton).toBeVisible()
}
)