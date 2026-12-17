(() => {
  const header = document.querySelector("header"),
    mobile = header.querySelector(".menu");
  const groups = [...header.querySelectorAll(".trigger")];
  const narrow = matchMedia("(max-width:740px)");
  let active, leave;
  function openGroup(button) {
    clearTimeout(leave);
    active = button;
    groups.forEach((b) => {
      b.setAttribute("aria-expanded", b === button);
      b.nextElementSibling.hidden = b !== button;
    });
  }
  function mobileMenu(open) {
    mobile.setAttribute("aria-expanded", open);
    mobile.textContent = open ? "Close ×" : "Menu +";
    if (!open) openGroup(null);
  }
  mobile.onclick = () =>
    mobileMenu(mobile.getAttribute("aria-expanded") !== "true");
  groups.forEach((button, index) => {
    const branch = button.parentElement;
    let hover;
    branch.onpointerenter = (e) => {
      clearTimeout(leave);
      if (e.pointerType === "mouse" && !narrow.matches && active !== button)
        hover = setTimeout(() => {
          openGroup(button);
          branch.dataset.hover = "1";
        }, 160);
    };
    branch.onpointerleave = () => {
      clearTimeout(hover);
      delete branch.dataset.hover;
      if (!narrow.matches && !branch.querySelector(":focus-visible"))
        leave = setTimeout(() => openGroup(null), 230);
    };
    button.onclick = (e) => {
      clearTimeout(hover);
      if (branch.dataset.hover && e.detail && active === button) {
        delete branch.dataset.hover;
        return;
      }
      openGroup(active === button ? null : button);
    };
    branch.onkeydown = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        openGroup(button);
        const links = [...branch.querySelectorAll("a")].filter(
            (a) => a.getClientRects().length,
          ),
          i = links.indexOf(document.activeElement);
        links[
          i < 0
            ? e.key === "ArrowDown"
              ? 0
              : links.length - 1
            : (i + (e.key === "ArrowDown" ? 1 : -1) + links.length) %
              links.length
        ].focus();
      }
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const b =
          groups[
            (index + (e.key === "ArrowRight" ? 1 : -1) + groups.length) %
              groups.length
          ];
        b.focus();
        openGroup(b);
      }
    };
  });
  function away(e) {
    if (!header.contains(e.target)) mobileMenu(false);
    else if (
      e.type === "focusin" &&
      active &&
      !active.parentElement.contains(e.target)
    )
      openGroup(null);
  }
  document.addEventListener("pointerdown", away);
  document.addEventListener("focusin", away);
  document.addEventListener("keydown", (e) => {
    if (
      e.key !== "Escape" ||
      e.defaultPrevented ||
      document.querySelector("dialog").open
    )
      return;
    if (active) {
      active.focus();
      openGroup(null);
    } else if (mobile.getAttribute("aria-expanded") === "true") {
      mobileMenu(false);
      mobile.focus();
    } else if (document.body.classList.contains("clean-mode"))
      document.querySelector(".clean").click();
    else if (parent !== window)
      parent.postMessage({ type: "undertow-close" }, "*");
  });
  narrow.onchange = () => mobileMenu(false);
  const pins = document.querySelectorAll(".pin");
  pins.forEach(
    (pin, i) =>
      (pin.onclick = () => {
        pins.forEach((p, n) => p.setAttribute("aria-pressed", n === i));
        document
          .querySelectorAll(".site-notes article")
          .forEach((a, n) => (a.hidden = n !== i));
      }),
  );
  const picks = [...document.querySelectorAll(".chooser")];
  const plan = document.getElementById("carry");
  function configure() {
    const values = new URLSearchParams();
    for (const pick of picks)
      values.set(
        pick.dataset.key,
        pick.querySelector("[aria-pressed=true]").dataset.value,
      );
    const id = values.get("film"),
      format = values.get("format");
    plan.href = "contact.html?" + values;
    document
      .querySelectorAll(".aperture video")
      .forEach((v) => (v.hidden = v.dataset.src !== id));
    document.querySelector(".ticket").dataset.format = format;
    document.querySelector(".ticket-head span").textContent =
      document.querySelector(
        "[data-key=format] [aria-pressed=true] small",
      ).textContent;
    document.querySelector(".ticket-foot p").textContent =
      document.querySelector(
        "[data-key=format] [aria-pressed=true]",
      ).dataset.note;
  }
  if (plan) configure();
  picks.forEach((pick) => {
    pick.ontoggle = () => {
      if (pick.open)
        picks.forEach((p) => {
          if (p !== pick) p.open = false;
        });
    };
    pick.querySelectorAll("button").forEach(
      (b) =>
        (b.onclick = () => {
          pick
            .querySelectorAll("button")
            .forEach((el) => el.setAttribute("aria-pressed", el === b));
          pick.querySelector("strong").textContent =
            b.querySelector("span").textContent;
          pick.open = false;
          pick.querySelector("summary").focus({ preventScroll: true });
          configure();
        }),
    );
    pick.onkeydown = (e) => {
      if (e.key === "Escape" && pick.open) {
        e.stopPropagation();
        pick.open = false;
        pick.querySelector("summary").focus();
      }
    };
  });
  const clean = document.querySelector(".clean");
  if (clean)
    clean.onclick = () => {
      const hide = document.body.classList.toggle("clean-mode");
      clean.setAttribute("aria-pressed", hide);
      clean.textContent = hide ? "Show controls" : "Hide controls";
    };
})();
