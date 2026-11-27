
// PENCARIAN BERITA
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".news-card");
const emptyState = document.getElementById("emptyState");
const navButtons = document.querySelectorAll("nav button");

let activeCategory = "Semua";

function filterNews() {
  const keyword = searchInput.value.toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const category = card.dataset.category;
    const text = card.innerText.toLowerCase();

    const categoryMatch =
      activeCategory === "Semua" ||
      category === activeCategory;

    const searchMatch = text.includes(keyword);
    const show = categoryMatch && searchMatch;

    card.style.display = show ? "" : "none";

    if (show) visible++;
  });

  emptyState.style.display = visible ? "none" : "block";
}

// FILTER KATEGORI
navButtons.forEach(button => {
  button.addEventListener("click", () => {
    navButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    activeCategory = button.dataset.filter;

    filterNews();
  });
});

// PENCARIAN
searchInput.addEventListener("input", filterNews);

// MODE TERANG DAN GELAP
const themeButton = document.getElementById("themeButton");

let currentTheme =
  localStorage.getItem("kabarkini-theme") || "light";

function setTheme(theme) {
  currentTheme = theme;

  document.body.classList.toggle(
    "dark-mode",
    theme === "dark"
  );

  themeButton.textContent =
    theme === "dark" ? "☀️" : "🌙";

  localStorage.setItem("kabarkini-theme", theme);
}

setTheme(currentTheme);

themeButton.addEventListener("click", () => {
  const nextTheme =
    currentTheme === "dark" ? "light" : "dark";

  setTheme(nextTheme);
});
