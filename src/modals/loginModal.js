import Modal from "./Modal.js";

export class LoginModal extends Modal {
    constructor() {
        super("#login-modal-template");
    }

    open() {
        super.open();

        // Знаходимо форму
        const form = this.modalElement.querySelector("#login-form");

        // Відстежуємо submit
        form.addEventListener("submit", (e) => {
            e.preventDefault(); // не перезавантажуємо сторінку

            const email = form.querySelector("#login-email").value;
            const password = form.querySelector("#login-password").value;

            // Тут викликаємо логіку перевірки
            this.login(email, password);
        });
    }

    login(email, password) {
        // Приклад простої перевірки
        if (email === "admin@test.com" && password === "1234") {
            alert("Вхід успішний!"); // або робимо дії на сайті
            this.close(); // закриваємо модалку
            // TODO: тут можна показати dashboard або приховати текст "Будь ласка, увійдіть"
        } else {
            alert("Невірний email або пароль");
        }
    }
}