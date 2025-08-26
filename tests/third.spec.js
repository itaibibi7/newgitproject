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
await logs.logintoapp()
const home = new homepage (page)
await home.addcartbutoons[3].click()
await home.addcartbutoons[3].click()
await home.addcartbutoons[2].click()
await home.gotocart()
const cart1 = new cart(page)
await cart1.menubutton.click()
await cart1.logoutbutton.click()
}
)