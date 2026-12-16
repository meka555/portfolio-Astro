import { initCustomSelects } from "./customSelect";

const sortSelect = document.getElementById("blog-sort-order") as HTMLSelectElement | null;
const blogContainer = document.querySelector<HTMLElement>(".blog-grid");

initCustomSelects();

function sortPosts() {
  if (!blogContainer || !sortSelect) return;

  const direction = sortSelect.value === "asc" ? 1 : -1;
  const posts = Array.from(blogContainer.querySelectorAll<HTMLElement>(".blog-card"));

  posts
    .sort((a, b) => direction * (a.dataset.date ?? "").localeCompare(b.dataset.date ?? ""))
    .forEach((post) => blogContainer.appendChild(post));
}

sortSelect?.addEventListener("change", sortPosts);
