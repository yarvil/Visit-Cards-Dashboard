import Form from "./Form.js";
import Visit from "../cards/Visit.js";
import VisitCardiologist from "../cards/VisitCardiologist.js";
import VisitDentist from "../cards/VisitDentist.js";
import VisitTherapist from "../cards/VisitTherapist.js";
import Validator from "../../helpers/Validator.js";

export default class VisitForm extends Form {
  constructor(api, modal, allCards, filter, filterForm) {
    super();
    this.api = api;
    this.modal = modal;
    this.allCards = allCards;
    this.filter = filter;
    this.filterForm = filterForm;
    this.form.classList.add("visit-form");

    this.render();
    this.addDoctorHandler();
    this.addCloseHandler();
    this.addValidationHandlers();

    this.handleSubmit(async (formData) => {
      await this.createCard(formData);
    });
  }

  render() {
    this.form.innerHTML = `
      <div class="form-field">
        <select class="modal__select" name="doctor" required>
          <option value="">Оберіть лікаря:</option>
          <hr/>
          <option value="therapist">Терапевт</option>
          <option value="dentist">Стоматолог</option>
          <option value="cardiologist">Кардіолог</option>
        </select>
        <span class="error-message" data-field="doctor"></span>
      </div>
      <div class="form-field">
        <label>Мета візиту:
          <input class="modal__field field" type="text" name="purpose" required>
        </label>
        <span class="error-message" data-field="purpose"></span>
      </div>
      <div class="form-field">
        <label for="description">Короткий опис візиту:</label>
        <textarea id="description" class="modal__visit-desc field-area" name="description"></textarea>
        <span class="error-message" data-field="description"></span>
      </div>
      <div class="form-field">
        <select class="modal__select modal__select--status" name="status" required>
          <option value="">Терміновість візиту:</option>
          <hr/>
          <option value="high">Невідкладна</option>
          <option value="normal">Пріоритетна</option>
          <option value="low">Звичайна</option>
        </select>
        <span class="error-message" data-field="status"></span>
      </div>
      <div class="form-field">
        <label>Прізвище, імʼя, по-батькові:
          <input class="modal__field field" type="text" name="fullname" required>
        </label>
        <span class="error-message" data-field="fullname"></span>
      </div>
      <div class="form-field">
        <label>Статус візиту:
          <input type="checkbox" name="isDone"> Завершено
        </label>
        <span class="error-message" data-field="isDone"></span>
      </div>
      <div class="doctor-extra modal__extra"></div>
      <div class="modal__actions">
        <button type="submit" class="btn modal__create-btn btn--blue">Cтворити</button>
        <button class="btn modal__close-btn btn--red">Закрити</button>
      </div>
    `;
  }

  addDoctorHandler() {
    const doctorSelect = this.form.querySelector('[name="doctor"]');
    const extraBlock = this.form.querySelector(".doctor-extra");

    doctorSelect.addEventListener("change", () => {
      extraBlock.innerHTML = "";
      this.clearErrors();

      switch (doctorSelect.value) {
        case "therapist":
          extraBlock.innerHTML = `
            <div class="form-field">
              <label>Вік: <input type="number" class="modal__field field" name="age" required></label>
              <span class="error-message" data-field="age"></span>
            </div>
          `;
          break;
        case "dentist":
          extraBlock.innerHTML = `
            <div class="form-field">
              <label>Дата останнього візиту: <input type="date" class="modal__field field" name="lastVisit" required></label>
              <span class="error-message" data-field="lastVisit"></span>
            </div>
          `;
          break;
        case "cardiologist":
          extraBlock.innerHTML = `
            <div class="form-field">
              <label>Тиск: <input type="text" class="modal__field field" name="pressure" required></label>
              <span class="error-message" data-field="pressure"></span>
            </div>
            <div class="form-field">
              <label>Індекс маси тіла: <input type="text" class="modal__field field" name="bodyMassIndex" required></label>
              <span class="error-message" data-field="bodyMassIndex"></span>
            </div>
            <div class="form-field">
              <label>Перенесені захворювання серцево-судинної системи: <input type="text" class="modal__field field" name="heartDisease" required></label>
              <span class="error-message" data-field="heartDisease"></span>
            </div>
            <div class="form-field">
              <label>Вік: <input type="text" class="modal__field field" name="age" required></label>
              <span class="error-message" data-field="age"></span>
            </div>
          `;
          break;
        default:
          break;
      }
      this.addValidationHandlers();
    });
  }

