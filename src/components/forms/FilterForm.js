import Form from "./Form.js";

export default class FilterForm extends Form {
  constructor(onFilter) {
    super();
    this.onFilter = onFilter;
    this.currentFilterData = {};
    this.form = document.querySelector(".filter__form");
    if (!this.form) {
      console.error("Filter form not found in DOM");
      return;
    }
    this.addEventHandlers();
  }

  addEventHandlers() {
    let timeout;
    const updateFilter = () => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        const formData = Object.fromEntries(new FormData(this.form).entries());
        for (let key in formData) {
          if (!formData[key]) delete formData[key];
        }
        this.currentFilterData = formData;
        this.onFilter(this.currentFilterData);
      }, 300);
    };

    this.form.addEventListener("input", updateFilter);
    this.form.addEventListener("change", updateFilter);
  }

  getCurrentFilterData() {
    return this.currentFilterData;
  }
}
