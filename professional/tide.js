// A moving woodcut. Lines share a swell, with progressively displaced crests.
(() => {
  const sea = document.querySelectorAll(".swell");
  const moving = new Set();
  const tau = 2 * Math.PI;
  let frame = 0,
    previous = 0,
    clock = 0;
  function draw(c) {
    const { ctx, w, h, kind } = c.field;
    const main = kind === "stage",
      paper = kind === "intro",
      foot = kind === "footer";
    const t = clock,
      rows = main ? 33 : 52,
      segments = Math.min(220, Math.ceil(w / 6));
    const film = document.querySelector('.feature[data-current="true"]');
    const position = film?.currentTime / film?.duration || 0;
    const advance = c.field.x ?? position;
    const ink = paper ? "17,67,63" : foot ? "73,29,16" : "247,239,211";
    ctx.clearRect(0, 0, w, h);
    const sun = ctx.createLinearGradient(0, 0, w, 0);
    sun.addColorStop(0, "rgba(" + ink + ",.26)");
    const center = 0.12 + 0.76 * advance;
    sun.addColorStop(center - 0.105, "rgba(" + ink + ",.52)");
    sun.addColorStop(center, "#ff6834");
    sun.addColorStop(center + 0.105, "rgba(" + ink + ",.52)");
    sun.addColorStop(1, "rgba(" + ink + ",.26)");
    ctx.strokeStyle = sun;
    for (let j = 0; j < rows; j++) {
      const z = j / rows,
        phase = z * 5.2 + t * 0.52,
        depth = 0.38 + z * 0.62;
      ctx.beginPath();
      ctx.lineWidth = j % 8 === 0 ? 1.1 : 0.65;
      ctx.globalAlpha =
        (main ? 0.84 : paper ? 0.46 : 0.67) *
        Math.sin(Math.PI * (0.035 + z * 0.94)) ** 0.65;
      for (let i = 0; i <= segments; i++) {
        const x = i / segments;
        const swell =
          Math.sin(x * tau * 1.6 + phase) * 0.045 +
          Math.cos(x * tau * 3.3 - z * 6 + t * 0.48) * 0.027;
        const cross =
          Math.sin(x * 48 + z * 3 - t * 0.75) * 0.008 +
          Math.sin(x * 127 + t + z * 4) * 0.003;
        const d = x - center;
        const ripple =
          Math.exp(-62 * d * d) * Math.cos(d * 27 + z * 4 - t * 0.74) * 0.085;
        const crest =
          Math.exp(
            -((x - 0.22 + 0.078 * Math.sin(z * 3 + t * 0.2)) ** 2) * 48,
          ) * 0.19;
        const y =
          0.19 + 0.67 * z + depth * (swell + cross + ripple) - crest * (1 - z);
        ctx.lineTo(x * w, y * h);
      }
      ctx.stroke();
    }
  }
  function tick(now) {
    frame = 0;
    if (
      !moving.size ||
      document.hidden ||
      document.body.classList.contains("still")
    )
      return;
    if (now - previous > 40) {
      clock += Math.min(0.08, (now - previous) * 0.001);
      previous = now;
      moving.forEach(draw);
    }
    frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  const onScreen = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) moving.add(e.target);
      else moving.delete(e.target);
    }
    wake();
  });
  const resize = new ResizeObserver((entries) => {
    for (const { target: c, contentRect: r } of entries) {
      const scale = Math.min(1.6, devicePixelRatio);
      c.width = Math.round(r.width * scale);
      c.height = Math.round(r.height * scale);
      const ctx = c.getContext("2d");
      ctx.scale(scale, scale);
      c.field = {
        w: r.width,
        h: r.height,
        ctx,
        kind: c.parentElement.classList[0] || "footer",
      };
      draw(c);
    }
  });
  for (const c of sea) {
    resize.observe(c);
    onScreen.observe(c);
    const host = c.parentElement;
    host.onpointermove = (e) => {
      if (c.field && e.pointerType === "mouse")
        c.field.x = e.clientX / innerWidth;
    };
    host.onpointerleave = () => {
      if (c.field) c.field.x = null;
    };
  }
  new MutationObserver(wake).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
  document.addEventListener("visibilitychange", wake);
})();
