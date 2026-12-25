class Login{

    constructor(page){

        this.uname = page.locator("input[placeholder='admin@example.com']")
        this.pass=page.locator("#pwField")
        this.loginclick =page.locator("button[type='submit']")

    }

    async setUname(name){
       await this.uname.fill(name)
    }

    async setPassword(password){
        await this.pass.fill(password)
    }

    async click(){
        this.loginclick.click()
    }
} module.exports={Login}