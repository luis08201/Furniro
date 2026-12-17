// Local SPA: supply the Webflow-ready callback only outside Webflow.
window.FinsweetAttributes ??= {
  scripts: document.querySelectorAll('script[src="vendor/list.js"]'),
};
window.Webflow ??= { push: (callback) => queueMicrotask(callback) };
window.mountFilters = async (form, rows, apply) => {
  form.setAttribute("fs-list-element", "filters");
  form.onsubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const wrap = document.createElement("div");
  wrap.hidden = true;
  wrap.className = "w-dyn-list";
  wrap.innerHTML = `<div class="w-dyn-items" fs-list-element="list">${rows.map(([id, name, group]) => `<div class="w-dyn-item" data-key="${id}"><span fs-list-field="title">${name}</span><span fs-list-field="group">${group}</span></div>`).join("")}</div>`;
  form.after(wrap);
  const list = wrap.firstElementChild;
  const session = await FurniroList.init();
  if (!wrap.isConnected) return session.destroy();
  const sync = () => apply(Array.from(list.children, (el) => +el.dataset.key));
  const observer = new MutationObserver(sync);
  observer.observe(list, { childList: true });
  window.disposeFilters = () => {
    observer.disconnect();
    session.destroy();
    window.disposeFilters = null;
  };
  sync();
};
