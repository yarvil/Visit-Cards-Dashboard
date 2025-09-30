import Modal from "./Modal.js";

export class LoginModal extends Modal {
    constructor() {
        super("#login-modal-template");
    }

    open() {
        super.open();

        const form = this.modalElement.querySelector("#login-form");

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const email = form.querySelector("#login-email").value;
            const password = form.querySelector("#login-password").value;

            this.login(email, password);
        });
    }

    login(email, password) {
        if (email === "admin@test.com" && password === "1234") {
            alert("Вхід успішний!");
            this.close(); 
        } else {
            alert("Невірний email або пароль");
        }
    }
}