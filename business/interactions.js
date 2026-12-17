const menuButton = document.querySelector(".gm-menu-button");
const navigation = document.querySelector("#gm-nav");
menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
});
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton.getAttribute("aria-expanded") === "true"
  ) {
    event.preventDefault();
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    menuButton.focus();
  }
});
document.querySelectorAll("[data-comparison]").forEach((comparison) => {
  comparison.querySelector(".gm-compare-controls").hidden = false;
  comparison.querySelectorAll("[data-view]").forEach((button) =>
    button.addEventListener("click", () => {
      comparison.dataset.activeView = button.dataset.view;
      comparison
        .querySelectorAll("[data-view]")
        .forEach((control) =>
          control.setAttribute("aria-pressed", String(control === button)),
        );
    }),
  );
});

const viewer = document.querySelector(".gm-viewer");
if (viewer) {
  const photos = [...document.querySelectorAll("[data-viewer]")];
  let links;
  let current = 0;
  let returnFocus;
  let oldOverflow = "";
  function showPhoto(index) {
    current = (index + links.length) % links.length;
    const source = links[current];
    const picture = source.querySelector("picture").cloneNode(true);
    const img = picture.querySelector("img");
    img.loading = "eager";
    picture.querySelectorAll("[sizes]").forEach((el) => (el.sizes = "90vw"));
    viewer.querySelector(".gm-viewer-photo").replaceChildren(picture);
    viewer.querySelector("#gm-viewer-name").textContent = source.dataset.name;
    viewer.querySelector("#gm-viewer-caption").textContent =
      source.dataset.caption;
    viewer.querySelector(".gm-viewer-count").textContent =
      `${current + 1} / ${links.length}`;
  }
  photos.forEach((link) => {
    // The native link remains useful without scripting, regardless of derivative width.
    link.href = link.querySelector("img").getAttribute("src");
    link.addEventListener("click", (event) => {
      event.preventDefault();
      returnFocus = link;
      const group = link.closest(".gm-studies.is-filtered");
      links = photos.filter((item) => (!group || group.contains(item)) && !item.closest("[hidden]"));
      viewer.querySelectorAll("[data-next], [data-previous]").forEach((button) => button.hidden = links.length === 1);
      showPhoto(links.indexOf(link));
      oldOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      viewer.showModal();
      viewer.querySelector(".gm-viewer-close").focus();
    });
  });
  viewer
    .querySelector(".gm-viewer-close")
    .addEventListener("click", () => viewer.close());
  viewer
    .querySelector("[data-previous]")
    .addEventListener("click", () => showPhoto(current - 1));
  viewer
    .querySelector("[data-next]")
    .addEventListener("click", () => showPhoto(current + 1));
  viewer.addEventListener("keydown", (event) => {
    if (links.length > 1 && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      showPhoto(current + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  viewer.addEventListener("close", () => {
    document.documentElement.style.overflow = oldOverflow;
    returnFocus?.focus();
  });
}

const form = document.querySelector("#gm-inquiry");
if (form) {
  const fieldset = form.querySelector("fieldset");
  const preview = document.querySelector("#gm-inquiry-preview");
  const service = form.elements.service;
  const known = [...service.options].map((option) => option.value);
  const requested = new URLSearchParams(location.search).get("service");
  service.value = known.includes(requested) ? requested : "";
  fieldset.disabled = false;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = [...form.elements].filter(
      (field) => field.willValidate && !field.validity.valid,
    );
    [...form.elements].forEach((field) => {
      if (field.willValidate)
        field.setAttribute("aria-invalid", String(!field.validity.valid));
    });
    const error = document.querySelector("#gm-form-error");
    if (invalid.length) {
      error.textContent =
        "Please complete the required fields and use a valid email address.";
      invalid[0].focus();
      return;
    }
    error.textContent = "";
    const values = [
      ["Your name", form.elements.customer.value],
      ["Email", form.elements.email.value],
      ["Phone", form.elements.phone.value || "Not provided"],
      ["Dog’s name", form.elements.dog.value],
      ["Breed or coat type", form.elements.breed.value],
      ["Service", service.selectedOptions[0].text],
      ["Additional information", form.elements.message.value || "None added"],
    ];
    if (form.elements.quiet.checked) values.push(["Arrival", "A quieter handoff requested"]);
    const list = preview.querySelector("dl");
    list.replaceChildren();
    values.forEach(([label, value]) => {
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = value;
      list.append(dt, dd);
    });
    form.hidden = true;
    preview.hidden = false;
    preview.focus();
  });
  form.addEventListener("input", (event) => {
    if (event.target.willValidate && event.target.validity.valid)
      event.target.removeAttribute("aria-invalid");
  });
  preview.querySelector("[data-edit]").addEventListener("click", () => {
    preview.hidden = true;
    form.hidden = false;
    form.elements.customer.focus();
  });
  preview.querySelector("[data-clear]").addEventListener("click", () => {
    form.reset();
    service.value = "";
    preview.querySelector("dl").replaceChildren();
    preview.hidden = true;
    form.hidden = false;
    form
      .querySelectorAll("[aria-invalid]")
      .forEach((field) => field.removeAttribute("aria-invalid"));
    document.querySelector("#gm-form-error").textContent = "";
    form.elements.customer.focus();
  });
  // The preview lives only in this document. A history restore starts a fresh inquiry.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      form.reset();
      service.value = known.includes(requested) ? requested : "";
      preview.hidden = true;
      form.hidden = false;
      preview.querySelector("dl").replaceChildren();
    }
  });
}
