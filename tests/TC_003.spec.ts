import {test, expect} from "@playwright/test";
import { BaseURL, USERNAME, PASSWORD } from '../Utils/envconfig';
import { LoginPage } from '../Pages/Loginpage';
import { Productspage } from '../Pages/ProductPage';
import { producttocart } from '../testdata/producttocart';


test.describe("Tc_003 -verify product page details", ()=>
    {
let loginpage : LoginPage
    let productspage : Productspage

 test.beforeEach(async ({ page })=>
{
  loginpage= new LoginPage(page);
  productspage = new Productspage(page);

    await page.goto(BaseURL!);
    await loginpage.Login(USERNAME,PASSWORD);
    await expect(page.getByText('Swag Labs')).toBeVisible();
})
 test ("validate all product details are displayed", async ({page})=>
 {
   await productspage.validateallproductdisplayed();
   await productspage.addfirstproducttocart();
    await productspage.addallproducttocart();
 })
 
 test.only ("validate specific product added to cart", async ({page})=>
 {
    console.log(productspage.constructor.toString());
    await productspage.addspecificproduct(producttocart);

   
 })


    })