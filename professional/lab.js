(() => {
  const room = document.querySelector(".lab-room");
  if (!room) return;
  const drawer = room.querySelector(".lab-drawer");
  const trigger = drawer.querySelector("summary");
  const looks = [...drawer.querySelectorAll("button")];
  function close() {
    drawer.open = false;
    trigger.focus({ preventScroll: true });
  }
  looks.forEach((button, index) => {
    button.onclick = () => {
      room.dataset.stock = button.dataset.stock;
      trigger.querySelector("strong").textContent =
        button.querySelector("span + span").textContent;
      room.querySelector(".lab-note").textContent = button.dataset.note;
      looks.forEach((option) =>
        option.setAttribute("aria-pressed", option === button),
      );
      close();
    };
    button.onkeydown = (e) => {
      if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
      e.preventDefault();
      const next = index + (e.key === "ArrowDown" ? 1 : -1);
      looks[(next + looks.length) % looks.length].focus();
    };
  });
  drawer.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.open) {
      e.stopPropagation();
      e.preventDefault();
      close();
    }
  });
  for (const type of ["click", "focusin"]) {
    document.addEventListener(type, (e) => {
      if (drawer.open && !drawer.contains(e.target)) drawer.open = false;
    });
  }
  const slider = room.querySelector("input");
  function wipe() {
    slider.parentElement.style.setProperty("--wipe", slider.value + "%");
    slider.setAttribute(
      "aria-valuetext",
      slider.value + "% original, " + (100 - slider.valueAsNumber) + "% graded",
    );
  }
  slider.oninput = wipe;
  wipe();
})();
