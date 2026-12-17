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
