"use strict";

import { API_URL } from "../src/constants/api.js";
import { LoginModal } from "../src/modals/loginModal.js";
import { createVisitModal } from "../src/modals/createVisitModal.js";
import DragAndDrop from "../src/helpers/DragAndDrop.js";
import Requests from "../src/helpers/Requests.js";

const dnd = new DragAndDrop(".visit-cards", ".card").init();
const login = new Requests(API_URL, "login");

login.loginRequest();
const loginBtn = document.querySelector(".btn--green");
const createVisitBtn = document.querySelector(".btn-new-visit");

loginBtn.addEventListener("click", () => {
  const loginModal = new LoginModal();
  loginModal.open();
});

createVisitBtn.addEventListener("click", () => {
  createVisitModal.open();
});
