export default class VisitTherapist {
  render() {
    const div = document.createElement("div");
    div.innerHTML = `
      <label>Скарги пацієнта: <input type="text" class="modal__field" name="complaints"></label>
      <label>Температура: <input type="number" class="modal__field" name="temperature"></label>
      
    `;
    return div;
  }
}