export default class FinishPage{
  constructor(page){
    this.page = page
    this.finishbutton = page.locator('.cart_button')
    this.undobutton = page.locator('.cart_cancel_link ')
  }
  async finishbuy(){
    await this.finishbutton.click();
  }
  async returnshop(){
    await this.undobutton.click();
  }

}