"use strict";

class DragAndDrop {
  constructor(container, items) {
    this.container = document.querySelector(container);
    this.item = document.querySelectorAll(items);
    this.draggedItem = null;
  }
  init() {
    this.item.forEach((item) => {
      item.setAttribute("draggable", true);
    });

    this.container.addEventListener("dragstart", (event) => {
      this.draggedItem = event.target.closest(".card");
      this.draggedItem.classList.add("dragging");
    });

    this.container.addEventListener("dragover", (event) => {
      event.preventDefault();
      const target = event.target.closest(".card");
      if (!target || target === this.draggedItem) {
        return;
      }

      const children = Array.from(this.container.children);
      const draggedIndex = children.indexOf(this.draggedItem);
      const targetIndex = children.indexOf(target);

      const rect = target.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;

      if (draggedIndex < targetIndex && event.clientY < midY) {
        return;
      }
      if (draggedIndex > targetIndex && event.clientY > midY) {
        return;
      }

      if (draggedIndex < targetIndex) {
        this.container.insertBefore(this.draggedItem, target.nextSibling);
      } else {
        this.container.insertBefore(this.draggedItem, target);
      }
    });

    this.container.addEventListener("dragend", (event) => {
      this.draggedItem.classList.remove("dragging");
      this.draggedItem = null;
    });
  }
}

export default DragAndDrop;
