export default class VisitDentist {
  render() {
    const div = document.createElement("div");
    div.innerHTML = `
      <label>Біль у зубі: <input type="text" class="modal__field" name="toothache"></label>
      <label>Кровоточивість ясен: <input type="text" class="modal__field" name="bleeding"></label>
      <label>Дата останнього візиту: <input type="date" class="modal__field" name="lastVisit"></label>
    `;
    return div;
  }
}