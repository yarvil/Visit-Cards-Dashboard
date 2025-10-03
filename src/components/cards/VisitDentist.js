import Visit from "./Visit.js";

export default class VisitDentist extends Visit {
    constructor(data, api) {
        super(data, api);
    }

    render() {
        const card = super.render();

        const extraBlock = card.querySelector('.card__extra');
        extraBlock.innerHTML = `
            <span class="card__label">Дата останнього візиту:</span>
            <span class="card__value">${this.data.lastVisit}</span>
        `;

        return card;
    }
}