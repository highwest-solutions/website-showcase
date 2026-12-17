(() => {
  const film = document.querySelector("#film video");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false, paused = false;
  function playback() {
    if (!visible || document.hidden || reduced.matches) film.pause();
    else if (!paused) film.play().catch(() => {});
  }
  film.onpause = () => { if (visible && !document.hidden && !reduced.matches) paused = true; };
  film.onplay = () => { paused = false; };
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    playback();
  }).observe(film);
  document.addEventListener("visibilitychange", playback);
  reduced.addEventListener("change", playback);
})();
