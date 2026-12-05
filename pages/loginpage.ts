
import {Locator} from "@playwright/test"

export class LoginPage
{
    page: any;
    constructor(page: any)
    {
       this.page = page;
    }

    loc_tb_userid:string = "//input[contains(@name,'dummyUsername') or contains(@placeholder,'dummy-username') or contains(@id,'dummyUsername')]";
    loc_tb_password:string = "//input[contains(@name,'dummyPassword') or contains(@placeholder,'dummy-password') or contains(@id,'dummyPassword')]";
    loc_btn_login:string = "//button[contains(@name,'dummyLogin') or contains(@id,'dummyLogin') or contains(text(),'dummyLogin') or contains(@class,'dummy-login-btn')]";
    loc_err_msg:string = "//*[contains(text(),'dummy-invalid-credentials') or contains(text(),'You must specify a valid username and password.') or contains(text(),'invalid username') or contains(text(),'invalid password')]";
    loc_err_required:string = "//*[contains(text(),'dummy-required') or contains(text(),'required') or contains(text(),'This field is required')]";
    loc_chk_remember_me:string = "//input[@type='checkbox' and (contains(@name,'dummyRememberMe') or contains(@id,'dummyRememberMe'))]";
    loc_link_forgot_password:string = "//a[contains(@href,'dummy-forgot-password') or contains(text(),'dummyForgotPassword') or contains(text(),'Forgot Password')]";
    loc_btn_show_hide_password:string = "//button[contains(@aria-label,'dummyShowPassword') or contains(@title,'dummyShowPassword') or contains(@id,'dummyShowHidePassword')]";
    loc_msg_lockout:string = "//*[contains(text(),'dummy-account-locked') or contains(text(),'locked') or contains(text(),'account lockout')]";
    loc_img_logo:string = "//img[contains(@src,'dummy-logo') or contains(@alt,'dummy-logo')]";

    async login(username: string, password: string)
    {
      await this.setUserName(username);
      await this.setPassword(password);
      await this.clickLoginButton();
      await this.page.waitForTimeout(2000);
    }

    async setUserName(username: string)
    {
       await this.page.locator(this.loc_tb_userid).fill(username);
    }

    async setPassword(password: string)
    {
       await this.page.locator(this.loc_tb_password).fill(password);
    }

    async clickLoginButton()
    {
       await this.page.locator(this.loc_btn_login).click();
    }

    async clickRememberMe()
    {
       await this.page.locator(this.loc_chk_remember_me).check();
    }

    async clickForgotPasswordLink()
    {
       await this.page.locator(this.loc_link_forgot_password).click();
    }

    async togglePasswordVisibility()
    {
       await this.page.locator(this.loc_btn_show_hide_password).click();
    }

    async verifyErrorMessage(): Promise<boolean>
    {
       return await this.page.locator(this.loc_err_msg).isVisible({ timeout: 10000 });
    }

    async verifyRequiredFieldError(): Promise<boolean>
    {
       return await this.page.locator(this.loc_err_required).isVisible({ timeout: 10000 });
    }

    async verifyLockoutMessage(): Promise<boolean>
    {
       return await this.page.locator(this.loc_msg_lockout).isVisible({ timeout: 10000 });
    }

    async verifyLogo(): Promise<boolean>
    {
       return await this.page.locator(this.loc_img_logo).isVisible({ timeout: 10000 });
    }

    async verifyUsername(): Promise<boolean>
    {
       return await this.page.locator(this.loc_tb_userid).isVisible({ timeout: 10000 });
    }

    async verifyPasswordField(): Promise<boolean>
    {
       return await this.page.locator(this.loc_tb_password).isVisible({ timeout: 10000 });
    }

    async verifyLoginButton(): Promise<boolean>
    {
       return await this.page.locator(this.loc_btn_login).isVisible({ timeout: 10000 });
    }

    async verifyRememberMe(): Promise<boolean>
    {
       return await this.page.locator(this.loc_chk_remember_me).isVisible({ timeout: 10000 });
    }

    async verifyForgotPasswordLink(): Promise<boolean>
    {
       return await this.page.locator(this.loc_link_forgot_password).isVisible({ timeout: 10000 });
    }

    async verifyPasswordToggle(): Promise<boolean>
    {
       return await this.page.locator(this.loc_btn_show_hide_password).isVisible({ timeout: 10000 });
    }

    async getPasswordFieldType(): Promise<string>
    {
       return await this.page.locator(this.loc_tb_password).getAttribute('type') ?? 'text';
    }
}