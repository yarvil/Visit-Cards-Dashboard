"use strict";

import Api, { API_URL } from "../src/constants/api.js";
import Modal from "../src/components/modals/Modal.js";
import DragAndDrop from "../src/helpers/DragAndDrop.js";
import Requests from "../src/helpers/Requests.js";
import Form from "../src/components/forms/Form.js";
import LoginForm from "../src/components/forms/LoginForm.js";
import Auth from "../src/helpers/Auth.js";
import FilterForm from "../src/components/forms/FilterForm.js";
import Filter from "../src/components/filters/Filter.js";
import VisitForm from "../src/components/forms/VisitForm.js";

const dnd = new DragAndDrop(".visit-cards", ".card").init(); //DragAndDrop ініціалізація

//? Ініціалізація модальних вікон
//? Login Modal:

//? Знаходимо наші кнопки
const logoutBtn = document.querySelector("#btn-logout");
const loginBtn = document.querySelector("#btn-login");

//? Создаємо екземпляри класів
const api = new Api();
const loginModal = new Modal(); //? Модальне вікно
const auth = new Auth(loginModal, api); //? Аутентифікація, перевірка чи користувач залогінен чи ні (пошук ТОКЕНА в localStorage), видаляє токен при логауті

//? Обробник подій вішаємо на кнопку логіна.

loginBtn.addEventListener("click", () => {
  const loginForm = new LoginForm(); //? Далі по кліку на кнопку створюється екземпляр LoginForm (відповідає за форму логіна, більше нічого).
  loginModal.setContent(loginForm.getForm()); //? Викликаємо метод у екземпляра loginModal на додавання контенту в модалці. Методу ми передаємо в якості аргумента виклик метода у loginForm, який нам повертає новостворену форму логіна (імейл та пароль)
  loginModal.open(); //? Показуємо нашу модалку на екрані

  //? Викликаємо метод handleSubmit нашої форми, яка збирає дані з форми та передає до екземпляру requests, який в свою чергу передає дані на сервер, після чого отримує відповідь. Якщо відповідь позитивна (ми отримали ТОКЕН), він зберігає ТОКЕН в localStorage та передає ТОКЕН до екземпляру auth.check() який сховає кнопку "Увійти", та покаже кнопки "Створити візит" та "Вийти".
  loginForm.handleSubmit((formData) => {
    api
      .login(formData)
      .then((token) => {
        if (token) {
          auth.check();

          api.getCards()
          .then(cards => cards.forEach(card => auth.renderCard(card)))
          .catch(err => console.error(err));
        }
      })
      .catch((err) => {
        alert(err.message);
      });
  });
});

//? Кнопка логаута, по кліку викликаємо метод auth.logout(), який видаляє токен з localStorage, та ховає кнопки "Вийти", "Створити візит", та показує кнопку "Увійти". В майбутньому тут потрібно ховати то показувати елементи, які залежать від логіну на сайті (як приклад це кнопки).
logoutBtn.addEventListener("click", () => {
  auth.logout();
});

//? Filter

const filterCards = new Filter(".cards");
console.log(filterCards);



const visitOn = document.querySelector('#btn-new-visit');

const visitModal = new Modal();

visitOn.addEventListener('click', () => {
  const visitForm = new VisitForm();

  visitModal.setContent(visitForm.getForm());
  visitModal.open();

  visitForm.setSubmitCallback((cardData) => {
    api.createCard(cardData)
      .then((data) => {
        if (data) {
          auth.renderCard(data);
        }
      })
      .catch((err) => alert(err.message));

    visitModal.close();
  });

  async function loadCards() {
  try {
    const cards = await api.getCards();
    cards.forEach((card) => auth.renderCard(card));
  } catch (err) {
    console.error("Помилка при завантаженні карток:", err);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("token")) {
    loadCards();
  }
});
});