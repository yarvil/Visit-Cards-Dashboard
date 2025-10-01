export default class Modal {
  constructor() {
    this.modal = document.createElement("div");
    this.modal.classList.add("modal");

    this.content = document.createElement("div");
    this.content.classList.add("modal__content");

    this.closeBtn = document.createElement("button");
    this.closeBtn.classList.add("modal__close");
    this.closeBtn.innerHTML = "&times;";

    this.content.append(this.closeBtn);
    this.modal.append(this.content);
    document.body.append(this.modal);

    this.closeBtn.addEventListener("click", () => this.close());
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });
  }

  open() {
    document.body.style.overflow = "";
    this.modal.classList.add("modal--active");
  }

  close() {
    document.body.style.overflow = "";
    this.modal.classList.remove("modal--active");
  }

  setContent(data) {
    this.content.innerHTML = "";
    this.content.append(data);
  }
}
