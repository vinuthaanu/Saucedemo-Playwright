import { Locator, Page } from '@playwright/test';
import { productlocators} from '../Locator/ProductLocator';

export class Productspage {
    
   
    constructor(public page: Page) 
    {
        
    }
     
    async logout()
    {
       await this.page.click(productlocators.settingsicon);
       await this.page.click(productlocators.logoutbutton);
    }

    async about()
    {
      await this.page.click(productlocators.settingsicon);
      await this.page.click(productlocators.aboutbutton);
    }

    async validateallproductdisplayed()
    {
      const names= await this.page.locator(productlocators.productnames).allTextContents();
      console.log("product names"+names.length);
      const description= await this.page.locator(productlocators.productdescription).allTextContents();
      console.log("product description"+description.length);
      const price= await this.page.locator(productlocators.productprice).allTextContents();
      console.log("product price"+price.length);
      const addtocartcount= await this.page.locator(productlocators.addtocartbutton).count();
      console.log("add to cart button count"+addtocartcount);
    
    if(names.length===0)
      throw new Error("product names are not displayed");

    if(names.length!==description.length || names.length!==price.length || names.length!==addtocartcount)
      throw new Error("product details are not displayed properly");

    }

    async addfirstproducttocart()
    {
      await this.page.locator(productlocators.addtocartbutton).first().click();
    }

async filterByNameAtoZ()
    {
       console.log("locator value:", productlocators.filtericon)
      await this.page.selectOption(productlocators.filtericon, "az");
    }
    async filterByNameZtoA()
    {
      //await this.page.selectOption(productlocators.filtericon, "za");
      await this.page.locator(productlocators.filtericon).selectOption("za");
    }
    async filterByPriceLowtoHigh()
    {
      await this.page.selectOption(productlocators.filtericon, "lohi");
    }
    async filterByPriceHightoLow()
    {
      await this.page.selectOption(productlocators.filtericon, "hilo");
    }
    async getproductnames()
    {
       return   await this.page.locator(productlocators.productnames).allTextContents();
    }
    async getproductprice()
    {
       const prices=await this.page.locator(productlocators.productprice).allTextContents();
       return prices.map(price=> parseFloat(price.replace("$","")));
    }


    async addallproducttocart()
    {
      const addtocartbutton= await this.page.locator(productlocators.addtocartbutton);
      const count = await addtocartbutton.count();

      for(let i=0 ; i<count ; i++)
      {
        await addtocartbutton.nth(i).click();
    
      }
    }

    async addspecificproduct (productname : string [])
    {
       const allproducts= await this.page.locator(productlocators.productnames);
       const count = await allproducts.count();

       for(let i=0 ;i<count ; i++)
       {
        const name = await allproducts.nth(i).textContent();
        if(name && productname.includes(name.trim()))
        {
          await this.page.locator(productlocators.addtocartbutton).nth(i).click();
        }
      
      }
    }

    async clickcarticon()
    {
      await this.page.locator(productlocators.carticon).click();
    }

    async firstproductdetails()
    {
      const names= await this.page.locator(productlocators.productnames).first().textContent();
      const description= await this.page.locator(productlocators.productdescription).first().textContent();
      const price= await this.page.locator(productlocators.productprice).first().textContent();
     
      return{
        name: names?.trim(),
        description: description?.trim(),
        price: price?.trim()
      }
    }
   
    async getallproductdetails()
    {
     const allnames= await this.page.locator(productlocators.productnames).allTextContents();
      const alldescription= await this.page.locator(productlocators.productdescription).allTextContents();
      const allprice= await this.page.locator(productlocators.productprice).allTextContents();

      const allproducts= allnames.map((_,i)=>
      ({
           name : allnames[i].trim(),
           description : alldescription[i].trim(),
           price : allprice[i].trim()
      }))

        return allproducts;
    } 
    async getspecificproductdetails(productname : string [])
    {
      const allnames= await this.page.locator(productlocators.productnames).allTextContents();
      const alldescription= await this.page.locator(productlocators.productdescription).allTextContents();
      const allprice= await this.page.locator(productlocators.productprice).allTextContents();

      const allproducts= allnames.map((_,i)=>
      ({
           name : allnames[i].trim(),
           description : alldescription[i].trim(),
           price : allprice[i].trim()
      }))

        return allproducts.filter(p=> productname.includes(p.name));
    }
}
