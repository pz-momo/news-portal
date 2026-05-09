const menuButton = document.querySelector(".menu-button");
const searchInput = document.querySelector("#news-search");
const newsCards = [...document.querySelectorAll(".news-card")];

if (menuButton) {
  menuButton.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();

    newsCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const category = card.dataset.category?.toLowerCase() ?? "";
      const matches = text.includes(query) || category.includes(query);
      card.classList.toggle("hidden", !matches);
    });
  });
}
