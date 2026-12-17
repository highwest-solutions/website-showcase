const $ = (s) => document.querySelector(s);
const dialog = $("dialog"),
  player = $("dialog video");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const pause = $(".pause");
const features = [...document.querySelectorAll(".feature")];
const backgrounds = [...document.querySelectorAll(".ambient,.feature")];
const visible = new Set();
let playing = !reduced.matches,
  blocked = false,
  index = 0;
pause.hidden = false;

// Keep both codecs available. Only attach deferred sources for a film
// entering the viewport or the one next in the projection queue.
function loadFilm(v) {
  let changed = false;
  for (const source of v.querySelectorAll("source")) {
    if (source.dataset.file && !source.hasAttribute("src")) {
      source.src = source.dataset.file;
      changed = true;
    }
    if (source.media && !matchMedia(source.media).matches) changed = true;
    source.removeAttribute("media");
  }
  if (changed) v.load();
}
function animate() {
  const run = playing && !blocked;
  pause.textContent = run ? "Ⅱ" : "▶ Play films";
  pause.setAttribute("aria-label", run ? "Pause motion" : "Resume motion");
  document.body.classList.toggle("still", !run);
  for (const v of backgrounds) {
    if (
      !run ||
      document.hidden ||
      dialog.open ||
      !visible.has(v) ||
      v.dataset.current === "false" ||
      v.dataset.seeking
    ) {
      v.autoplay = false;
      v.pause();
      continue;
    }
    if (!v.paused) continue;
    loadFilm(v);
    v.autoplay = true;
    v.play().catch((error) => {
      if (error.name === "NotAllowedError" && playing && !blocked) {
        blocked = true;
        animate();
      }
    });
  }
}
const observer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting && e.intersectionRatio > 0) visible.add(e.target);
      else visible.delete(e.target);
    }
    animate();
  },
  { threshold: 0.001 },
);
for (const v of backgrounds) {
  v.defaultMuted = v.muted = v.playsInline = true;
  if (v.classList.contains("feature")) v.loop = false;
  const box = v.getBoundingClientRect();
  if (box.height && box.bottom > 0 && box.top < innerHeight) visible.add(v);
  observer.observe(v);
}
pause.onclick = () => {
  playing = blocked || !playing;
  blocked = false;
  animate();
};
reduced.onchange = () => {
  playing = !reduced.matches;
  blocked = false;
  animate();
};
// Some browsers allow playback only after a gesture.
document.addEventListener("click", (e) => {
  if (blocked && !e.target.closest(".pause")) {
    blocked = false;
    animate();
  }
});
document.addEventListener("visibilitychange", animate);
window.addEventListener("pageshow", animate);
if (features.length) {
  const dial = $(".datum");
  const format = (t) => "00:" + String(Math.floor(t || 0)).padStart(2, "0");
  const slides = [...document.querySelectorAll(".slide")],
    tracks = [...document.querySelectorAll(".tracks button")];
  function show(i) {
    index = (i + slides.length) % slides.length;
    features.forEach((v, n) => {
      v.dataset.current = String(n === index);
      slides[n].hidden = n !== index;
      tracks[n].setAttribute("aria-pressed", n === index);
      if (n === index && v.readyState) v.currentTime = 0;
    });
    document.body.dataset.world = features[index].dataset.src;
    dial.lastElementChild.textContent =
      slides[index].querySelector(".play small").textContent;
    dial.firstElementChild.textContent = "00:00";
    dial.style.setProperty("--progress", 0);
    animate();
  }
  tracks.forEach((t, i) => (t.onclick = () => show(i)));
  document
    .querySelectorAll("[data-step]")
    .forEach((b) => (b.onclick = () => show(index + Number(b.dataset.step))));
  features.forEach((v, i) => {
    v.onended = () => {
      if (index === i && playing) show(i + 1);
    };
    v.ontimeupdate = () => {
      if (i === index) {
        dial.firstElementChild.textContent = format(v.currentTime);
        dial.style.setProperty("--progress", v.currentTime / v.duration || 0);
      }
      tracks[i].style.setProperty(
        "--progress",
        v.currentTime / v.duration || 0,
      );
      if (i === 0) {
        const t = Math.max(0, v.currentTime - 4);
        v.style.objectPosition =
          (v.currentTime < 4 ? 50 : t < 4.5 ? 66 - 5.6 * t : 50) + "% center";
      }
      if (i === index && playing && v.duration - v.currentTime < 2) {
        const next = features[(i + 1) % features.length];
        if (next.preload !== "auto") {
          next.preload = "auto";
          loadFilm(next);
        }
      }
    };
  });
}
animate();

