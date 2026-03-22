import { test, expect } from '@playwright/test';
import { BaseURL, USERNAME, PASSWORD } from '../Utils/envconfig';
import { LoginPage } from '../Pages/Loginpage';
import { Productspage } from '../Pages/ProductPage';
import { productlocators} from '../Locator/ProductLocator';
import { loginpagelocators } from '../Locator/loginLocator';
  
test.describe("TC_002 - verify product page", ()=>{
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
 
test("validate logout functionality", async ({ page })=>
    {
    await productspage.logout();



    await expect(page.locator(loginpagelocators.loginbutton)).toBeVisible();

 })
 test ("validation about functionality", async ({page})=>
{
    
    await productspage.about();
  await expect(page.locator(productlocators.requestdemobutton)).toBeVisible();
  await expect(page.locator(productlocators.tryiffreebutton)).toBeVisible();
    await page.goBack();
    await expect(page.getByText('Swag Labs')).toBeVisible();
})
})
