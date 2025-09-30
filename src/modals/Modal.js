export default class Modal {
  constructor(templateId) {
    this.template = document.querySelector(templateId);
    this.modalElement = null;
  }

  open() {
    const modalClone = this.template.content.cloneNode(true);
    document.body.appendChild(modalClone);

    this.modalElement = document.querySelector(".modal");

    // кнопка закриття
    const closeBtn = this.modalElement.querySelector(".modal__close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => this.close());
    }

    // клік поза контентом (оверлей)
    this.modalElement.addEventListener("click", (e) => {
      if (e.target === this.modalElement) {
        this.close();
      }
    });
  }

  close() {
    if (this.modalElement) {
      this.modalElement.remove();
      this.modalElement = null;
    }
  }
}