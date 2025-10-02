export default class Form {
  constructor() {
    this.form = document.createElement("form");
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
      console.log(dataForm);

      callback(dataForm);
    });
  }

  getForm() {
    return this.form;
  }
}
