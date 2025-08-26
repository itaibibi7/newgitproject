import { test, expect } from '@playwright/test';
import loginpage from '../pages/loginpage.js'
import homepage from '../pages/homepage.js';
import cart from '../pages/cartpage.js';
import checkoutpage from '../pages/checkoutpage.js';
import General from '../pages/general.js';
import FinishPage from '../pages/FinishPage.js';
test('test', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/v1/')
  const logs= new loginpage(page)
  await logs.logintoapp()
  const home  = new homepage(page)
  await home.addcartbutoons[4].click()
  await home.gotocart()
  const carts = new cart(page)
  await carts.checkout()
  const out = new checkoutpage(page)
  await out.menubutton.click()
  await out.logoutbutton.click()
  const logs1= new loginpage(page)
  await logs1.logintoapp()
  
}
  )