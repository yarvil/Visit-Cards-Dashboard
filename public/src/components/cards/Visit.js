import Validator from "../../helpers/Validator.js";

export default class Visit {
  constructor(data, api, allCards, filter, filterForm) {
    this.data = data;
    this.api = api;
    this.allCards = allCards;
    this.filter = filter;
    this.filterForm = filterForm;
  }

  render() {
    const container = document.querySelector(".visit-cards");
    const card = document.createElement("div");
    card.classList.add("card");
    card.setAttribute("draggable", true);
    const dashBoardTitle = document.querySelector(".dashboard__title");
    dashBoardTitle.hidden = true;

    const doctorMap = {
      therapist: "Терапевт",
      dentist: "Стоматолог",
      cardiologist: "Кардіолог",
    };
    const statusMap = {
      high: "Невідкладна",
      normal: "Пріоритетна",
      low: "Звичайна",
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
        <span class="card__label">Статус:</span>
        <span class="card__value">${
          this.data.isDone ? "Завершено" : "Відкрито"
        }</span>
      </div>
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

  clearErrors(form) {
    const errorElements = form.querySelectorAll(".error-message");
    errorElements.forEach((el) => {
      el.textContent = "";
      el.style.color = "transparent";
    });
  }

  validateField(input, form) {
    const formData = Object.fromEntries(new FormData(form).entries());
    const fieldName = input.name;
    const errors = Validator.validateFormData(formData);
    const errorElement = form.querySelector(
      `.error-message[data-field="${fieldName}"]`
    );

    if (errorElement) {
      const fieldError = errors[fieldName] || "";
      errorElement.textContent = fieldError;
      errorElement.style.color = fieldError ? "red" : "transparent";
    }
  }

  addEditHandler(card) {
    const editBtn = card.querySelector(".card__btn--edit");

    editBtn.addEventListener("click", async () => {
      const mainBlock = card.querySelector(".card__main");
      const extraBlock = card.querySelector(".card__extra");
      const actionsBlock = card.querySelector(".card__actions");
      const divider = card.querySelector(".card__divider");
      const bottomCard = document.createElement("div");
      card.setAttribute("draggable", false);
      card.classList.add("no-hover");

      mainBlock.style.display = "none";
      extraBlock.style.display = "none";
      actionsBlock.style.display = "none";
      divider.style.display = "none";

      const form = document.createElement("form");
      form.classList.add("edit-card-form", "card__grid--edit");
      form.id = "edit-form";
      form.innerHTML = `
        <div class="form-field">
          <span class="card__label">Пацієнт:</span>
          <input class="card__field field" type="text" name="fullname" value="${
            this.data.fullname
          }" required />
          <span class="error-message" data-field="fullname"></span>
        </div>
        <div class="form-field">
          <span class="card__label">Лікар:</span>
          <select class="card__select" name="doctor" required>
            <option value="">Оберіть лікаря:</option>
            <hr/>
            <option value="therapist" ${
              this.data.doctor === "therapist" ? "selected" : ""
            }>Терапевт</option>
            <option value="dentist" ${
              this.data.doctor === "dentist" ? "selected" : ""
            }>Стоматолог</option>
            <option value="cardiologist" ${
              this.data.doctor === "cardiologist" ? "selected" : ""
            }>Кардіолог</option>
          </select>
          <span class="error-message" data-field="doctor"></span>
        </div>
        <div class="form-field">
          <span class="card__label">Мета візиту:</span>
          <input class="card__field field" type="text" name="purpose" value="${
            this.data.purpose
          }" required />
          <span class="error-message" data-field="purpose"></span>
        </div>
        <div class="form-field">
          <span class="card__label">Опис візиту:</span>
          <textarea class="modal__visit-desc field-area" name="description">${
            this.data.description
          }</textarea>
          <span class="error-message" data-field="description"></span>
        </div>
        <div class="form-field">
          <span class="card__label">Терміновість:</span>
          <select class="modal__select modal__select--status" name="status" required>
            <option value="high" ${
              this.data.status === "high" ? "selected" : ""
            }>Невідкладна</option>
            <option value="normal" ${
              this.data.status === "normal" ? "selected" : ""
            }>Пріоритетна</option>
            <option value="low" ${
              this.data.status === "low" ? "selected" : ""
            }>Звичайна</option>
          </select>
          <span class="error-message" data-field="status"></span>
        </div>
        <div class="form-field">
          <span class="card__label">Статус:</span>
         <label><input type="checkbox" name="isDone" ${
           this.data.isDone ? "checked" : ""
         } /> Завершено</label> 
          <span class="error-message" data-field="isDone"></span>
        </div>
        <div class="doctor-extra card__extra card__grid--edit"></div>
      `;

      bottomCard.innerHTML = `
        <div class="card__divider"></div>
        <div class="card__actions">
          <button type="submit" form="edit-form" class="btn btn--blue">Зберегти</button>
          <button type="button" form="edit-form" class="btn btn--red" id="cancel-edit">Скасувати</button>
        </div>
      `;

      const extraBlockContainer = form.querySelector(".doctor-extra");

      const renderExtraFields = (doctor) => {
        extraBlockContainer.innerHTML = "";
        switch (doctor) {
          case "therapist":
            extraBlockContainer.innerHTML = `
              <div class="form-field">
                <span class="card__label">Вік: </span>
                <input type="number" class="card__field field" name="age" value="${
                  this.data.age || ""
                }" required>
                <span class="error-message" data-field="age"></span>
              </div>
            `;
            break;
          case "dentist":
            extraBlockContainer.innerHTML = `
              <div class="form-field">
                <span class="card__label">Дата останнього візиту: </span>
                <input type="date" class="card__field field" name="lastVisit" value="${
                  this.data.lastVisit || ""
                }" required>
                <span class="error-message" data-field="lastVisit"></span>
              </div>
            `;
            break;
          case "cardiologist":
            extraBlockContainer.innerHTML = `
              <div class="form-field">
                <span class="card__label">Тиск: </span>
                <input type="text" class="card__field field" name="pressure" value="${
                  this.data.pressure || ""
                }" required>
                <span class="error-message" data-field="pressure"></span>
              </div>
              <div class="form-field">
                <span class="card__label">Індекс маси тіла: </span>
                <input type="text" class="card__field field" name="bodyMassIndex" value="${
                  this.data.bodyMassIndex || ""
                }" required>
                <span class="error-message" data-field="bodyMassIndex"></span>
              </div>
              <div class="form-field">
                <span class="card__label">Перенесені захворювання серцево-судинної системи: </span>
                <input type="text" class="card__field field" name="heartDisease" value="${
                  this.data.heartDisease || ""
                }" required>
                <span class="error-message" data-field="heartDisease"></span>
              </div>
              <div class="form-field">
                <span class="card__label">Вік: </span>
                <input type="text" class="card__field field" name="age" value="${
                  this.data.age || ""
                }" required>
                <span class="error-message" data-field="age"></span>
              </div>
            `;
            break;
          default:
            break;
        }

        const inputs = form.querySelectorAll("input, select, textarea");
        inputs.forEach((input) => {
          input.addEventListener("input", () =>
            this.validateField(input, form)
          );
          input.addEventListener("change", () =>
            this.validateField(input, form)
          );
        });
      };

      renderExtraFields(this.data.doctor);

      form.querySelector('[name="doctor"]').addEventListener("change", (e) => {
        this.clearErrors(form);
        renderExtraFields(e.target.value);
      });

      card.append(form, bottomCard);

      bottomCard.querySelector("#cancel-edit").addEventListener("click", () => {
        form.remove();
        mainBlock.style.display = "";
        extraBlock.style.display = "";
        actionsBlock.style.display = "";
        divider.style.display = "";
        bottomCard.remove();
        card.setAttribute("draggable", true);
        card.classList.remove("no-hover");
      });

      const inputs = form.querySelectorAll("input, select, textarea");
      inputs.forEach((input) => {
        input.addEventListener("input", () => this.validateField(input, form));
        input.addEventListener("change", () => this.validateField(input, form));
      });

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        let formData = Object.fromEntries(new FormData(form).entries());
        formData.isDone = formData.isDone === "on" ? true : false;

        this.clearErrors(form);
        const errors = Validator.validateFormData(formData);
        if (Object.keys(errors).length > 0) {
          Object.entries(errors).forEach(([field, message]) => {
            const errorElement = form.querySelector(
              `.error-message[data-field="${field}"]`
            );
            if (errorElement) {
              errorElement.textContent = message;
              errorElement.style.color = "red";
            }
          });
          return;
        }

        for (let key in formData) {
          if (!formData[key]) formData[key] = "";
        }

        try {
          const updatedData = await this.api.updateCard(this.data.id, formData);
          this.data = updatedData;

          card.remove();

          let updatedVisit;
          switch (this.data.doctor) {
            case "therapist":
              updatedVisit = new (await import("./VisitTherapist.js")).default(
                this.data,
                this.api,
                this.allCards,
                this.filter,
                this.filterForm
              );
              break;
            case "dentist":
              updatedVisit = new (await import("./VisitDentist.js")).default(
                this.data,
                this.api,
                this.allCards,
                this.filter,
                this.filterForm
              );
              break;
            case "cardiologist":
              updatedVisit = new (
                await import("./VisitCardiologist.js")
              ).default(
                this.data,
                this.api,
                this.allCards,
                this.filter,
                this.filterForm
              );
              break;
            default:
              updatedVisit = new Visit(
                this.data,
                this.api,
                this.allCards,
                this.filter,
                this.filterForm
              );
              break;
          }

          const newElement = updatedVisit.render();
          const currentFilterData = this.filterForm
            ? this.filterForm.getCurrentFilterData()
            : this.filter.currentFilter;
          console.log(
            "Filter before isCardVisible:",
            this.filter,
            "FilterForm data:",
            currentFilterData
          );
          newElement.style.display =
            this.filter &&
            this.filter.isCardVisible &&
            this.filter.isCardVisible(this.data)
              ? ""
              : "none";

          const index = this.allCards.findIndex(
            (c) => c.data.id === this.data.id
          );
          if (index !== -1) {
            this.allCards[index] = { element: newElement, data: this.data };
          }

          if (this.filter && this.filter.applyFilter && currentFilterData) {
            console.log("Applying filter with:", currentFilterData);
            this.filter.applyFilter(currentFilterData);
          }
        } catch (err) {
          console.error("Помилка при оновленні:", err);
          const actionsBlock = bottomCard.querySelector(".card__actions");
          const errorElement = document.createElement("span");
          errorElement.classList.add("error-message");
          errorElement.textContent = "Помилка при оновленні: " + err.message;
          errorElement.style.color = "red";
          actionsBlock.appendChild(errorElement);
        }
      });
    });
  }

