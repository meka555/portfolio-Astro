const modal = document.getElementById("work-modal") as HTMLDialogElement | null;
const closeBtn = document.getElementById("work-modal-close") as HTMLButtonElement | null;
const titleButtons = document.querySelectorAll<HTMLButtonElement>(".work-card-title-btn");

const modalImage = document.getElementById("modal-image") as HTMLImageElement | null;
const modalMeta = document.getElementById("modal-meta") as HTMLElement | null;
const modalTitle = document.getElementById("modal-title") as HTMLElement | null;
const modalDescription = document.getElementById("modal-description") as HTMLElement | null;
const modalLinks = document.getElementById("modal-links") as HTMLElement | null;
const modalYoutube = document.getElementById("modal-youtube") as HTMLAnchorElement | null;
const modalTwitter = document.getElementById("modal-twitter") as HTMLAnchorElement | null;
const modalGithub = document.getElementById("modal-github") as HTMLAnchorElement | null;
const modalTools = document.getElementById("modal-tools") as HTMLElement | null;

titleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!modal) return;

    const title = btn.dataset.title ?? "";
    const description = btn.dataset.description ?? "";
    const image = btn.dataset.image ?? "";
    const meta = btn.dataset.meta ?? "";
    const youtubeUrl = btn.dataset.youtubeUrl ?? "";
    const twitterUrl = btn.dataset.twitterUrl ?? "";
    const githubUrl = btn.dataset.githubUrl ?? "";

    if (modalTitle) modalTitle.textContent = title;
    if (modalDescription) modalDescription.textContent = description;

    if (modalMeta) {
      modalMeta.textContent = meta;
      modalMeta.style.display = meta ? "" : "none";
    }

    if (modalImage) {
      if (image) {
        modalImage.src = image;
        modalImage.alt = title;
        modalImage.style.display = "";
      } else {
        modalImage.style.display = "none";
      }
    }

    if (modalYoutube) {
      if (youtubeUrl) {
        modalYoutube.href = youtubeUrl;
        modalYoutube.style.display = "";
      } else {
        modalYoutube.style.display = "none";
      }
    }

    if (modalTwitter) {
      if (twitterUrl) {
        modalTwitter.href = twitterUrl;
        modalTwitter.style.display = "";
      } else {
        modalTwitter.style.display = "none";
      }
    }

    if (modalGithub) {
      if (githubUrl) {
        modalGithub.href = githubUrl;
        modalGithub.style.display = "";
      } else {
        modalGithub.style.display = "none";
      }
    }

    if (modalLinks) {
      const hasAnyLink = Boolean(youtubeUrl || twitterUrl || githubUrl);
      modalLinks.style.display = hasAnyLink ? "" : "none";
    }

    const tools = btn.dataset.tools ?? "";

    if (modalTools) {
      if (tools) {
        modalTools.textContent = `${modalTools.dataset.label ?? ""}${tools}`;
        modalTools.style.display = "";
      } else {
        modalTools.textContent = "";
        modalTools.style.display = "none";
      }
    }

    modal.showModal();
  });
});

closeBtn?.addEventListener("click", () => {
  modal?.close();
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});