export default class Form {
  constructor(id) {
    this.form = document.getElementById(id);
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
}