  addDeleteHandler(card) {
    const closeBtn = card.querySelector(".card__close-btn");
    const dashBoardTitle = document.querySelector(".dashboard__title");
    const container = document.querySelector(".visit-cards");
    closeBtn.addEventListener("click", async () => {
      if (!this.api) {
        card.remove();
        return;
      }
      try {
        await this.api.deleteCard(this.data.id);
        card.remove();

        const index = this.allCards.findIndex(
          (c) => c.data.id === this.data.id
        );
        if (index !== -1) {
          this.allCards.splice(index, 1);
        }

        if (container.children.length === 0) {
          dashBoardTitle.textContent =
            dashBoardTitle.dataset.originalText || "No items have been added";
          dashBoardTitle.hidden = false;
        }

        const currentFilterData = this.filterForm
          ? this.filterForm.getCurrentFilterData()
          : this.filter.currentFilter;
        if (this.filter && this.filter.applyFilter && currentFilterData) {
          console.log("Applying filter with:", currentFilterData);
          this.filter.applyFilter(currentFilterData);
        }
      } catch (err) {
        console.error("Помилка видалення картки:", err);
        const actionsBlock = card.querySelector(".card__actions");
        const errorElement = document.createElement("span");
        errorElement.classList.add("error-message");
        errorElement.textContent = "Помилка видалення: " + err.message;
        errorElement.style.color = "red";
        actionsBlock.appendChild(errorElement);
      }
    });
  }
}
