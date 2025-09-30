"use strict";

import { API_URL } from "../src/constants/api.js";
import LoginModal from "../src/components/modals/LoginModal.js";
import { createVisitModal } from "../src/components/modals/createVisitModal.js";
import DragAndDrop from "../src/helpers/DragAndDrop.js";
import Requests from "../src/helpers/Requests.js";
import Form from "../src/components/forms/Form.js";
import Auth from "../src/helpers/Auth.js";

const dnd = new DragAndDrop(".visit-cards", ".card").init();

const loginBtn = document.querySelector("#btn-login");
const logoutBtn = document.querySelector("#btn-logout");
const createVisitBtn = document.querySelector("#btn-new-visit");
const loginModal = new LoginModal();
const auth = new Auth(loginModal);
const requests = new Requests(API_URL);

document.addEventListener("DOMContentLoaded", () => auth.check());

loginBtn.addEventListener("click", () => {
  loginModal.open();
  const loginForm = new Form("login-form");
  loginForm.handleSubmit((formData) => {
    requests
      .login(formData)
      .then((token) => {
        if (token) {
          auth.check();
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

createVisitBtn.addEventListener("click", () => {
  createVisitModal.open();
});
