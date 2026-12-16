import { getWorkSortKey } from "./workSort";
import { initCustomSelects } from "./customSelect";

const yearSelect = document.getElementById("filter-year") as HTMLSelectElement | null;
const genreSelect = document.getElementById("filter-genre") as HTMLSelectElement | null;
const sortSelect = document.getElementById("sort-order") as HTMLSelectElement | null;
const worksContainer = document.querySelector<HTMLElement>(".works-grid, .works-list");
const workItems = Array.from(document.querySelectorAll<HTMLElement>(".work-item"));
const noWorksMessage = document.getElementById("no-works-message") as HTMLElement | null;
const requestedGenre = new URLSearchParams(window.location.search).get("genre");

if (
  genreSelect &&
  requestedGenre &&
  Array.from(genreSelect.options).some((option) => option.value === requestedGenre)
) {
  genreSelect.value = requestedGenre;
}

initCustomSelects();

function sortWorks() {
  if (!worksContainer || !sortSelect) return;

  const mode = sortSelect.value; // "desc"（新しい順） | "asc"（古い順）
  const sorted = [...workItems].sort((a, b) => {
    const dateA = getWorkSortKey(a.dataset.date, a.dataset.year);
    const dateB = getWorkSortKey(b.dataset.date, b.dataset.year);
    return mode === "desc"
      ? dateB - dateA
      : dateA - dateB;
  });

  sorted.forEach((item) => {
    worksContainer.appendChild(item);
  });
}

function filterWorks() {
  const selectedYear = yearSelect?.value ?? "all";
  const selectedGenre = genreSelect?.value ?? "all";
  let visibleCount = 0;

  workItems.forEach((item) => {
    const itemYear = item.dataset.year ?? "";
    const itemGenres = (item.dataset.genre ?? "").split(" ");

    const matchYear = selectedYear === "all" || itemYear === selectedYear;
    const matchGenre =
      selectedGenre === "all" || itemGenres.includes(selectedGenre);

    if (matchYear && matchGenre) {
      item.classList.remove("hidden");
      visibleCount += 1;
    } else {
      item.classList.add("hidden");
    }
  });

  if (noWorksMessage) {
    if (visibleCount === 0) {
      noWorksMessage.classList.remove("hidden");
    } else {
      noWorksMessage.classList.add("hidden");
    }
  }
}

function updateWorks() {
  sortWorks();
  filterWorks();
}

yearSelect?.addEventListener("change", updateWorks);
genreSelect?.addEventListener("change", updateWorks);
sortSelect?.addEventListener("change", updateWorks);

updateWorks();