"use strict";

import Api, { API_URL } from "./src/constants/api.js";
import Modal from "./src/components/modals/Modal.js";
import DragAndDrop from "./src/helpers/DragAndDrop.js";
import Form from "./src/components/forms/Form.js";
import LoginForm from "./src/components/forms/LoginForm.js";
import Auth from "./src/helpers/Auth.js";
import FilterForm from "./src/components/forms/FilterForm.js";
import Filter from "./src/components/filters/Filter.js";
import VisitForm from "./src/components/forms/VisitForm.js";
import Visit from "./src/components/cards/Visit.js";
import VisitCardiologist from "./src/components/cards/VisitCardiologist.js";
import VisitTherapist from "./src/components/cards/VisitTherapist.js";
import VisitDentist from "./src/components/cards/VisitDentist.js";

const dnd = new DragAndDrop(".visit-cards").init();

//? Login:

const logoutBtn = document.querySelector("#btn-logout");
const loginBtn = document.querySelector("#btn-login");

const api = new Api();
const loginModal = new Modal("modal-login");
const auth = new Auth();
const token = await auth.check();
let allCards = [];

const dashBoardTitle = document.querySelector(".dashboard__title");
dashBoardTitle.dataset.originalText = dashBoardTitle.textContent;

const filter = new Filter(allCards);
const filterForm = new FilterForm((filterData) => {
  filter.applyFilter(filterData);
});

if (token) {
  api.getCards().then((cards) => {
    if (cards.length === 0) {
      dashBoardTitle.hidden = false;
    } else {
      dashBoardTitle.hidden = true;
      cards.forEach((data) => {
        let card;
        switch (data.doctor) {
          case "therapist":
            card = new VisitTherapist(data, api, allCards, filter, filterForm);
            break;
          case "dentist":
            card = new VisitDentist(data, api, allCards, filter, filterForm);
            break;
          case "cardiologist":
            card = new VisitCardiologist(
              data,
              api,
              allCards,
              filter,
              filterForm
            );
            break;
          default:
            card = new Visit(data, api, allCards, filter, filterForm);
        }
        const element = card.render();
        const currentFilterData = filterForm.getCurrentFilterData();
        element.style.display =
          filter && filter.isCardVisible && filter.isCardVisible(data)
            ? ""
            : "none";
        allCards.push({ element, data });
      });
    }
  });
}

loginBtn.addEventListener("click", () => {
  const loginForm = new LoginForm();
  loginModal.setContent(loginForm.getForm());
  loginModal.open();
  loginForm.handleSubmit((formData) => {
    api
      .login(formData)
      .then((token) => {
        if (token) {
          api.setToken(token);
          window.location.reload();
        }
      })
      .catch((err) => {
        alert(err.message);
      });
  });
});

logoutBtn.addEventListener("click", () => {
  auth.logout();
});

//? Створення нової картки

const visitOn = document.querySelector("#btn-new-visit");
const visitModal = new Modal("modal-cards");

visitOn.addEventListener("click", () => {
  const visitForm = new VisitForm(
    api,
    visitModal,
    allCards,
    filter,
    filterForm
  );

  visitModal.setContent(visitForm.getForm());
  visitModal.open();
});
