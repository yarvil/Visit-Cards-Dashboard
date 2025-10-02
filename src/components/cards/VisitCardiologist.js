export default class VisitCardiologist {
    render() {
        const div = document.createElement("div");
        div.innerHTML = `
        <label>
            Тиск:
            <input type="text" class="modal__field" name="pressure">
        </label>
        <label>
            Ритм серця: 
            <input type="text" class="modal__field" name="heart">
        </label>
        <label>
            Захворювання серця: 
            <input type="text" class="modal__field" name="diseaseHeart">
        </label>
        `;
        return div;
    }
}