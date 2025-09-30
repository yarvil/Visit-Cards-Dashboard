export default class Modal {
  constructor(templateId) {
    this.template = document.querySelector(templateId);
    this.modalElement = null;
  }

  open() {
    document.body.style.overflow = "hidden";
    const modalClone = this.template.content.cloneNode(true);
    document.body.appendChild(modalClone);

    this.modalElement = document.querySelector(".modal");

    const closeBtn = this.modalElement.querySelector(".modal__close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.close());
    }

    this.modalElement.addEventListener("click", (e) => {
      if (e.target === this.modalElement) {
        this.close();
      }
    });
  }

  close() {
    if (this.modalElement) {
      document.body.style.overflow = "";
      this.modalElement.remove();
      this.modalElement = null;
    }
  }
}
