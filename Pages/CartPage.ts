import { Locator, Page } from '@playwright/test';
import {cartpagelocators} from '../Locator/CartpageLocator';

export class CartPage
{
    constructor(public page: Page) 
    {
        
    }

    async clickoncontinueshopping()
    {
      await this.page.locator(cartpagelocators.continueshopping).click;
    }

    async getcartpagelements()
    {
        return{
      carttitle: this.page.locator(cartpagelocators.youcarticon),
      shoppingcart: this.page.locator(cartpagelocators.continueshopping),
      checkout: this.page.locator(cartpagelocators.checkoutbutton)

        }
    }

    async getcartproduct()
    {
        const allnames= await this.page.locator(cartpagelocators.productnames).allTextContents();
              const alldescription= await this.page.locator(cartpagelocators.productdescription).allTextContents();
              const allprice= await this.page.locator(cartpagelocators.productprice).allTextContents();
        
              const allproducts= allnames.map((_,i)=>
              ({
                   name : allnames[i].trim(),
                   description : alldescription[i].trim(),
                   price : allprice[i].trim()
              }))
        
                return allproducts;
    }


    async removeproduct()
    {
      await this.page.locator(cartpagelocators.removebutton).first().click();
    }
}