export default class Filter {
  constructor(allCards) {
    this.allCards = allCards;
    this.currentFilter = {};
  }

  applyFilter(filterData) {
    console.log("Applying filter with data:", filterData);
    this.currentFilter = filterData;

    this.allCards.forEach(({ element, data }) => {
      let show = true;

      if (filterData.search) {
        const searchLower = filterData.search.toLowerCase();
        show &=
          data.purpose.toLowerCase().includes(searchLower) ||
          data.description.toLowerCase().includes(searchLower);
      }

      if (filterData.status) {
        show &= filterData.status === "open" ? !data.isDone : data.isDone;
      }

      if (filterData.priority) {
        show &= data.status === filterData.priority;
      }

      element.style.display = show ? "" : "none";
    });

    const dashBoardTitle = document.querySelector(".dashboard__title");
    const visible = this.allCards.filter(
      ({ element }) => element.style.display !== "none"
    ).length;

    if (visible === 0) {
      dashBoardTitle.textContent =
        this.allCards.length > 0
          ? "No items match the filter"
          : dashBoardTitle.dataset.originalText || "No items have been added";
      dashBoardTitle.hidden = false;
    } else {
      dashBoardTitle.hidden = true;
    }
  }

  reapplyFilter() {
    console.log("Reapplying filter with currentFilter:", this.currentFilter);
    if (Object.keys(this.currentFilter).length > 0) {
      this.applyFilter(this.currentFilter);
    } else {
      this.allCards.forEach(({ element }) => {
        element.style.display = "";
      });
      const dashBoardTitle = document.querySelector(".dashboard__title");
      dashBoardTitle.hidden = this.allCards.length > 0 ? true : false;
      if (this.allCards.length === 0) {
        dashBoardTitle.textContent =
          dashBoardTitle.dataset.originalText || "No items have been added";
      }
    }
  }

  isCardVisible(data) {
    let show = true;

    if (this.currentFilter.search) {
      const searchLower = this.currentFilter.search.toLowerCase();
      show &=
        data.purpose.toLowerCase().includes(searchLower) ||
        data.description.toLowerCase().includes(searchLower) ||
        data.fullname.toLowerCase().includes(searchLower);
    }

    if (this.currentFilter.status) {
      show &= this.currentFilter.status === "open" ? !data.isDone : data.isDone;
    }

    if (this.currentFilter.priority) {
      show &= data.status === this.currentFilter.priority;
    }

    console.log("isCardVisible result for data:", data, "is:", show);
    return show;
  }
}
