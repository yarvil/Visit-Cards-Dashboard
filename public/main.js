"use strict";

import { LoginModal } from "../src/modals/loginModal.js";
import { createVisitModal } from "../src/modals/createVisitModal.js";
import DragAndDrop from "../src/helpers/DragAndDrop.js";

const loginBtn = document.querySelector(".btn--green");
const createVisitBtn = document.querySelector(".btn-new-visit");

new DragAndDrop(".visit-cards", ".card").init();

loginBtn.addEventListener("click", () => {
  const loginModal = new LoginModal();
  loginModal.open();
});

createVisitBtn.addEventListener("click", () => {
  createVisitModal.open();
});