"use strict";

export default class Auth {
  constructor(modal, api) {
    this.modal = modal;
    this.api = api;
    this.loginBtn = document.getElementById("btn-login");
    this.newVisitBtn = document.getElementById("btn-new-visit");
    this.logoutBtn = document.getElementById("btn-logout");

    document.addEventListener("DOMContentLoaded", () => this.check());
  }

  async check() {
    const token = localStorage.getItem("token");
    if (token) {
      this.showContent();
      if (this.modal) this.modal.close();

      try {
        const cards = await this.api.getCards();
        cards.forEach(card => this.renderCard(card));
      } catch (err) {
        console.error("Помилка при отриманні карток:", err);
      }
    } else {
      this.showLoginBtn();
    }
  }

  showContent() {
    this.loginBtn.hidden = true;
    this.newVisitBtn.hidden = false;
    this.logoutBtn.hidden = false;
  }

  showLoginBtn() {
    this.loginBtn.hidden = false;
    this.newVisitBtn.hidden = true;
    this.logoutBtn.hidden = true;
  }

  logout() {
    localStorage.removeItem("token");
    this.check();
  }

  renderCard(cardData) {
    const doctorMap = {
      therapist: "Терапевт",
      dentist: "Стоматолог",
      cardiologist: "Кардіолог"
    };

    const statusMap = {
      high: "Невідкладна",
      normal: "Пріоритетна",
      low: "Звичайна"
    };

    const fieldMap = { 
      pressure: "Тиск",
      heart: "Ритм серця",
      diseaseHeart: "Захворювання серця",
      toothache: "Біль у зубі",
      bleeding: "Кровоточивість ясен",
      lastVisit: "Дата останнього візиту",
      complaints: "Скарги пацієнта",
      temperature: "Температура"
    };

    const container = document.querySelector(".visit-cards");
    const card = document.createElement("div");
    card.classList.add("card");

    let extraFieldsHTML = "";
    for (const [key, value] of Object.entries(cardData)) {
      if (fieldMap[key] && value) {
        extraFieldsHTML += `
          <span class="card__label">${fieldMap[key]}:</span>
          <span class="card__value">${value}</span>
        `;
      }
    }

    card.innerHTML = `
        <button class="card__close-btn">
            <svg class="card__close-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor"
              class="bi bi-x-circle-fill" viewBox="0 0 16 16">
              <path
                d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293z" />
            </svg>
        </button>
        <div class="card__main card__grid">
          <span class="card__label">Пацієнт:</span>
          <span class="card__value card__value--patient">${cardData.fullname}</span>
          <span class="card__label">Лікар:</span>
          <span class="card__value card__value--doctor">${doctorMap[cardData.doctor]}</span>
        </div>
        <div hidden class="card__grid card__details">
          <span class="card__label">Мета візиту:</span>
          <span class="card__value card__value--purpose">${cardData.purpose}</span>
          <span class="card__label">Опис візиту:</span>
          <span class="card__value card__value--description">${cardData.description}</span>
          <span class="card__label">Терміновість:</span>
          <span class="card__value card__value--priority">${statusMap[cardData.status]}</span>
          ${extraFieldsHTML}
        </div>
        <div class="card__divider"></div>
        <div class="card__actions">
          <button class="btn card__btn--toggle btn--blue">Показати більше</button>
          <button class="btn card__btn--edit btn--yellow">Редагувати</button>
        </div>
    `;

    container.appendChild(card);

    // видалення картки "Хрестик"
    card.querySelector(".card__close-btn").addEventListener("click", async () => {
      try {
        await this.api.deleteCard(cardData.id); 
        card.remove(); 
      } catch (err) {
        alert("Помилка видалення картки: " + err.message);
      }
    });

    // кнопка показати більше/менше
    const toggleBtn = card.querySelector(".card__btn--toggle");
    const details = card.querySelector(".card__details");
    toggleBtn.addEventListener("click", () => {
      const isHidden = details.hasAttribute("hidden");
      if (isHidden) {
        details.removeAttribute("hidden");
        toggleBtn.textContent = "Приховати";
      } else {
        details.setAttribute("hidden", "");
        toggleBtn.textContent = "Показати більше";
      }
    });

    // кнопка редагування (поки просто алерт)
    const editBtn = card.querySelector(".card__btn--edit");
    editBtn.addEventListener("click", () => {
      alert(`Редагуємо картку пацієнта: ${cardData.fullname}`);
    });
  }
}