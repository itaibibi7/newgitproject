import General from "./general";



export default class cart extends General{
  constructor(page){
    super(page) 
    this.shopbutton = page.locator('.btn_secondary')
    this.checkoutbutton = page.locator('.checkout_button')
  }

  async checkout(){
    await this.checkoutbutton.click();
  }
  async backtoshop(){
    await this.shopbutton.click();
  }
}