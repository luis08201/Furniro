(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let context;
  const stop = () => {
    context?.revert();
    context = null;
  };
  reduced.addEventListener("change", stop);
  // Do not animate a parent and its children: opacity would multiply.
  function enter() {
    stop();
    if (reduced.matches || !window.gsap) return;
    const headings = "h1,h2,h3,h4,h5,h6,[role=heading]";
    const groups = [[], [], []];
    function collect(node) {
      if (node.hidden || node.matches("script,style,dialog,template")) return;
      if (node.matches(headings)) groups[0].push(node);
      else if (node.matches("p")) groups[1].push(node);
      else if (!node.querySelector(`${headings},p`)) groups[2].push(node);
      else Array.from(node.children).forEach(collect);
    }
    document
      .querySelectorAll(".page_wrapper > header,main > *,footer")
      .forEach(collect);
    context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power1.out" } });
      groups.forEach((elements, index) => {
        if (elements.length)
          timeline.from(
            elements,
            {
              opacity: 0,
              duration: [0.2, 0.3, 0.5][index],
              clearProps: "opacity",
            },
            0,
          );
      });
    });
  }
  enter();
  window.addEventListener("hashchange", enter);
})();
// Preserve the live buttons and keyboard focus across changes.
const roomTransitions = new WeakMap();
window.changeRoom = (track, markup, direction) => {
  roomTransitions.get(track)?.progress(1);
  const template = document.createElement("template");
  template.innerHTML = markup;
  const incoming = template.content;
  const tl =
    window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches
      ? gsap.timeline()
      : null;
  const bounds = track.getBoundingClientRect();
  const photos = incoming.querySelectorAll("img");
  track.querySelectorAll("img").forEach((image, i) => {
    const rect = image.getBoundingClientRect();
    if (tl && rect.width) {
      const layer = document.createElement("span");
      layer.dataset.roomExit = "";
      layer.setAttribute("aria-hidden", "true");
      Object.assign(layer.style, {
        left: `${rect.left - bounds.left}px`,
        top: `${rect.top - bounds.top}px`,
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        backgroundPosition: getComputedStyle(image).objectPosition,
        backgroundImage: `url("${image.src}")`,
      });
      track.append(layer);
      tl.to(
        layer,
        {
          opacity: 0,
          x: -12 * direction,
          duration: 0.42,
          ease: "power2.inOut",
          onComplete: () => layer.remove(),
        },
        0,
      );
      tl.fromTo(
        image,
        { opacity: 0, x: 12 * direction },
        {
          opacity: 1,
          x: 0,
          duration: 0.52,
          ease: "power2.inOut",
          clearProps: "opacity,transform",
        },
        0,
      );
    }
    image.src = photos[i].src;
    image.alt = photos[i].alt;
  });
  const caption = track.querySelector(".room-focus a");
  if (caption) {
    caption.replaceChildren(
      ...incoming.querySelector(".room-focus a").childNodes,
    );
    tl?.fromTo(
      caption,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out",
        clearProps: "opacity,transform",
      },
      0.09,
    );
    const selected = incoming.querySelector("[aria-current=true]").dataset.room;
    track
      .querySelectorAll("[data-room]")
      .forEach((dot) =>
        dot.setAttribute("aria-current", String(dot.dataset.room === selected)),
      );
  }
  if (tl) roomTransitions.set(track, tl);
};
