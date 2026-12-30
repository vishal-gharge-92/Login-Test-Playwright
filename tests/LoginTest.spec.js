
//const {test, expect} = require("@playwright/test");
import{test,expect} from"@playwright/test"
import { Login } from "./pom/pages/login";

test('login test', async ({page})=>
    {
        await page.goto    ("https://amolujagare.com/stockmaster/");


    const login= this.Login(page);

    
  
   await login.setUname('amolujagare@gmail.com');
   await login.setPassword("admin123");
   await login.click()

    
    //await expect(page.locator(".alert-error")).toHaveText("Invalid email or password. Please try again.");//msg check
    
    //await expect(page.locator(".alert-error")).toContainText("Invalid email or password. Please try again.");//msg check
    //await  expect(page.locator(".alert-error")).toBeVisible(); //is visible or not


     
 const title=  await page.title();
expect(title).toBe('Dashboard — StockMaster Pro');


    page.locator("a[href='customers.php']").click();
    

    page.locator(".btn-topbar.btn-add").click();
    

    page.locator("#f_name").fill("vikas patil");
     await page.pause()

    page.locator("#f_email").fill("vikas.tupe1@gmail.com");
     await page.pause()

    page.locator("#f_phone").fill("9873418206");
    await page.pause()
    page.locator("#f_company").fill("TCS");
    await  page.pause()

    page.locator("#f_credit").fill("1.20");
     await page.pause()

    page.locator("input[placeholder='Pune']").fill("Delhi");
    await page.pause()

    page.locator("input[placeholder='India']").fill("India");
   await page.pause()

    page.locator("select[name='status']").selectText("Active");
   await page.pause()

    page.locator("input[placeholder='Street address']").fill("Near pasport office,Thane");
    await page.pause()

    page.locator("textarea[placeholder='Optional internal notes…']").fill('ok');
    await page.pause()

    page.locator("button[type='submit']").click();
    await page.pause()

    // const pgt=await page.title();
    // await expect(pgt).toBe("Dashboard — StockMaster Pro");

  // await page.locator("tbody tr:nth-child(1) td:nth-child(8) a:nth-child(1)").click();
   //await page.pause()
   //await page.locator("select[name='status']").selectText("Inactive");
   //await page.pause()
   //await page.locator("button[type='submit']").click();


})