  addCloseHandler() {
    const visitOff = this.form.querySelector(".modal__close-btn");
    visitOff.addEventListener("click", (e) => {
      e.preventDefault();
      if (this.modal) this.modal.close();
    });
  }

  addValidationHandlers() {
    const inputs = this.form.querySelectorAll("input, select, textarea");
    inputs.forEach((input) => {
      input.addEventListener("input", () => this.validateField(input));
      input.addEventListener("change", () => this.validateField(input));
    });
  }

  validateField(input) {
    const formData = Object.fromEntries(new FormData(this.form).entries());
    const fieldName = input.name;
    const errors = Validator.validateFormData(formData);
    const errorElement = this.form.querySelector(
      `.error-message[data-field="${fieldName}"]`
    );

    if (errorElement) {
      const fieldError = errors[fieldName] || "";
      errorElement.textContent = fieldError;
      errorElement.style.color = fieldError ? "red" : "transparent";
    }
  }

  clearErrors() {
    const errorElements = this.form.querySelectorAll(".error-message");
    errorElements.forEach((el) => {
      el.textContent = "";
      el.style.color = "transparent";
    });
  }

  async createCard(formData) {
    try {
      formData.isDone = formData.isDone === "on" ? true : false;

      const errors = Validator.validateFormData(formData);
      this.clearErrors();
      if (Object.keys(errors).length > 0) {
        Object.entries(errors).forEach(([field, message]) => {
          const errorElement = this.form.querySelector(
            `.error-message[data-field="${field}"]`
          );
          if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.color = "red";
          }
        });
        return;
      }
      //! Відправляємо дані на сервер і отримуємо картку з id
      const createdCardData = await this.api.createCard(formData);

      //! Створюємо клас картки відповідно до лікаря
      let card;
      switch (createdCardData.doctor) {
        case "therapist":
          card = new VisitTherapist(
            createdCardData,
            this.api,
            this.allCards,
            this.filter,
            this.filterForm
          );
          break;
        case "dentist":
          card = new VisitDentist(
            createdCardData,
            this.api,
            this.allCards,
            this.filter,
            this.filterForm
          );
          break;
        case "cardiologist":
          card = new VisitCardiologist(
            createdCardData,
            this.api,
            this.allCards,
            this.filter,
            this.filterForm
          );
          break;
        default:
          card = new Visit(
            createdCardData,
            this.api,
            this.allCards,
            this.filter,
            this.filterForm
          );
      }

      //! Рендеримо картку на екрані
      const element = card.render();
      const currentFilterData = this.filterForm
        ? this.filterForm.getCurrentFilterData()
        : this.filter.currentFilter;
      console.log("Creating card, applying filter:", currentFilterData);
      element.style.display =
        this.filter &&
        this.filter.isCardVisible &&
        this.filter.isCardVisible(createdCardData)
          ? ""
          : "none";
      this.allCards.push({ element, data: createdCardData });

      if (this.modal) this.modal.close();
      if (this.filter && this.filter.applyFilter && currentFilterData) {
        this.filter.applyFilter(currentFilterData);
      }
    } catch (err) {
      console.error("Помилка створення картки:", err);
      const generalError = this.form.querySelector(".modal__actions");
      const errorElement = document.createElement("span");
      errorElement.classList.add("error-message");
      errorElement.textContent = "Не вдалося створити картку: " + err.message;
      errorElement.style.color = "red";
      generalError.appendChild(errorElement);
    }
  }
}
