(() => {
  const find = (selector) => document.querySelector(selector);
  const choices = {
    type: {
      0: {
        title: "Short documentary",
        note: "Character-led",
        film: "loam",
        prep: 2,
        shoot: 2,
        crew: 3,
        edit: 5,
      },
      1: {
        title: "Brand campaign",
        note: "Product or launch",
        film: "salt",
        prep: 3,
        shoot: 2,
        crew: 5,
        edit: 4,
      },
      2: {
        title: "Post-production",
        note: "Existing footage",
        film: "breath",
        prep: 1,
        shoot: 0,
        crew: 2,
        edit: 4,
      },
      3: {
        title: "Still exploring",
        note: "Short test film",
        film: "beacon",
        prep: 1,
        shoot: 1,
        crew: 2,
        edit: 2,
      },
    },
    film: {
      salt: {
        title: "Salt Line",
        note: "Breakwater",
        scene:
          "Stay on shore for the paddle out. Move into the water for the break.",
        extra: 1,
      },
      drift: {
        title: "Cold Front",
        note: "Ridgeline",
        scene:
          "Follow the tracks uphill first. Save the widest frame for the descent.",
        extra: 1,
        scout: 1,
      },
      loam: {
        title: "Loam",
        note: "Timber",
        scene:
          "Start with the rider’s hands. Let the turns tell the rest of the story.",
      },
      breath: {
        title: "Held Breath",
        note: "Open water",
        scene:
          "Shoot up into the light. Hold the frame until the diver breaks the surface.",
        extra: 2,
        scout: 1,
      },
      mesa: {
        title: "Red Shift",
        note: "Red rock",
        scene:
          "Begin on the chalked fingers. Pull back to reveal the size of the climb.",
        extra: 1,
        scout: 1,
      },
      beacon: {
        title: "Afterglow",
        note: "Headland",
        scene:
          "Walk the shore in the afternoon. Keep the final frame for the last light.",
      },
    },
    format: {
      wide: { title: "Cinema", note: "2.39:1" },
      landscape: { title: "Landscape", note: "16:9" },
      portrait: { title: "Vertical", note: "9:16" },
    },
    look: {
      amber: {
        title: "Last light",
        colors: "#2e3339,#8a593c,#ed9956,#ffe8af",
        filter: "sepia(.78) saturate(1.78) contrast(1.14)",
        tint: "#ff692220",
      },
      blue: {
        title: "Blue hour",
        colors: "#0d2c46,#285776,#57aab5,#caf4f0",
        filter: "sepia(.56) hue-rotate(145deg) saturate(1.9) contrast(1.2)",
        tint: "#17518730",
      },
      silver: {
        title: "Silver print",
        colors: "#161717,#535456,#acaeb1,#f7f6f3",
        filter: "grayscale(1) contrast(1.33) brightness(1.13)",
        tint: "#fff1",
      },
      rose: {
        title: "Otherworld",
        colors: "#382149,#794561,#d58591,#ffd6a8",
        filter: "sepia(.53) hue-rotate(278deg) saturate(1.8) contrast(1.17)",
        tint: "#ff80532b",
      },
    },
    release: {
      single: { title: "One film", note: "1 master", edit: 0, count: 1 },
      social: {
        title: "Social set",
        note: "Master + 2 clips",
        edit: 1,
        count: 3,
      },
      full: {
        title: "Full rollout",
        note: "Master + 5 clips",
        edit: 3,
        count: 6,
      },
    },
  };
  // Only the five public, predefined production choices travel between pages.
  const query = new URLSearchParams(location.search);
  const state = {};
  for (const [key, options] of Object.entries(choices)) {
    const id = query.get(key);
    state[key] = Object.hasOwn(options, id) ? id : Object.keys(options)[0];
  }
  if (!Object.hasOwn(choices.film, query.get("film")))
    state.film = choices.type[state.type].film;
  const route = (page) => page + ".html?" + new URLSearchParams({ ...state, v: "9" });

  if (find(".lab-room")) {
    const button = find('.lab-choices [data-stock="' + state.look + '"]');
    if (button.getAttribute("aria-pressed") !== "true") button.click();
    const update = () => {
      state.look = find(".lab-room").dataset.stock;
      find(".apply-look").href = route("plan");
    };
    find(".lab-choices").addEventListener("click", update);
    update();
    return;
  }

  function estimate() {
    const type = choices.type[state.type];
    const film = choices.film[state.film];
    const release = choices.release[state.release];
    const prep = type.prep + (type.shoot && film.scout ? 1 : 0);
    const crew = type.crew + (type.shoot ? film.extra || 0 : 0);
    const edit = type.edit + release.edit;
    const total = prep + type.shoot + edit;
    const master = ["2–3 min", "60 sec", "90 sec", "30 sec"][state.type];
    const extras = {
      single: "",
      social: " + a 15 sec vertical story and a 6 sec square teaser",
      full: " + two 30 sec trailers and three 15 sec vertical clips",
    };
    return {
      crew,
      prep,
      shoot: type.shoot,
      edit,
      total,
      count: release.count,
      delivery: master + " master" + extras[state.release],
      schedule: prep + " prep · " + type.shoot + " shoot · " + edit + " edit",
    };
  }
  if (find(".planner")) {
    const ticket = find(".ticket");
    const picks = find("#project-picks");
    for (const [key, label] of [
      ["type", "01 / Project"],
      ["film", "02 / Reference film"],
      ["format", "03 / Frame"],
    ]) {
      const buttons = Object.entries(choices[key])
        .map(
          ([id, option]) =>
            '<button type="button" data-value="' +
            id +
            '"><span>' +
            option.title +
            "</span><small>" +
            option.note +
            "</small></button>",
        )
        .join("");
      picks.insertAdjacentHTML(
        "beforeend",
        '<details class="chooser" data-key="' +
          key +
          '"><summary><small>' +
          label +
          "</small><strong></strong></summary><div>" +
          buttons +
          "</div></details>",
      );
    }
    for (const [key, target] of [
      ["look", ".grade-select"],
      ["release", ".editions"],
    ]) {
      find(target).innerHTML = Object.entries(choices[key])
        .map(
          ([id, option]) =>
            '<label><input type="radio" name="' +
            key +
            '" value="' +
            id +
            '"><span>' +
            (option.colors
              ? '<i style="--palette:' + option.colors + '"></i>'
              : "") +
            option.title +
            (option.note ? "<small>" + option.note + "</small>" : "") +
            "</span></label>",
        )
        .join("");
    }

    function refresh() {
      const film = choices.film[state.film],
        format = choices.format[state.format];
      const look = choices.look[state.look],
        plan = estimate();
      for (const detail of picks.children) {
        const key = detail.dataset.key;
        detail.querySelector("strong").textContent =
          choices[key][state[key]].title;
        for (const button of detail.querySelectorAll("button")) {
          button.setAttribute(
            "aria-pressed",
            button.dataset.value === state[key],
          );
          if (key === "film")
            button.classList.toggle(
              "suggested",
              button.dataset.value === choices.type[state.type].film,
            );
        }
      }
      for (const input of document.querySelectorAll(".presets input"))
        input.checked = state[input.name] === input.value;
      for (const video of ticket.querySelectorAll("video"))
        video.hidden = video.dataset.src !== state.film;
      ticket.dataset.format = state.format;
      ticket.style.setProperty("--treatment", look.filter);
      ticket.style.setProperty("--tint", look.tint);
      find(".ticket-head span").textContent = format.note;
      find("#film-name").textContent = film.title;
      find("#film-place").textContent = film.note;
      find("#film-look").textContent = look.title;
      find("#direction").textContent = plan.shoot
        ? film.scene
        : "Use " +
          film.title +
          " as a cutting reference. We’ll start with a review of your existing footage.";
      find("#estimate").innerHTML =
        "<dl>" +
        [
          ["Crew", plan.crew],
          ["Shoot days", plan.shoot],
          ["Cuts", plan.count],
          ["Total days", plan.total],
        ]
          .map(
            ([label, n]) =>
              "<div><dt>" + label + "</dt><dd>" + n + "</dd></div>",
          )
          .join("") +
        '</dl><div class="day-strip" aria-hidden="true" style="grid-template-columns:' +
        plan.prep +
        "fr " +
        plan.shoot +
        "fr " +
        plan.edit +
        'fr"><i></i><i></i><i></i></div><small>' +
        plan.schedule +
        "</small><p>" +
        plan.delivery +
        "</p>";
      find(".lab-jump").href = route("lab");
      for (const link of document.querySelectorAll(
        '#carry,footer a[href^="contact.html"],header a[href^="contact.html"]',
      ))
        link.href = route("contact");
    }
    for (const detail of picks.children) {
      const key = detail.dataset.key;
      const restore = () => {
        detail.open = false;
        detail.querySelector("summary").focus({ preventScroll: true });
      };
      detail.ontoggle = () => {
        if (detail.open)
          for (const other of picks.children)
            if (other !== detail) other.open = false;
      };
      detail.onkeydown = (e) => {
        if (e.key === "Escape" && detail.open) {
          e.stopPropagation();
          restore();
        }
      };
      for (const button of detail.querySelectorAll("button"))
        button.onclick = () => {
          const suggested = state.film === choices.type[state.type].film;
          state[key] = button.dataset.value;
          if (key === "type" && suggested)
            state.film = choices.type[state.type].film;
          restore();
          refresh();
        };
    }
    find(".presets").onchange = (e) => {
      state[e.target.name] = e.target.value;
      refresh();
    };
    refresh();
    return;
  }

  const form = find(".brief form"),
    summary = find("#summary");
  const fields = {
    type: find("#project"),
    film: find("#reference"),
    format: find("#format"),
    look: find("#look"),
    release: find("#release"),
  };
  function fieldsSummary() {
    const plan = estimate();
    find("#picked").textContent = Object.keys(fields)
      .slice(1)
      .map((key) => choices[key][state[key]].title)
      .join(" · ");
    const short = find("#timing").selectedIndex === 1 && plan.total > 10;
    find("#scale").textContent =
      plan.total +
      " working days · " +
      plan.crew +
      " crew · " +
      plan.delivery +
      (short ? " Allow more than two weeks for this scope." : "");
    find("#to-plan").href = route("plan");
  }
  for (const [key, select] of Object.entries(fields)) {
    for (const [id, option] of Object.entries(choices[key]))
      select.add(
        new Option(
          option.title +
            (option.note && key !== "type" ? " · " + option.note : ""),
          id,
        ),
      );
    select.value = state[key];
    select.onchange = () => {
      state[key] = select.value;
      fieldsSummary();
    };
  }
  find("#timing").onchange = fieldsSummary;
  fieldsSummary();
  const idea = find("#idea");
  idea.oninput = () =>
    idea.setCustomValidity(
      idea.value.trim() ? "" : "Describe the idea in a few words.",
    );
  form.onsubmit = (e) => {
    e.preventDefault();
    const plan = estimate();
    const lines = [
      [
        "Contact",
        find("#client").value.trim() + " · " + find("#email").value.trim(),
      ],
      [
        "Project",
        choices.type[state.type].title + " · " + find("#timing").value,
      ],
      ["Idea and audience", idea.value.trim()],
      [
        "Reference",
        fields.film.selectedOptions[0].textContent +
          " · " +
          choices.look[state.look].title,
      ],
      [
        "Delivery",
        fields.format.selectedOptions[0].textContent + " · " + plan.delivery,
      ],
      [
        "Estimate",
        plan.crew +
          " crew · " +
          plan.total +
          " working days (" +
          plan.schedule +
          ")",
      ],
    ];
    const list = summary.querySelector("dl");
    list.replaceChildren();
    for (const [label, value] of lines) {
      const term = document.createElement("dt"),
        description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      list.append(term, description);
    }
    form.hidden = true;
    summary.hidden = false;
    summary.focus();
  };
  find("form button").disabled = false;
  find("#copy").onclick = async () => {
    const copy = find("#copy-text");
    const content =
      "Undertow / Sample production brief\n\n" +
      summary.querySelector("dl").innerText;
    try {
      await navigator.clipboard.writeText(content);
      find("#feedback").textContent = "Brief copied.";
    } catch {
      copy.hidden = false;
      copy.value = content;
      copy.select();
      find("#feedback").textContent = "Copy the selected text.";
    }
  };
  find("#edit").onclick = () => {
    summary.hidden = true;
    summary.querySelector("dl").replaceChildren();
    find("#feedback").textContent = "";
    find("#copy-text").hidden = true;
    find("#copy-text").value = "";
    form.hidden = false;
    find("#client").focus();
  };
  find("#clear").onclick = () => {
    form.reset();
    for (const [key, field] of Object.entries(fields)) state[key] = field.value;
    find(".production").open = false;
    fieldsSummary();
    find("#edit").click();
  };
})();
