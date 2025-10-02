import Form from "./Form.js";
import VisitCardiologist from "../cards/VisitCardiologist.js";
import VisitDentist from "../cards/VisitDentist.js";
import VisitTherapist from "../cards/VisitTherapist.js";

export default class VisitForm extends Form {
    constructor(api) {
        super();
        this.api = api;
        this.form.classList.add("visit-form");
        this.render();
        this.addDoctorHandler();
        this.addCloseHandler();
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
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

            let doctorFields;

            switch (doctorSelect.value) {
                case "therapist":
                    doctorFields = new VisitTherapist();
                    break;
                case "dentist":
                    doctorFields = new VisitDentist();
                    break;
                case "cardiologist":
                    doctorFields = new VisitCardiologist();
                    break;
                default:
                    doctorFields = null;
                    break;
            }
            if (doctorFields) {
                extraBlock.appendChild(doctorFields.render());
            }
        })
    }

    addCloseHandler() {
        const visitOff = this.form.querySelector('.modal__close-btn');
        visitOff.addEventListener('click', (e) => {
            e.preventDefault();
            this.form.remove();
        })
    }

    getDoctorFieldsData() {
        const extraFields = {};
        const doctorExtra = this.form.querySelector('.doctor-extra');
        if (!doctorExtra) return extraFields;

        doctorExtra.querySelectorAll('input').forEach(input => {
            extraFields[input.name] = input.value;
        });

        return extraFields;
    }

    handleSubmit(event) {
        event.preventDefault();
        const formData = Object.fromEntries(new FormData(this.form));
        const doctorExtraData = this.getDoctorFieldsData();
        const cardData = { ...formData, ...doctorExtraData };
        if (this.submitCallback) this.submitCallback(cardData);
    }
    setSubmitCallback(callback) {
        this.submitCallback = callback;
    }
}