import Visit from "./Visit.js";

export default class VisitTherapist extends Visit {
  constructor(data, api, allCards, filter, filterForm) {
    super(data, api, allCards, filter, filterForm);
  }

  render() {
    const card = super.render();

    const extraBlock = card.querySelector(".card__extra");
    extraBlock.innerHTML = `
            <span class="card__label">Вік:</span>
            <span class="card__value">${this.data.age}</span>
        `;

    return card;
  }
}
