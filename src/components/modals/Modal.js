export default class Modal {
  constructor(modalName) {
    this.modal = document.createElement("div");
    this.modal.classList.add("modal", modalName);

    this.wrapper = document.createElement("div");
    this.wrapper.classList.add("modal__wrapper");

    this.content = document.createElement("div");
    this.content.classList.add("modal__content");

    this.closeBtn = document.createElement("button");
    this.closeBtn.classList.add("modal__close");
    this.closeBtn.innerHTML = "&times;";

    this.wrapper.append(this.closeBtn, this.content);
    this.modal.append(this.wrapper);
    document.body.append(this.modal);

    this.closeBtn.addEventListener("click", () => this.close());
    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.close();
      }
    });
  }

  open() {
    document.body.style.overflow = "hidden";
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
