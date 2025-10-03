import Form from "./Form.js";
import Visit from "../cards/Visit.js";
import VisitCardiologist from "../cards/VisitCardiologist.js";
import VisitDentist from "../cards/VisitDentist.js";
import VisitTherapist from "../cards/VisitTherapist.js";

export default class VisitForm extends Form {
    constructor(api, modal) {
        super();
        this.api = api;
        this.modal = modal;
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
                <option value="therapist">Терапевт</option>
                <option value="dentist">Стоматолог</option>
                <option value="cardiologist">Кардіолог</option>
            </select>
            <label>Мета візиту:
                <input class="modal__field" type="text" name="purpose" required>
            </label>
            <label for="description">Короткий опис візиту:</label>
            <textarea id="description" class="modal__visit-desc" name="description"></textarea>
            <select class="modal__select modal__select--status" name="status" required>
                <option value="">Терміновість візиту:</option>
                <option value="high">Невідкладна</option>
                <option value="normal">Пріоритетна</option>
                <option value="low">Звичайна</option>
            </select>
            <label>Прізвище, імʼя, по-батькові: <input class="modal__field" type="text" name="fullname" required></label>
            <div class="doctor-extra"></div>
            <div class="modal__actions">
                <button type="submit" class="btn modal__create-btn btn--blue">Cтворити</button>
                <button class="btn modal__close-btn btn--red">Закрити</button>
            </div>
        `;
    }

    addDoctorHandler() {
        const doctorSelect = this.form.querySelector('[name="doctor"]');
        const extraBlock = this.form.querySelector('.doctor-extra');

        doctorSelect.addEventListener("change", () => {
            extraBlock.innerHTML = "";

            switch (doctorSelect.value) {
                case "therapist":
                    extraBlock.innerHTML = `<label>Вік: <input type="number" class="modal__field" name="age"></label>`;
                    break;
                case "dentist":
                    extraBlock.innerHTML = `<label>Дата останнього візиту: <input type="date" class="modal__field" name="lastVisit"></label>`;
                    break;
                case "cardiologist":
                    extraBlock.innerHTML = `
                        <label>Тиск: <input type="text" class="modal__field" name="pressure"></label>
                        <label>Індекс маси тіла: <input type="text" class="modal__field" name="bodyMassIndex"></label>
                        <label>Перенесені захворювання серцево-судинної системи: <input type="text" class="modal__field" name="heartDisease"></label>
                        <label>Вік: <input type="text" class="modal__field" name="age"></label>
                    `;
                    break;
                default:
                    break;
            }
        });
    }

    addCloseHandler() {
        const visitOff = this.form.querySelector('.modal__close-btn');
        visitOff.addEventListener('click', (e) => {
            e.preventDefault();
            if (this.modal) this.modal.close();
        });
    }

    async createCard(formData) {
        try {
            //! Відправляємо дані на сервер і отримуємо картку з id
            const createdCardData = await this.api.createCard(formData);

            //! Створюємо клас картки відповідно до лікаря
            let card;
            switch (createdCardData.doctor) {
                case "therapist":
                    card = new VisitTherapist(createdCardData, this.api);
                    break;
                case "dentist":
                    card = new VisitDentist(createdCardData, this.api);
                    break;
                case "cardiologist":
                    card = new VisitCardiologist(createdCardData, this.api);
                    break;
                default:
                    card = new Visit(createdCardData, this.api);
            }

            //! Рендеримо картку на екрані
            card.render();

            //! Закриваємо модалку
            if (this.modal) this.modal.close();
        } catch (err) {
            console.error("Помилка створення картки:", err);
            alert("Не вдалося створити картку. Спробуйте ще раз.");
        }
    }
}