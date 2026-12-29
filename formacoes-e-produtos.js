const filterButtons = document.querySelectorAll("[data-product-filter]");
const productCards = document.querySelectorAll("[data-product-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.productFilter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    productCards.forEach((card) => {
      card.hidden = filter !== "todos" && card.dataset.productCategory !== filter;
    });
  });
});
