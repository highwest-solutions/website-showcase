// Only navigation identifiers cross the frame boundary. Inquiry values never do.
if (window.parent !== window) {
  const pages = {
    "index.html": "Home",
    "services.html": "Services",
    "work.html": "Our Work",
    "about.html": "About",
    "contact.html": "Contact",
  };
  const services = new Set(["bath-brush","full-groom","tidy-up","de-shedding","puppy-introduction","nail-trim"]);
  const sections = new Set([...services, "finder", "gallery", "details", "visit", "inquiry", "film"]);
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target
    )
      return;
    const url = new URL(link.href, location.href);
    const current = new URL(".", location.href);
    if (
      url.origin !== current.origin ||
      new URL(".", url).pathname !== current.pathname
    )
      return;
    if (
      url.pathname === location.pathname &&
      url.search === location.search &&
      url.hash
    )
      return;
    const page = pages[url.pathname.split("/").at(-1)];
    if (!page) return;
    const service = url.searchParams.get("service");
    const section = url.hash.slice(1);
    event.preventDefault();
    parent.postMessage(
      {
        type: "goodmud-navigation",
        page,
        service: services.has(service) ? service : "",
        section: sections.has(section) ? section : "",
      },
      location.protocol === "file:" ? "*" : location.origin,
    );
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !event.defaultPrevented &&
      !document.querySelector("dialog[open]")
    )
      parent.postMessage(
        { type: "goodmud-close" },
        location.protocol === "file:" ? "*" : location.origin,
      );
  });
  if (!location.hash)
    document.querySelector("main")?.focus({ preventScroll: true });
}
