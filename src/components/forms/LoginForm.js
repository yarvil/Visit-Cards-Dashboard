import Form from "./Form.js";

export default class LoginForm extends Form {
  constructor() {
    super();
    this.form.classList.add("login-form");
    this.render();
  }

  render() {
    this.form.innerHTML = `
         <label>
            Email:
            <input name="email" class="modal__field login__field field" type="email" required />
          </label>
          <label>
            Пароль:
            <input name="password" class="modal__field login__field field" type="password" required />
          </label>
            <button type="submit" class="btn btn-login btn--green">Увійти</button>
    `;
  }
}
