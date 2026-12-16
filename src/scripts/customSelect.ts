export function initCustomSelects(root: ParentNode = document): void {
  const selects = Array.from(
    root.querySelectorAll<HTMLSelectElement>(".filter-controls select:not([data-custom-ready])"),
  );

  if (selects.length === 0) return;

  const closeAll = (exceptWrapper?: HTMLElement) => {
    document.querySelectorAll<HTMLElement>(".custom-select.is-open").forEach((wrapper) => {
      if (wrapper === exceptWrapper) return;
      wrapper.classList.remove("is-open");
      const btn = wrapper.querySelector<HTMLButtonElement>(".custom-select-trigger");
      btn?.setAttribute("aria-expanded", "false");
    });
  };

  selects.forEach((select) => {
    select.dataset.customReady = "true";

    const wrapper = document.createElement("div");
    wrapper.className = "custom-select";

    select.parentNode?.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    select.classList.add("custom-select-native");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "custom-select-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");

    const associatedLabel = select.id
      ? document.querySelector<HTMLLabelElement>(`label[for="${select.id}"]`)
      : null;
    if (associatedLabel) {
      if (!associatedLabel.id) {
        associatedLabel.id = `${select.id}-label`;
      }
      trigger.setAttribute("aria-labelledby", associatedLabel.id);
      associatedLabel.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        trigger.focus();
        trigger.click();
      });
    }

    const valueSpan = document.createElement("span");
    valueSpan.className = "custom-select-value";

    const iconSpan = document.createElement("span");
    iconSpan.className = "custom-select-chevron";
    iconSpan.setAttribute("aria-hidden", "true");
    iconSpan.innerHTML = `<svg viewBox="0 0 16 16" width="14" height="14" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    trigger.append(valueSpan, iconSpan);

    const menu = document.createElement("ul");
    menu.className = "custom-select-menu";
    menu.setAttribute("role", "listbox");
    if (associatedLabel?.id) {
      menu.setAttribute("aria-labelledby", associatedLabel.id);
    }

    const optionItems: HTMLLIElement[] = [];
    const isFilterSelect = select.id.startsWith("filter-");

    Array.from(select.options).forEach((opt, index) => {
      const li = document.createElement("li");
      li.className = "custom-select-option";
      li.setAttribute("role", "option");
      li.dataset.value = opt.value;
      li.tabIndex = -1;

      const textSpan = document.createElement("span");
      textSpan.className = "custom-select-option-label";
      textSpan.textContent = opt.textContent ?? "";

      const checkSpan = document.createElement("span");
      checkSpan.className = "custom-select-check";
      checkSpan.setAttribute("aria-hidden", "true");
      checkSpan.innerHTML = `<svg viewBox="0 0 16 16" width="13" height="13" fill="none"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

      li.append(textSpan, checkSpan);

      li.addEventListener("click", () => {
        selectValue(opt.value, true);
        closeMenu(true);
      });

      li.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          optionItems[(index + 1) % optionItems.length]?.focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          optionItems[(index - 1 + optionItems.length) % optionItems.length]?.focus();
        } else if (event.key === "Home") {
          event.preventDefault();
          optionItems[0]?.focus();
        } else if (event.key === "End") {
          event.preventDefault();
          optionItems[optionItems.length - 1]?.focus();
        } else if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectValue(opt.value, true);
          closeMenu(true);
        } else if (event.key === "Escape") {
          event.preventDefault();
          closeMenu(true);
        } else if (event.key === "Tab") {
          closeMenu(false);
        }
      });

      optionItems.push(li);
      menu.appendChild(li);
    });

    const syncFromSelect = () => {
      const selectedOpt = select.selectedOptions[0] ?? select.options[0];
      const currentVal = selectedOpt?.value ?? "";
      valueSpan.textContent = selectedOpt?.textContent ?? "";

      const hasActiveFilter = isFilterSelect && currentVal !== "all";
      wrapper.classList.toggle("is-filtered", hasActiveFilter);

      optionItems.forEach((li) => {
        const isSelected = li.dataset.value === currentVal;
        li.classList.toggle("is-selected", isSelected);
        li.setAttribute("aria-selected", String(isSelected));
      });
    };

    const selectValue = (newValue: string, emitChange: boolean) => {
      const changed = select.value !== newValue;
      select.value = newValue;
      syncFromSelect();
      if (changed && emitChange) {
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };

    const openMenu = () => {
      closeAll(wrapper);
      wrapper.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      const activeItem =
        optionItems.find((li) => li.dataset.value === select.value) ?? optionItems[0];
      requestAnimationFrame(() => activeItem?.focus());
    };

    const closeMenu = (returnFocus: boolean) => {
      wrapper.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
      if (returnFocus) {
        trigger.focus();
      }
    };

    trigger.addEventListener("click", () => {
      if (wrapper.classList.contains("is-open")) {
        closeMenu(false);
      } else {
        openMenu();
      }
    });

    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        openMenu();
      } else if (event.key === "Escape" && wrapper.classList.contains("is-open")) {
        event.preventDefault();
        closeMenu(false);
      }
    });

    select.addEventListener("change", syncFromSelect);

    wrapper.append(trigger, menu);
    syncFromSelect();
  });

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Node)) return;
    const insideAny = Array.from(document.querySelectorAll(".custom-select")).some((el) =>
      el.contains(event.target as Node),
    );
    if (!insideAny) {
      closeAll();
    }
  });
}
