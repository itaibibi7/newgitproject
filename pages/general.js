export default class General{
constructor(page){
  this.page = page
    this.menubutton = page.locator('.bm-burger-button');
    this.logoutbutton = page.locator('#logout_sidebar_link');
    this.allitemsbutton = page.locator('#inventory_sidebar_link');
    this.aboutbutton = page.locator('#about_sidebar_link');
    this.resstapp = page.locator('#reset_sidebar_link');
    this.cartbottun = page.locator('#shopping_cart_container');
}
}