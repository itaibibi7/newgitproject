import General from '../pages/general.js';
export default class homepage extends General{
  constructor(page){
    super (page)
    this.addcartbottun1 = page.locator('#item_4_title_link').locator('..').locator('..').locator('button.btn_inventory');
    this.addcartbottun2 = page.locator('#item_0_title_link').locator('..').locator('..').locator('button.btn_inventory');
    this.addcartbottun3 = page.locator('#item_1_title_link').locator('..').locator('..').locator('button.btn_inventory');
    this.addcartbottun4 = page.locator('#item_5_title_link').locator('..').locator('..').locator('button.btn_inventory');
    this.addcartbottun5 = page.locator('#item_2_title_link').locator('..').locator('..').locator('button.btn_inventory');
    this.addcartbottun6 = page.locator('#item_3_title_link').locator('..').locator('..').locator('button.btn_inventory');
  }
async logout() {
await this.menubutton.click();
await this.logoutbutton.click(); 
}
async gotocart(){
  await this.cartbottun.click();
}

}