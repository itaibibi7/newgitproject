import { clear } from "console"

export default class loginpage{
  constructor(page){
    this.page = page
    this.username = page.locator('[data-test="username"]')
    this.password = page.locator('[data-test ="password"]')
    this.loginbutton = page.locator('#login-button')
    this.errorbutton = page.locator('[data-test="error"]')
    
  }
  
async logintoapp () {
  await this.username.fill('standard_user');
  await this.password.fill('secret_sauce' );
  await this.loginbutton.click();
}
}

