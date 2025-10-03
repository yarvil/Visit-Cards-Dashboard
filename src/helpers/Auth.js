"use strict";

export default class Auth {
  constructor(modal) {
    this.modal = modal;
    this.loginBtn = document.getElementById("btn-login");
    this.newVisitBtn = document.getElementById("btn-new-visit");
    this.logoutBtn = document.getElementById("btn-logout");

    document.addEventListener("DOMContentLoaded", () => this.check());
  }

  check() {
    const token = localStorage.getItem("token");
    if (token) {
      this.showContent();
      if (this.modal) {
        this.modal.close();
      }
      return token;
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
    window.location.reload();
  }
}
