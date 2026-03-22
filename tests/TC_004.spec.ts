import {test, expect} from "@playwright/test";
import { BaseURL, USERNAME, PASSWORD } from '../Utils/envconfig';
import { LoginPage } from '../Pages/Loginpage';
import { Productspage } from '../Pages/ProductPage';

test.describe("Tc_004 -verify sorting of products", ()=>{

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

test("filter by name AtoZ", async ({page})=>
{
 await productspage.filterByNameAtoZ();
 const names=await productspage.getproductnames();
 const sorted=[...names].sort();
 expect(names).toEqual(sorted);

})
test("filter by name ZtoA", async ({page})=>
{
 await productspage.filterByNameZtoA();
 const names=await productspage.getproductnames();
 const sorted=[...names].sort().reverse();
 expect(names).toEqual(sorted);
})
test("filter by price LowtoHigh AtoZ", async ({page})=>
{
 await productspage.filterByPriceLowtoHigh();
 const prices= await productspage.getproductprice();
  const sortedprice= [...prices].sort((a,b)=> a-b);
  expect(prices).toEqual(sortedprice);
})
test("filter by price HightoLow", async ({page})=>
{
    await productspage.filterByPriceHightoLow();
 const prices= await productspage.getproductprice();
  const sortedprice= [...prices].sort((a,b)=> b-a);
  expect(prices).toEqual(sortedprice);

})

})
