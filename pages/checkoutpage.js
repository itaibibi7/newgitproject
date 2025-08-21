import General from "./general";


export default class checkoutpage extends General {
  constructor(page){
    super (page)
    this.firstnamebutton = page.locator ('[data-test="firstName"]');
    this.lastnamebutton = page.locator ('[data-test="lastName"]');
    this.postcodebutton = page.locator('[data-test="postalCode"]');
    this.nextbutton = page.locator('.cart_button')
    this.cancelbutton = page.locator('.cart_cancel_link btn_secondary')
    this.errorbutton = page.locator('[data-test="error"]')
  }
  async enterFirstName(firstname){
    await this.firstnamebutton.click();
    await this.firstnamebutton.fill(firstname);
  }
  async enterLastName(lastName){
    await this.lastnamebutton.click();
    await this.lastnamebutton.fill(lastName);
  }
  async enterPostcode(postalCode){
    await this.postcodebutton.click();
    await this.postcodebutton.fill(postalCode);
  }
  async placeorder(){
    await this.enterFirstName('itai');
    await this.enterLastName('bibi');
    await this.enterPostcode('12345');
    await this.nextbutton.click();
  }
}