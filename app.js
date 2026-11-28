const btnEl = document.querySelector(".dark-btn");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  btnEl.textContent = "Light Mode";
}

btnEl.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    btnEl.textContent = "Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    btnEl.textContent = "Dark Mode";
  }
});

const cards = document.querySelectorAll(".card");
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase().trim();

  cards.forEach((card) => {
    const countryName = card.querySelector("h3").textContent.toLowerCase();

    if (countryName.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});

const filterBtn = document.querySelector(".filter-btn");
const filterText = document.querySelector(".filter-text");
const filterList = document.querySelector(".filter-list");
const filterItems = document.querySelectorAll(".filter-list li");

filterBtn.addEventListener("click", () => {
  filterList.classList.toggle("show");
});

filterItems.forEach((item) => {
  item.addEventListener("click", () => {
    const selectedRegion = item.textContent.trim();
    filterText.textContent = selectedRegion;
    filterList.classList.remove("show");

    if (selectedRegion === "All") {
      filterText.textContent = "Filter by Region";
    }

    cards.forEach((card) => {
      const cardRegion = card
        .querySelector(".region-text")
        .textContent.toLowerCase();

      if (
        selectedRegion === "All" ||
        cardRegion.includes(selectedRegion.toLowerCase())
      ) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
