// Both projection rooms use the playback policy and lazy sources in motion.js.
{
  const films = [...document.querySelectorAll(".feature")];
  const slides = [...document.querySelectorAll(".slide")];
  const tracks = [...document.querySelectorAll(".tracks button")];
  const orbit = $(".orbit"), seek = $(".orbit input");
  const elapsed = $(".elapsed"), length = $(".length");
  const ink = $("#film-ink"), sun = $(".sunrise");
  let current = 0, frame, pendingTime;
  let reduceMotion = reduced.matches;
  const clock = (s) => "00:" + String(Math.floor(s)).padStart(2, "0");

  // The playhead and the painted sun share a clock, even when scrubbing.
  function paint(time) {
    const duration = Number(seek.max);
    const p = Math.min(1, time / duration);
    const altitude = 4 * p * (1 - p);
    orbit.style.setProperty("--at", 100 * p + "%");
    orbit.style.setProperty("--y", 32 - 20 * altitude + "px");
    if (seek.valueAsNumber !== Math.round(time * 10) / 10) seek.value = time;
    if (elapsed.textContent !== clock(time)) elapsed.textContent = clock(time);
    const label = Math.floor(time) + " of " + Math.round(duration) + " seconds";
    if (seek.getAttribute("aria-valuetext") !== label) seek.setAttribute("aria-valuetext", label);
    if (ink) {
      const phase = reduceMotion ? 0.5 : p;
      ink.setAttribute("gradientTransform", `translate(${-900 * phase} ${-170 * phase})`);
      sun.setAttribute("transform", `translate(0 ${reduceMotion ? 0 : 36 * (1 - altitude)})`);
    }
  }

  function sync() {
    cancelAnimationFrame(frame);
    const film = films[current];
    paint(pendingTime ?? film.currentTime);
    if (!film.paused && !film.ended && !document.hidden)
      frame = requestAnimationFrame(sync);
  }

  function setDuration() {
    const duration = films[current].duration || Number(slides[current].dataset.length);
    seek.max = duration;
    length.textContent = clock(Math.round(duration));
    seek.setAttribute("aria-label", "Seek " + slides[current].querySelector(".play").dataset.title);
  }

  function show(i) {
    const focused = slides[current].contains(document.activeElement);
    delete films[current].dataset.seeking;
    pendingTime = undefined;
    current = (i + films.length) % films.length;
    films.forEach((v, n) => {
      v.dataset.current = String(n === current);
      slides[n].hidden = n !== current;
      tracks[n].setAttribute("aria-pressed", n === current);
    });
    if (focused) tracks[current].focus({ preventScroll: true });
    const film = films[current];
    document.body.dataset.world = film.dataset.src;
    if (film.readyState) film.currentTime = 0;
    setDuration();
    animate();
    sync();
  }
  tracks.forEach((button, i) => (button.onclick = () => show(i)));
  document.querySelectorAll("[data-step]").forEach((button) => {
    button.onclick = () => show(current + Number(button.dataset.step));
  });

  seek.oninput = () => {
    const film = films[current];
    film.dataset.seeking = "true";
    film.pause();
    const t = seek.valueAsNumber;
    if (film.readyState) film.currentTime = t;
    else {
      pendingTime = t;
      film.preload = "auto";
      loadFilm(film);
    }
    paint(t);
  };
  seek.onchange = seek.onblur = seek.onpointercancel = () => {
    if (!films[current].dataset.seeking) return;
    delete films[current].dataset.seeking;
    animate();
  };

  films.forEach((v, i) => {
    v.onloadedmetadata = () => {
      if (current !== i) return;
      setDuration();
      if (pendingTime != null) {
        v.currentTime = pendingTime;
        pendingTime = undefined;
      }
      sync();
    };
    v.onplaying = v.onpause = v.onseeked = () => {
      if (current === i) sync();
    };
    v.onended = () => {
      if (i === current && playing && !v.dataset.seeking) show(i + 1);
    };
    v.ontimeupdate = () => {
      if (current !== i) return;
      if (i === 0) {
        const t = v.currentTime - 4;
        v.style.objectPosition = (t >= 0 && t < 4.5 ? 66 - 5.6 * t : 50) + "% center";
      }
      if (playing && v.duration - v.currentTime < 2) {
        const next = films[(i + 1) % films.length];
        if (next.preload !== "auto") {
          next.preload = "auto";
          loadFilm(next);
        }
      }
    };
  });
  // Keep a single motion switch accessible beside the other films below the fold.
  const keys = $(".transport-keys");
  const dock = () => keys.lastElementChild.before(pause);
  dock();
  if (ink) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) dock();
      else $("main").before(pause);
    }).observe(keys);
  }
  reduced.addEventListener("change", (event) => {
    reduceMotion = event.matches;
    sync();
  });
  setDuration();
  sync();
}
