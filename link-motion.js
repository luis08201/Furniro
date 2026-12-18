(() => {
  if (!window.gsap) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const links =
    "header nav a, footer a, .ct-head > div:first-child a, .reading-block a, .pur-order p a, .ct-banner a, .ct-crumb a, .ed-banner a, .pur-banner a, .pur-row a, .pur-list a, .banner a:not(.btn)";
  const tracks = new WeakMap();
  function setup() {
    for (const a of document.querySelectorAll(links)) {
      if (tracks.has(a) || a.childElementCount || !a.textContent.trim())
        continue;
      const mask = document.createElement("span");
      mask.className = "link-window";
      const track = document.createElement("span");
      track.textContent = a.textContent;
      const copy = document.createElement("span");
      copy.setAttribute("aria-hidden", "true");
      copy.textContent = track.textContent;
      track.append(copy);
      mask.append(track);
      a.replaceChildren(mask);
      tracks.set(a, track);
    }
  }
  function update(event) {
    const link = event.target.closest?.(links);
    const track = tracks.get(link);
    if (
      !track ||
      event.pointerType === "touch" ||
      link.contains(
        event.relatedTarget instanceof Node ? event.relatedTarget : null,
      )
    )
      return;
    const enter =
      event.type === "pointerover" ||
      (event.type === "focusin" && link.matches(":focus-visible"));
    gsap.to(track, {
      yPercent: enter && !reduced.matches ? -100 : 0,
      duration: reduced.matches ? 0 : 0.3,
      ease: "power2.out",
      overwrite: true,
    });
  }
  setup();
  new MutationObserver(setup).observe(document.querySelector("main"), {
    childList: true,
  });
  for (const type of ["pointerover", "pointerout", "focusin", "focusout"])
    document.addEventListener(type, update);
  reduced.addEventListener("change", () =>
    gsap.set(".link-window > span", { yPercent: 0, overwrite: true }),
  );
})();
