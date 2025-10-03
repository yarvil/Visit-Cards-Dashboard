export default class Visit {
    constructor(data, api) {
        this.data = data;
        this.api = api;
    }

    render() {
        const container = document.querySelector(".visit-cards");
        const card = document.createElement("div");
        card.classList.add("card");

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
                <span class="card__value">${this.data.fullname}</span>
                <span class="card__label">Лікар:</span>
                <span class="card__value">${doctorMap[this.data.doctor]}</span>
                <span class="card__label">Мета візиту:</span>
                <span class="card__value">${this.data.purpose}</span>
                <span class="card__label">Опис візиту:</span>
                <span class="card__value">${this.data.description}</span>
                <span class="card__label">Терміновість:</span>
                <span class="card__value">${statusMap[this.data.status]}</span>
            </div>
            <hr/>
                <div class="card__extra card__grid" hidden></div>
            <div class="card__divider"></div>
            <div class="card__actions">
                <button class="btn card__btn--toggle btn--blue">Показати більше</button>
                <button class="btn card__btn--edit btn--yellow">Редагувати</button>
            </div>
        `;

        container.appendChild(card);

        this.addToggleHandler(card);
        this.addEditHandler(card);
        this.addDeleteHandler(card);

        return card;
    }

    addToggleHandler(card) {
        const toggleBtn = card.querySelector(".card__btn--toggle");
        const extraBlock = card.querySelector(".card__extra");

        toggleBtn.addEventListener("click", () => {
            const isHidden = extraBlock.hasAttribute("hidden");
            if (isHidden) {
                extraBlock.removeAttribute("hidden");
                toggleBtn.textContent = "Сховати";
            } else {
                extraBlock.setAttribute("hidden", true);
                toggleBtn.textContent = "Показати більше";
            }
        });
    }

    addEditHandler(card) {
        const editBtn = card.querySelector(".card__btn--edit");
        editBtn.addEventListener("click", () => {
            alert(`Редагуємо картку пацієнта: ${this.data.fullname}`);
        });
    }

    addDeleteHandler(card) {
        const closeBtn = card.querySelector(".card__close-btn");
        closeBtn.addEventListener("click", async () => {
            if (!this.api) {
                card.remove();
                return;
            }
            try {
                await this.api.deleteCard(this.data.id);
                card.remove();
            } catch (err) {
                alert("Помилка видалення картки: " + err.message);
            }
        });
    }
}