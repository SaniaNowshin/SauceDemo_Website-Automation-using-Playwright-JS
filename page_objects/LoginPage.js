class LoginPage {
  constructor(page) {
    this.page = page;
    this.txtusername =page.getByRole('textbox', { name: 'Username' });
    this.txtpassword = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' }); 
  }

  async loginUser(username, password) {
    await this.txtusername.fill(username);
    await this.txtpassword.fill(password);  
    await this.loginButton.click();
  }
}
export default LoginPage;