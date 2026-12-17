// The menu owns service names, descriptions, prices and inquiry links.
const match = document.querySelector(".gm-match");
if (match) {
  if (location.hash === "#finder") document.querySelector("#finder img").loading = "eager";
  const choices = {
    wash: [
      ["Mud and tangles", "bath-brush"],
      ["Shedding everywhere", "de-shedding"],
    ],
    cut: [
      ["An all-over haircut", "full-groom"],
      ["Just the face and feet", "tidy-up"],
    ],
    short: [
      ["A puppy’s first visit", "puppy-introduction"],
      ["Just the nails", "nail-trim"],
    ],
  };
  const needs = [...match.querySelectorAll("[name=need]")];
  function recommend() {
    const goal = match.querySelector("[name=goal]:checked").value;
    const pair = choices[goal];
    needs.forEach((item, i) => {
      item.nextElementSibling.textContent = pair[i][0];
    });
    const choice = match.querySelector("[name=need]:checked").value;
    const entry = document.getElementById(pair[choice][1]);
    match.querySelector("h3").textContent = entry.querySelector("h2").textContent;
    match.querySelector("strong").textContent = entry.querySelector(".gm-price").textContent;
    match.querySelector("[role=status] > p:last-child").textContent = entry.querySelector(".gm-service-fit + p").textContent;
    match.querySelector("#gm-ask").href = entry.querySelector(".gm-link").href;
    match.querySelector("#gm-menu-entry").href = "#" + entry.id;
  }
  match.addEventListener("change", (event) => {
    if (event.target.name === "goal") needs[0].checked = true;
    recommend();
  });
  recommend();
  match.hidden = false;
  document.querySelector(".gm-explainer").hidden = true;
}

const filters = document.querySelector(".gm-filters");
if (filters) {
  const gallery = document.querySelector(".gm-studies");
  const photos = [...gallery.querySelectorAll("figure")];
  const buttons = [...filters.querySelectorAll("button")];
  const menu = filters.querySelector("select");
  function filterGallery(coat) {
    let count = 0;
    for (const shot of photos) {
      const service = shot.querySelector(".gm-link").hash.slice(1);
      shot.hidden = menu.value ? service !== menu.value : coat !== "all" && shot.dataset.coat !== coat;
      if (!shot.hidden) count++;
    }
    gallery.classList.toggle("is-filtered", count !== photos.length);
    gallery.classList.toggle("is-single", count === 1);
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.coat === coat));
    });
    filters.querySelector("[role=status]").textContent = count + (count === 1 ? " photo" : " photos");
  }
  buttons.forEach((button) => button.addEventListener("click", () => {
    menu.value = "";
    filterGallery(button.dataset.coat);
  }));
  function chooseService() {
    filterGallery(menu.value ? "" : "all");
  }
  menu.addEventListener("change", chooseService);
  chooseService();
  filters.hidden = false;
}

const visit = document.querySelector("#visit");
if (visit) {
  const service = document.querySelector("#requested-service");
  const instructions = visit.querySelector("[aria-live]");
  const title = instructions.querySelector("h3");
  const copy = instructions.querySelector("p");
  const routes = {
    car: [title.textContent, copy.textContent],
    walk: ["The footpath", "Stay on the path past the pines. Look for the striped awning, then head straight into reception with your dog on a lead."],
    quiet: ["A quieter hello", "Mention a quiet arrival in your inquiry. Once arranged, wait by the bench beside the studio and your groomer will meet you outside."],
  };
  const inquiryLink = visit.querySelector(".gm-link");
  inquiryLink.addEventListener("click", () => {
    if (visit.dataset.route !== "quiet") return;
    if (service.form.hidden) document.querySelector("[data-edit]").click();
    service.form.elements.quiet.checked = true;
  });
  const controls = visit.querySelector(".gm-routes");
  const buttons = controls.querySelectorAll("button");
  buttons.forEach((button) => button.addEventListener("click", () => {
    buttons.forEach((item) => item.setAttribute("aria-pressed", String(button === item)));
    visit.dataset.route = button.dataset.route;
    inquiryLink.firstElementChild.textContent = visit.dataset.route === "quiet"
      ? "Add quiet arrival to inquiry" : "Preview an inquiry";
    [title.textContent, copy.textContent] = routes[button.dataset.route];
  }));
  controls.hidden = false;

  const prompt = document.querySelector("#gm-prompt");
  const selected = document.querySelector("#gm-selected");
  const hints = {
    "bath-brush": "Tell us about tangles or sensitive patches below.",
    "full-groom": "What length and shape would you like to keep?",
    "tidy-up": "Which areas need a trim between haircuts?",
    "de-shedding": "Where is the loose coat building up?",
    "puppy-introduction": "How old is your puppy? What sounds or tools are new?",
    "nail-trim": "How does your dog feel about having their paws held?",
  };
  function updateHint() {
    prompt.textContent = hints[service.value] || "";
    prompt.hidden = !prompt.textContent;
    selected.hidden = !service.value;
    selected.textContent = service.selectedOptions[0].text + " ↓";
  }
  service.setAttribute("aria-describedby", "gm-prompt");
  service.addEventListener("change", updateHint);
  service.form.addEventListener("reset", () => queueMicrotask(updateHint));
  window.addEventListener("pageshow", updateHint);
  updateHint();
}
