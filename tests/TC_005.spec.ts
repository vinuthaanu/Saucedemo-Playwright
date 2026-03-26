import {test, expect} from "@playwright/test";
import { BaseURL, USERNAME, PASSWORD } from '../Utils/envconfig';
import { LoginPage } from '../Pages/Loginpage';
import { Productspage } from '../Pages/ProductPage';
import { producttocart } from '../testdata/producttocart';
import{CartPage} from '../Pages/CartPage';



test.describe("Tc_005 -verify cart page details", ()=>
    {
      let loginpage : LoginPage
      let productspage : Productspage
      let cartpage : CartPage

 test.beforeEach(async ({ page })=>
{
  loginpage= new LoginPage(page);
  productspage = new Productspage(page);
  cartpage= new CartPage(page);

    await page.goto(BaseURL!);
    await loginpage.Login(USERNAME,PASSWORD);
    await expect(page.getByText('Swag Labs')).toBeVisible();
})

test("vaidate cart page url and elemnts", async({page})=>{

await productspage.addfirstproducttocart();
await productspage.clickcarticon();
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
const ui=cartpage.getcartpagelements();
expect((await ui).carttitle).toBeVisible();
expect((await ui).checkout).toBeVisible();
expect((await ui).shoppingcart).toBeVisible();

})

test("vaidate continue shopping functionality", async({page})=>{

  await productspage.addfirstproducttocart();
 await productspage.clickcarticon();
 await cartpage.clickoncontinueshopping();
 await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

})
test("vaidate all product added to the cart ", async({page})=>{

 const allproductdetails = await productspage.getallproductdetails();
 await productspage.addallproducttocart();
 await productspage.clickcarticon();
  const cartproducts= await  cartpage.getcartproduct();     
expect(allproductdetails).toEqual(cartproducts);

})

test("vaidate specific product in cart", async({page})=>{

  const getspecificproductdetails=await productspage.getspecificproductdetails(producttocart);
  await productspage.addspecificproduct(producttocart);
  await productspage.clickcarticon();
  const cartproducts= await  cartpage.getcartproduct();     
expect(getspecificproductdetails).toEqual(cartproducts);

})

test.only("vaidate remove product fundtionality", async({page})=>{

 await productspage.addallproducttocart();
 await productspage.clickcarticon();

const initialproducts= await cartpage.getcartproduct();
expect(initialproducts.length).toBeGreaterThan(0);
await cartpage.removeproduct();

const updatedproducts= await cartpage.getcartproduct();
expect(updatedproducts.length).toBeLessThan(initialproducts.length);
})



    })