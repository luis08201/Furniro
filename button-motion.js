(() => {
  if (!window.gsap) return;
  const selector =
    'button, .btn, [role="button"], .ct-actions > a, .pur-links a, .pur-totals a, .room-focus a, .ct-head > div:first-child a, article a[href^="#compare"], header aside a';
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const active = new Map();
  function point(el, event, exit = false) {
    const box = el.getBoundingClientRect();
    const axis = (v, start, length) => {
      if (event.type.startsWith("focus")) return 50;
      const n = gsap.utils.clamp(0, 100, ((v - start) * 100) / (length || 1));
      return exit ? n + (n > 90 ? 20 : n < 10 ? -20 : 0) : n;
    };
    return {
      x: axis(event.clientX, box.left, box.width),
      y: axis(event.clientY, box.top, box.height),
    };
  }
  function clear(el) {
    const state = active.get(el);
    if (!state) return;
    gsap.killTweensOf(state);
    el.removeAttribute("data-ink");
    el.style.removeProperty("--ink-mask");
    active.delete(el);
  }
  function paint(el, s) {
    el.style.setProperty(
      "--ink-mask",
      `radial-gradient(circle at ${s.x}% ${s.y}%, var(--ink-color) ${s.radius}px, transparent ${s.radius + 0.6}px)`,
    );
  }
  function handle(e) {
    const el = e.target.closest?.(selector);
    if (!el || e.pointerType === "touch" || el.closest(
      '[data-room], [data-filter], [data-layout], [data-next], [data-step], [data-plus], [data-minus], header aside, footer form, .pur-head [data-close], [data-home-share], [data-copy], [data-like], article a[href^="#compare"]'
    )) return;
    const move = e.type === "pointermove",
      exit = e.type === "pointerout" || e.type === "focusout";
    if (
      !move &&
      e.relatedTarget instanceof Node &&
      el.contains(e.relatedTarget)
    )
      return;
    if (el.matches(":disabled,[aria-disabled=true]")) return clear(el);
    if (e.type === "focusin" && !el.matches(":focus-visible")) return;
    let s = active.get(el);
    if (move && (!s || s.leaving || reduced.matches)) return;
    if (exit && !s) return;
    const pos = point(el, e, exit);
    if (!s) {
      s = { ...pos, radius: 0 };
      active.set(el, s);
    }
    if (!move) {
      gsap.killTweensOf(s);
      s.leaving = exit;
      if (!exit) {
        Object.assign(s, pos);
        el.dataset.ink = "on";
      } else if (reduced.matches) return clear(el);
      else el.dataset.ink = "out";
    }
    const vars = {
      ...pos,
      duration: reduced.matches ? 0 : exit ? 0.3 : 0.4,
      ease: "power2.out",
      overwrite: "auto",
      onUpdate: () => paint(el, s),
    };
    if (!move)
      vars.radius = exit ? 0 : Math.hypot(el.offsetWidth, el.offsetHeight);
    if (exit) vars.onComplete = () => clear(el);
    gsap.to(s, vars);
  }
  for (const type of [
    "pointerover",
    "pointermove",
    "pointerout",
    "focusin",
    "focusout",
  ])
    document.addEventListener(type, handle, true);
  const reset = () => active.forEach((_, el) => clear(el));
  window.addEventListener("hashchange", reset);
  window.addEventListener("blur", reset);
  reduced.addEventListener("change", reset);
  new MutationObserver(() =>
    active.forEach((_, el) => {
      if (!el.isConnected) clear(el);
    }),
  ).observe(document.body, { subtree: true, childList: true });
})();