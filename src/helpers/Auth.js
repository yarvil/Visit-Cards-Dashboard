"use strict";

export default class Auth {
  constructor() {
    this.loginBtn = document.getElementById("btn-login");
    this.newVisitBtn = document.getElementById("btn-new-visit");
    this.logoutBtn = document.getElementById("btn-logout");
    this.content = document.querySelector(".visit-cards");
    document.addEventListener("DOMContentLoaded", () => this.check());
  }

  async check() {
    const token = localStorage.getItem("token");
    if (token) {
      this.showContent();
      return token;
    } else {
      this.showLoginBtn();
    }
  }

  showContent() {
    this.loginBtn.hidden = true;
    this.newVisitBtn.hidden = false;
    this.logoutBtn.hidden = false;
    this.content.hidden = false;
  }

  showLoginBtn() {
    this.loginBtn.hidden = false;
    this.newVisitBtn.hidden = true;
    this.logoutBtn.hidden = true;
    this.content.hidden = true;
  }

  logout() {
    localStorage.removeItem("token");
    this.check();
    window.location.reload();
  }
}