const shots = {
  salt: [
    [0, "Shore"],
    [4, "Paddle"],
    [9, "Break"],
  ],
  drift: [
    [0, "Traverse"],
    [4, "Ascent"],
    [8, "Descent"],
  ],
  loam: [
    [0, "Approach"],
    [4, "Bank"],
    [8, "Exit"],
  ],
  breath: [
    [0, "Light"],
    [4, "Dive"],
    [9, "Surface"],
  ],
  mesa: [
    [0, "Road"],
    [4, "Hold"],
    [8, "Ridge"],
  ],
  beacon: [
    [0, "Glare"],
    [4, "Headland"],
    [8, "Lighthouse"],
  ],
  reel: [
    [0, "Opening"],
    [8, "Movement"],
    [16, "Final cuts"],
  ],
};
document.querySelectorAll("[data-film]").forEach(
  (b) =>
    (b.onclick = () => {
      $("#filmTitle").textContent = b.dataset.title;
      player.replaceChildren(
        ...["mp4", "webm"].map((ext) => {
          const source = document.createElement("source");
          source.src = "media/" + b.dataset.film + "." + ext;
          source.type = "video/" + ext;
          return source;
        }),
      );
      player.load();
      $(".chapters").replaceChildren(
        ...shots[b.dataset.film].map(([time, name]) => {
          const button = document.createElement("button");
          button.textContent =
            "00:" + String(time).padStart(2, "0") + "  " + name;
          button.onclick = () => {
            player.currentTime = time;
            player.play().catch(()=>{});
          };
          return button;
        }),
      );
      player.ontimeupdate = () => {
        const current = shots[b.dataset.film].findLastIndex(
          ([time]) => time <= player.currentTime,
        );
        [...$(".chapters").children].forEach((el, i) =>
          el.setAttribute("aria-current", i === current),
        );
      };
      const start = b.dataset.chapter
        ? shots[b.dataset.film][b.dataset.chapter][0]
        : 0;
      player.onloadedmetadata = () => {
        if (start) player.currentTime = start;
      };
      dialog.showModal();
      animate();
      player.play().catch(() => {});
    }),
);
$("dialog button").onclick = () => dialog.close();
dialog.onclose = () => {
  player.pause();
  player.onloadedmetadata = null;
  player.replaceChildren();
  player.load();
  animate();
};
const strip = $(".strip input");
if (strip) {
  const roll = $(".monitor video");
  const position = (t) => {
    const seconds = Math.floor(t);
    const frames = Math.floor((t - seconds) * 24);
    $(".monitor output").textContent =
      "00:" +
      String(seconds).padStart(2, "0") +
      ":" +
      String(frames).padStart(2, "0");
    $(".strip").style.setProperty("--at", (100 * t) / 24 + "%");
  };
  roll.ontimeupdate = () => {
    if (!roll.dataset.seeking) {
      strip.value = roll.currentTime;
      position(roll.currentTime);
    }
  };
  strip.oninput = () => {
    roll.dataset.seeking = "true";
    roll.pause();
    loadFilm(roll);
    roll.currentTime = strip.valueAsNumber;
    position(strip.valueAsNumber);
  };
  strip.onchange =
    strip.onblur =
    strip.onpointercancel =
      () => {
        delete roll.dataset.seeking;
        animate();
      };
}
const range = $(".compare input");
if (range)
  range.oninput = () =>
    range.parentElement.style.setProperty("--pos", range.value + "%");
const form = $("form");
if (form) {
  const summary = $("#summary"),
    params = new URLSearchParams(location.search);
  const type = params.get("type");
  if (type && /^[0-3]$/.test(type))
    form.querySelector("select").selectedIndex = Number(type);
  for (const [key, select] of [
    ["film", $("#reference")],
    ["format", $("#format")],
  ]) {
    const value = params.get(key);
    if ([...select.options].some((o) => o.value === value))
      select.value = value;
  }
  form.onsubmit = (e) => {
    e.preventDefault();
    $("#summary p").textContent = [...form.querySelectorAll("label")]
      .map((l) => {
        const field = l.lastElementChild;
        return (
          l.firstChild.textContent +
          " — " +
          (field.selectedOptions?.[0]?.textContent || field.value)
        );
      })
      .join("\n\n");
    form.hidden = true;
    summary.hidden = false;
    summary.focus();
  };
  $("form button").disabled = false;
  $("#edit").onclick = () => {
    summary.hidden = true;
    form.hidden = false;
    form.elements[0].focus();
  };
  $("#clear").onclick = () => {
    form.reset();
    $("#summary p").textContent = "";
    $("#edit").click();
  };
}
if (parent !== window) {
  document.addEventListener("click", (e) => {
    if (e.target.closest('a[href^="../index.html#websites"]')) {
      e.preventDefault();
      parent.postMessage({ type: "undertow-close" }, "*");
    }
  });
}
if (!reduced.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) =>
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      observer.unobserve(target);
      if (playing && !reduced.matches)
        target.animate(
          [
            { transform: "translateY(14px)", opacity: 0.65 },
            { transform: "none", opacity: 1 },
          ],
          { duration: 550, easing: "ease-out" },
        );
    }),
  );
  document
    .querySelectorAll(".tile,.steps article,.diagram,.folio")
    .forEach((el) => observer.observe(el));
}

const points = [...document.querySelectorAll(".diagram button")];
const services = [...document.querySelectorAll(".scope details")];
function openService(index) {
  services.forEach((section, i) => {
    section.open = i === index;
    points[i].setAttribute("aria-pressed", section.open);
  });
}
points.forEach((point, i) => {
  point.onclick = () => {
    openService(i);
    if (matchMedia("(max-width:740px)").matches)
      services[i].scrollIntoView({ block: "nearest" });
  };
  services[i].ontoggle = () => {
    if (services[i].open) openService(i);
    else point.setAttribute("aria-pressed", "false");
  };
});
