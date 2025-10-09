import Visit from "./Visit.js";

export default class VisitCardiologist extends Visit {
  constructor(data, api, allCards, filter, filterForm) {
    super(data, api, allCards, filter, filterForm);
  }

  render() {
    const card = super.render();

    const extraBlock = card.querySelector(".card__extra");
    extraBlock.innerHTML = `
            <span class="card__label">Тиск:</span>
            <span class="card__value">${this.data.pressure}</span>
            <span class="card__label">Індекс маси тіла:</span>
            <span class="card__value">${this.data.bodyMassIndex}</span>
            <span class="card__label">Перенесені захворювання серцево-судинної системи:</span>
            <span class="card__value">${this.data.heartDisease}</span>
            <span class="card__label">Вік:</span>
            <span class="card__value">${this.data.age}</span>
        `;

    return card;
  }
}
