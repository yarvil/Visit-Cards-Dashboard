export default class Form {
  constructor(selector) {
    this.form = selector
      ? document.querySelector(selector)
      : document.createElement("form");
  }
  serialize() {
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData);

    return data;
  }
  handleSubmit(callback) {
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const dataForm = this.serialize();
      callback(dataForm);
    });
  }

  getForm() {
    return this.form;
  }
}
