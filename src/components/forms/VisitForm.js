import Form from "./Form.js";
import Visit from "../cards/Visit.js";
import VisitCardiologist from "../cards/VisitCardiologist.js";
import VisitDentist from "../cards/VisitDentist.js";
import VisitTherapist from "../cards/VisitTherapist.js";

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

    this.handleSubmit(async (formData) => {
      await this.createCard(formData);
    });
  }

  render() {
    this.form.innerHTML = `
            <select class="modal__select" name="doctor" required>
                <option value="">Оберіть лікаря:</option>
                <hr/>
                <option value="therapist">Терапевт</option>
                <option value="dentist">Стоматолог</option>
                <option value="cardiologist">Кардіолог</option>
            </select>
            <label>Мета візиту:
                <input class="modal__field field" type="text" name="purpose" required>
            </label>
            <label for="description">Короткий опис візиту:</label>
            <textarea id="description" class="modal__visit-desc field-area" name="description"></textarea>
            <select class="modal__select modal__select--status" name="status" required>
                <option value="">Терміновість візиту:</option>
                <hr/>
                <option value="high">Невідкладна</option>
                <option value="normal">Пріоритетна</option>
                <option value="low">Звичайна</option>
            </select>
            <label>Статус візиту: 
                <input type="checkbox" name="isDone"> 
            </label>
            <label>Прізвище, імʼя, по-батькові: <input class="modal__field field" type="text" name="fullname" required></label>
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

      switch (doctorSelect.value) {
        case "therapist":
          extraBlock.innerHTML = `<label>Вік: <input type="number" class="modal__field field" name="age" required></label>`;
          break;
        case "dentist":
          extraBlock.innerHTML = `<label>Дата останнього візиту: <input type="date" class="modal__field field" name="lastVisit" required></label>`;
          break;
        case "cardiologist":
          extraBlock.innerHTML = `
                        <label>Тиск: <input type="text" class="modal__field field" name="pressure" required></label>
                        <label>Індекс маси тіла: <input type="text" class="modal__field field" name="bodyMassIndex" required></label>
                        <label>Перенесені захворювання серцево-судинної системи: <input type="text" class="modal__field field" name="heartDisease" required></label>
                        <label>Вік: <input type="text" class="modal__field field" name="age" required></label>
                    `;
          break;
        default:
          break;
      }
    });
  }

  addCloseHandler() {
    const visitOff = this.form.querySelector(".modal__close-btn");
    visitOff.addEventListener("click", (e) => {
      e.preventDefault();
      if (this.modal) this.modal.close();
    });
  }

  async createCard(formData) {
    try {
      //! Відправляємо дані на сервер і отримуємо картку з id
      formData.isDone = formData.isDone === "on" ? true : false;
      const createdCardData = await this.api.createCard(formData);

      //! Створюємо клас картки відповідно до лікаря
      let card;
      switch (createdCardData.doctor) {
        case "therapist":
          card = new VisitTherapist(createdCardData, this.api, this.filter);
          break;
        case "dentist":
          card = new VisitDentist(createdCardData, this.api, this.filter);
          break;
        case "cardiologist":
          card = new VisitCardiologist(createdCardData, this.api, this.filter);
          break;
        default:
          card = new Visit(createdCardData, this.api, this.filter);
      }

      //! Рендеримо картку на екрані
      const element = card.render();
      const currentFilterData = this.filterForm
        ? this.filterForm.getCurrentFilterData()
        : this.filter.currentFilter;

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
      alert("Не вдалося створити картку. Спробуйте ще раз.");
    }
  }
}
