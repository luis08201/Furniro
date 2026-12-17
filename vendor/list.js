var FurniroList = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to2, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to2, key) && key !== except)
          __defProp(to2, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to2;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // vendor/package/dist/src-T7SM3ONB.js
  var src_T7SM3ONB_exports = {};
  __export(src_T7SM3ONB_exports, {
    ELEMENTS: () => Qn,
    List: () => _t,
    ListItem: () => Wt,
    SETTINGS: () => _e,
    init: () => vs,
    version: () => to
  });

  // vendor/package/dist/chunk-WL5KIXHF.js
  var s = g;
  function g(f6, c5, n4) {
    var r3 = null, a6 = null, t5 = n4 && n4.leading, e4 = n4 && n4.trailing;
    t5 == null && (t5 = true), e4 == null && (e4 = !t5), t5 == true && (e4 = false);
    var i8 = function() {
      r3 && (clearTimeout(r3), r3 = null);
    }, v2 = function() {
      var l5 = a6;
      i8(), l5 && l5();
    }, u4 = function() {
      var l5 = t5 && !r3, o6 = this, h4 = arguments;
      if (a6 = function() {
        return f6.apply(o6, h4);
      }, r3 || (r3 = setTimeout(function() {
        if (r3 = null, e4) return a6();
      }, c5)), l5) return l5 = false, a6();
    };
    return u4.cancel = i8, u4.flush = v2, u4;
  }

  // vendor/package/dist/chunk-XRTLPMPO.js
  var i = (e4) => typeof e4 == "string";
  var r = (e4) => typeof e4 == "number";
  var l = (e4) => typeof e4 == "boolean";
  var c = (e4) => e4 instanceof Date;
  var m = () => {
  };
  var T = (e4) => e4 != null;
  var u = (e4) => e4 instanceof Element;
  var t = (e4) => e4 instanceof HTMLInputElement;
  var o = (e4) => e4 instanceof HTMLSelectElement;
  var s2 = (e4) => e4 instanceof HTMLTextAreaElement;
  var H = (e4) => t(e4) || o(e4) || s2(e4);
  var L = (e4) => e4 instanceof HTMLFormElement;
  var M = (e4) => e4 instanceof HTMLAnchorElement;

  // vendor/package/dist/chunk-WIALCYDY.js
  var l2 = (e4, t5 = true) => e4.cloneNode(t5);

  // vendor/package/dist/chunk-N2ZCN6XY.js
  var t2 = "https://cdn.prod.website-files.com";
  var o2 = "w--current";
  var a = { slider: "w-slider", slide: "w-slide", sliderMask: "w-slider-mask", sliderNav: "w-slider-nav", sliderDot: "w-slider-dot", activeSliderDot: "w-active" };
  var n = { tabs: "w-tabs", tabsContent: "w-tab-content", tabPane: "w-tab-pane", tabsMenu: "w-tab-menu", tabLink: "w-tab-link", activeTab: "w--tab-active" };
  var i2 = { wrapper: "w-dyn-list", list: "w-dyn-items", item: "w-dyn-item", paginationWrapper: "w-pagination-wrapper", paginationNext: "w-pagination-next", paginationPrevious: "w-pagination-previous", pageCount: "w-page-count", emptyState: "w-dyn-empty" };
  var s3 = { formBlock: "w-form", checkboxField: "w-checkbox", checkboxInput: "w-checkbox-input", radioField: "w-radio", radioInput: "w-radio-input", checkboxOrRadioLabel: "w-form-label", checkboxOrRadioFocus: "w--redirected-focus", checkboxOrRadioChecked: "w--redirected-checked", successMessage: "w-form-done", errorMessage: "w-form-fail" };
  var S = { dropdown: "w-dropdown", dropdownToggle: "w-dropdown-toggle", dropdownList: "w-dropdown-list" };
  var c2 = /* @__PURE__ */ new Map([["tiny", "(max-width: 479px)"], ["small", "(max-width: 767px)"], ["medium", "(max-width: 991px)"], ["main", "(min-width: 992px)"]]);

  // vendor/package/dist/chunk-J3PPETVR.js
  var e;
  var a2 = /* @__PURE__ */ new Set();
  var h = () => {
    if (e) return e;
    let s5 = document.querySelectorAll('link[rel="stylesheet"]');
    e = /* @__PURE__ */ new Set();
    for (let o6 of s5) {
      let { href: t5 } = o6;
      try {
        let { origin: n4 } = new URL(t5);
        if (n4 !== t2) continue;
        e.add(t5);
      } catch {
        continue;
      }
    }
    return e;
  };
  var S2 = (s5) => {
    let o6 = h(), t5 = [...s5.documentElement.querySelectorAll('link[rel="stylesheet"]')];
    return Promise.all(t5.map((n4) => {
      let { href: r3 } = n4;
      try {
        let { origin: d3 } = new URL(r3);
        return d3 !== t2 || o6.has(r3) || a2.has(r3) ? void 0 : (a2.add(r3), new Promise((l5) => {
          let i8 = l2(n4);
          i8.addEventListener("load", () => l5(void 0), { once: true }), document.head.append(i8), window.setTimeout(() => l5(void 0), 1e4);
        }));
      } catch {
        return;
      }
    }));
  };

  // vendor/package/dist/chunk-T2PNG2TC.js
  var f = (r3) => {
    if (r(r3)) return r3;
    if (c(r3)) return r3.getTime();
    if (r3) return parseFloat(r3.replace(/[^0-9.-]+/g, ""));
  };
  function a3(r3, n4) {
    if (!r3) return n4 ?? null;
    let e4 = Number(r3);
    return isNaN(e4) ? n4 || null : e4;
  }

  // vendor/package/dist/chunk-K46K3RI5.js
  var g2 = Object.create;
  var e2 = Object.defineProperty;
  var h2 = Object.getOwnPropertyDescriptor;
  var i3 = Object.getOwnPropertyNames;
  var j = Object.getPrototypeOf;
  var k = Object.prototype.hasOwnProperty;
  var m2 = (b5, a6) => () => (a6 || b5((a6 = { exports: {} }).exports, a6), a6.exports);
  var n2 = (b5, a6) => {
    for (var c5 in a6) e2(b5, c5, { get: a6[c5], enumerable: true });
  };
  var l3 = (b5, a6, c5, f6) => {
    if (a6 && typeof a6 == "object" || typeof a6 == "function") for (let d3 of i3(a6)) !k.call(b5, d3) && d3 !== c5 && e2(b5, d3, { get: () => a6[d3], enumerable: !(f6 = h2(a6, d3)) || f6.enumerable });
    return b5;
  };
  var o3 = (b5, a6, c5) => (c5 = b5 != null ? g2(j(b5)) : {}, l3(a6 || !b5 || !b5.__esModule ? e2(c5, "default", { value: b5, enumerable: true }) : c5, b5));

  // vendor/package/dist/chunk-7CAOOJVW.js
  var f2 = m2((v2, c5) => {
    c5.exports = p4;
    function p4(n4, o6, i8, l5) {
      var e4, r3, t5;
      return function() {
        if (t5 = this, r3 = Array.prototype.slice.call(arguments), e4 && (i8 || l5)) return;
        if (!i8) return u4(), e4 = setTimeout(s5, o6), e4;
        e4 = setTimeout(u4, o6), n4.apply(t5, r3);
        function s5() {
          u4(), n4.apply(t5, r3);
        }
        function u4() {
          clearTimeout(e4), e4 = null;
        }
      };
    }
  });

  // vendor/package/dist/chunk-CB6LZ537.js
  function v(e4, n4, r3, t5) {
    if (!e4) return m;
    let a6 = Array.isArray(e4) ? e4 : e4 instanceof Set ? [...e4] : [e4];
    return a6.forEach((o6) => o6.addEventListener(n4, r3, t5)), () => a6.forEach((o6) => o6.removeEventListener(n4, r3, t5));
  }
  var i4 = (e4, n4) => (Array.isArray(n4) || (n4 = [n4]), n4.map((t5) => e4.dispatchEvent(new Event(t5, { bubbles: true }))).every((t5) => t5));

  // vendor/package/dist/chunk-VDEO3AAR.js
  var f3 = (e4 = document) => e4.documentElement.getAttribute("data-wf-site");
  var p = (e4 = document) => {
    let t5 = "Last Published:";
    for (let i8 of e4.childNodes) if (i8.nodeType === Node.COMMENT_NODE && i8.textContent?.includes(t5)) {
      let r3 = i8.textContent.trim().split(t5)[1];
      if (r3) return new Date(r3);
    }
  };
  var w = async (e4) => {
    let { Webflow: t5 } = window;
    if (!(!t5 || !("destroy" in t5) || !("ready" in t5) || !("require" in t5)) && !(e4 && !e4.length)) {
      if (e4 || (t5.destroy(), t5.ready()), !e4 || e4.includes("ix2")) {
        let i8 = t5.require("ix2");
        if (i8) {
          let { store: r3, actions: s5 } = i8, { eventState: c5 } = r3.getState().ixSession, a6 = Object.entries(c5);
          e4 || i8.destroy(), i8.init(), await Promise.all(a6.map((d3) => r3.dispatch(s5.eventStateChanged(...d3))));
        }
      }
      if (!e4 || e4.includes("commerce")) {
        let i8 = t5.require("commerce"), r3 = f3();
        i8 && r3 && (i8.destroy(), i8.init({ siteId: r3, apiUrl: "https://render.webflow.com" }));
      }
      if (e4?.includes("lightbox") && t5.require("lightbox")?.ready(), e4?.includes("slider")) {
        let i8 = t5.require("slider");
        i8 && (i8.redraw(), i8.ready());
      }
      return e4?.includes("tabs") && t5.require("tabs")?.redraw(), new Promise((i8) => t5.push(() => i8(void 0)));
    }
  };
  var b = () => {
    for (let [e4, t5] of c2) if (window.matchMedia(t5).matches) return e4;
    return "main";
  };
  var m3 = (e4, t5 = true) => {
    t5 && e4.focus(), i4(e4, "w-close");
  };

  // vendor/package/dist/chunk-ADKL4AJZ.js
  var a4 = "pages";
  var b2 = /* @__PURE__ */ new Map();
  var U = (t5, o6 = {}) => {
    let e4;
    try {
      e4 = new URL(t5, window.location.origin);
    } catch {
      return null;
    }
    let n4 = (c5) => c5 ? l2(c5) : null, r3 = b2.get(e4.href);
    if (r3) return r3.then(n4);
    let s5 = B(e4, o6);
    return b2.set(e4.href, s5), s5.then(n4);
  };
  var B = async (t5, { cache: o6 = true, cacheExternal: e4, cacheKey: n4, cacheVersion: r3 }) => {
    try {
      let s5 = f3(), c5 = p(), i8 = s5 || n4, P2 = c5?.getTime() ?? r3 ?? 1, l5 = i8 ? await R(i8, P2) : null;
      if (!o6 || !l5) {
        let u4 = await h3(t5);
        if (!u4) return null;
        let { page: S5 } = u4;
        return S5;
      }
      let m5 = await y(l5, t5);
      if (m5) {
        let u4 = D(m5);
        return e4 && !f4(u4, s5) && d(l5, t5, s5, e4), u4;
      }
      return await d(l5, t5, s5, e4);
    } catch {
      return null;
    }
  };
  var h3 = async (t5) => {
    let e4 = await (await fetch(t5, { headers: { "X-Webflow-App-ID": "finsweet" } })).text();
    return { page: D(e4), rawPage: e4 };
  };
  var d = async (t5, o6, e4, n4) => {
    let r3 = await h3(o6);
    if (!r3) return null;
    let { page: s5, rawPage: c5 } = r3, i8 = f4(s5, e4);
    return !i8 && !n4 || (await j2(t5, o6, c5), i8 && b2.delete(o6.href)), s5;
  };
  var f4 = (t5, o6) => {
    if (!o6) return false;
    let e4 = f3(t5);
    return e4 && e4 === o6;
  };
  var D = (t5) => new DOMParser().parseFromString(t5, "text/html");
  var R = (t5, o6) => new Promise((e4) => {
    try {
      let n4 = window.indexedDB.open(t5, o6);
      n4.onblocked = () => {
        e4(null);
      }, n4.onupgradeneeded = () => {
        let r3 = n4.result;
        r3.objectStoreNames.contains(a4) && r3.deleteObjectStore(a4), r3.createObjectStore(a4);
      }, n4.onerror = () => e4(null), n4.onsuccess = () => {
        let r3 = n4.result;
        r3.onversionchange = () => r3.close(), e4(r3);
      };
    } catch {
      e4(null);
    }
  });
  var y = async (t5, o6) => new Promise((e4) => {
    let s5 = t5.transaction(a4).objectStore(a4).get(o6.href);
    s5.onerror = () => e4(null), s5.onsuccess = () => e4(s5.result);
  });
  var j2 = async (t5, o6, e4) => new Promise((n4) => {
    let c5 = t5.transaction(a4, "readwrite").objectStore(a4).put(e4, o6.href);
    c5.onerror = () => n4(), c5.onsuccess = () => n4();
  });

  // vendor/package/dist/chunk-WO4GQJHX.js
  var u2 = (t5, n4 = true) => t5 ? t5.split(",").reduce((e4, s5) => {
    let r3 = s5.trim();
    return (!n4 || r3) && e4.push(r3), e4;
  }, []) : [];

  // vendor/package/dist/chunk-ZZRTGM4V.js
  var f5 = (e4, n4) => {
    let r3 = e4.type, o6;
    switch (r3) {
      case "checkbox": {
        let c5 = y2(e4.name, e4.form, n4);
        if (c5?.length) {
          o6 = [];
          for (let a6 of c5) {
            let s5 = n4 ? a6.getAttribute(n4) ?? a6.value : a6.value;
            !s5 || !a6.checked || o6.push(s5);
          }
          break;
        }
        let { checked: t5 } = e4;
        o6 = t5 ? "true" : "";
        break;
      }
      case "radio": {
        let c5 = e4.form?.querySelector(`input[name="${e4.name}"][type="radio"]:checked`);
        o6 = c5 ? n4 ? c5.getAttribute(n4) ?? c5.value : c5.value : "";
        break;
      }
      case "select-multiple": {
        o6 = [...e4.selectedOptions].map((c5) => c5.value).filter(Boolean);
        break;
      }
      case "date":
      case "month":
      case "week":
      case "time": {
        let { valueAsDate: c5, value: t5 } = e4;
        o6 = c5 ? c5.toISOString() : t5;
        break;
      }
      default:
        o6 = e4.value;
    }
    return o6;
  };
  var E2 = (e4, n4, r3) => {
    switch (e4.type) {
      case "checkbox": {
        if (!t(e4)) break;
        if (!Array.isArray(n4)) {
          let t5 = l(n4) ? n4 : n4 === "true";
          t5 !== e4.checked && (e4.checked = t5, i4(e4, ["click", "input", "change"]));
          break;
        }
        let c5 = y2(e4.name, e4.form, r3);
        if (!c5?.length) break;
        for (let t5 of c5) {
          let a6 = r3 ? t5.getAttribute(r3) ?? t5.value : t5.value, s5 = n4.includes(a6);
          s5 !== t5.checked && (t5.checked = s5, i4(t5, ["click", "input", "change"]));
        }
        break;
      }
      case "radio": {
        if (Array.isArray(n4)) break;
        let c5 = b3(e4);
        for (let t5 of c5) {
          let s5 = (r3 ? t5.getAttribute(r3) ?? t5.value : t5.value) === n4;
          if (s5 !== t5.checked) {
            if (t5.checked = s5, i4(t5, ["click", "input", "change"]), s5) continue;
            let l5 = t5.parentElement?.querySelector(`.${s3.radioInput}`);
            if (!l5) continue;
            l5.classList.remove(s3.checkboxOrRadioFocus, s3.checkboxOrRadioChecked);
          }
        }
        break;
      }
      case "select-multiple": {
        if (!Array.isArray(n4) || !o(e4)) break;
        for (let c5 of e4.options) {
          let t5 = n4.includes(c5.value);
          t5 !== c5.selected && (c5.selected = t5, i4(c5, ["input", "change"]));
        }
        break;
      }
      default: {
        if (Array.isArray(n4)) break;
        e4.value !== n4 && (e4.value = n4.toString(), i4(e4, ["input", "change"]));
      }
    }
  };
  var b3 = (e4) => e4.form ? [...e4.form.querySelectorAll(`input[name="${e4.name}"][type="${e4.type}"]`)] : [];
  var y2 = (e4, n4, r3) => {
    let o6 = [`input[name="${e4}"][type="checkbox"][value]`, r3 && `input[name="${e4}"][type="checkbox"][${r3}]`].filter(T).join(",");
    return n4?.querySelectorAll(o6);
  };
  var S3 = (e4) => e4.closest(`.${s3.checkboxField}, .${s3.radioField}, label`) || e4;

  // vendor/package/dist/chunk-L4B2V5MO.js
  var o4 = "role";
  var t3 = "tabindex";
  var i5 = "aria-selected";
  var c3 = "aria-haspopup";
  var E3 = "aria-multiselectable";
  var g3 = "aria-sort";

  // vendor/package/dist/chunk-UAA7M346.js
  var p2 = (o6, V, S5) => {
    let f6 = `fs-${o6}-element`, l5 = `fs-${o6}-instance`, g4 = (t5) => {
      let { key: e4 } = S5[t5];
      return `fs-${o6}-${e4}`;
    }, m5 = (t5, e4) => {
      let n4 = g4(t5);
      return e4 ? `[${n4}="${e4}" i]` : `[${n4}]`;
    }, u4 = (t5, { instance: e4 } = {}) => {
      if (!t5) return `[${f6}]`;
      let n4 = `[${f6}="${t5}" i]`;
      if (e4 === void 0) return n4;
      if (e4 === null) return `${n4}:not([${l5}], [${l5}] ${n4})`;
      let i8 = E5(e4);
      return `${n4}${i8}, ${i8} ${n4}`;
    }, E5 = (t5) => `[${l5}="${t5}"]`, N2 = (t5, { instance: e4, scope: n4 } = {}) => {
      let i8 = u4(t5, { instance: e4 });
      return (n4 || document).querySelector(i8);
    }, A2 = (t5, { instance: e4, scope: n4 } = {}) => {
      let i8 = u4(t5, { instance: e4 });
      return [...(n4 || document).querySelectorAll(i8)];
    }, $2 = (t5) => {
      let e4 = t5.closest(`[${l5}]`);
      return e4 ? e4.getAttribute(l5) : null;
    }, y4 = (t5, e4, { instance: n4 } = {}) => {
      let i8 = u4(e4, { instance: n4 });
      return t5.closest(i8);
    }, d3 = (t5, e4, { filterInvalid: n4 } = {}) => {
      let i8 = g4(e4), a6 = m5(e4), s5 = t5?.closest(a6)?.getAttribute(i8);
      if (!s5) {
        for (let r3 of window.FinsweetAttributes.scripts) if (s5 = r3.getAttribute(i8), s5) break;
      }
      let { values: b5 = [], defaultValue: c5, isNumeric: D3 } = S5[e4];
      if (s5 ??= c5, !s5) return;
      if (D3) {
        let r3 = Number(s5);
        if (isNaN(r3) && c5 && (r3 = Number(c5)), !isNaN(r3)) return r3;
      }
      return n4 && b5.length && !b5.includes(s5) ? void 0 : s5;
    };
    return { getClosestElement: y4, getElementSelector: u4, getSettingSelector: m5, getInstanceSelector: E5, getSettingAttributeName: g4, queryElement: N2, queryAllElements: A2, getInstance: $2, getAttribute: d3, hasAttributeValue: (t5, e4, n4) => d3(t5, e4) === n4 };
  };

  // vendor/package/dist/chunk-ZI7TAH2K.js
  var b4 = {};
  n2(b4, { ACCORDION_ATTRIBUTE: () => o5, AUTO_VIDEO_ATTRIBUTE: () => t4, CODE_HIGHLIGHT_ATTRIBUTE: () => I, COMBO_BOX_ATTRIBUTE: () => r2, COPY_CLIP_ATTRIBUTE: () => _, DISPLAY_VALUES_ATTRIBUTE: () => e3, DOCS_ATTRIBUTE: () => E4, FAV_CUSTOM_ATTRIBUTE: () => s4, FORM_SUBMIT_ATTRIBUTE: () => c4, INJECT_ATTRIBUTE: () => R2, INPUT_ACTIVE_ATTRIBUTE: () => A, INPUT_COUNTER_ATTRIBUTE: () => U2, LIST_ATTRIBUTE: () => i6, MIRROR_CLICK_ATTRIBUTE: () => n3, MIRROR_INPUT_ATTRIBUTE: () => p3, MODAL_ATTRIBUTE: () => B2, NUMBER_COUNT_ATTRIBUTE: () => x, QUERY_PARAM_ATTRIBUTE: () => O, RANGE_SLIDER_ATTRIBUTE: () => S4, READ_TIME_ATTRIBUTE: () => D2, REMOVE_QUERY_ATTRIBUTE: () => N, SAFE_TRIANGLES_ATTRIBUTE: () => a5, SCROLL_DISABLE_ATTRIBUTE: () => C, SELECT_CUSTOM_ATTRIBUTE: () => l4, SLIDER_DOTS_ATTRIBUTE: () => L2, SMART_LIGHTBOX_ATTRIBUTE: () => m4, SOCIAL_SHARE_ATTRIBUTE: () => u3, STAR_RATING_ATTRIBUTE: () => M2, TOC_ATTRIBUTE: () => d2, VIDEO_HLS_ATTRIBUTE: () => P });
  var o5 = "accordion";
  var t4 = "autovideo";
  var I = "codehighlight";
  var r2 = "combobox";
  var R2 = "inject";
  var _ = "copyclip";
  var e3 = "displayvalues";
  var E4 = "docs";
  var s4 = "favcustom";
  var c4 = "formsubmit";
  var A = "inputactive";
  var U2 = "inputcounter";
  var n3 = "mirrorclick";
  var p3 = "mirrorinput";
  var B2 = "modal";
  var x = "numbercount";
  var i6 = "list";
  var O = "queryparam";
  var S4 = "rangeslider";
  var a5 = "safetriangles";
  var C = "scrolldisable";
  var l4 = "selectcustom";
  var L2 = "sliderdots";
  var m4 = "smartlightbox";
  var u3 = "socialshare";
  var M2 = "starrating";
  var d2 = "toc";
  var D2 = "readtime";
  var N = "removequery";
  var P = "videohls";

  // vendor/package/dist/chunk-GGDEANQW.js
  var i7 = async () => new Promise((e4) => {
    window.Webflow ||= [], window.Webflow.push(e4);
  });

  // vendor/package/dist/src-T7SM3ONB.js
  var ti = m2((ei, vn) => {
    ((e4, t5) => {
      typeof define == "function" && define.amd ? define([], t5) : typeof vn == "object" && vn.exports ? vn.exports = t5() : e4.fuzzysort = t5();
    })(ei, (e4) => {
      "use strict";
      var t5 = (g4, d3) => {
        if (!g4 || !d3) return ee;
        var S5 = m5(g4);
        Ve(d3) || (d3 = f6(d3));
        var C2 = S5.bitflags;
        return (C2 & d3._bitflags) !== C2 ? ee : M3(S5, d3);
      }, n4 = (g4, d3, S5) => {
        if (!g4) return S5?.all ? E5(d3, S5) : Qe;
        var C2 = m5(g4), A2 = C2.bitflags, T2 = C2.containsSpace, L3 = p4(S5?.threshold || 0), P2 = S5?.limit || xt, I2 = 0, B3 = 0, W = d3.length;
        function ve(it) {
          I2 < P2 ? (Bt.add(it), ++I2) : (++B3, it._score > Bt.peek()._score && Bt.replaceTop(it));
        }
        if (S5?.key) for (var le = S5.key, q = 0; q < W; ++q) {
          var pe = d3[q], z = Se(pe, le);
          if (z && (Ve(z) || (z = f6(z)), (A2 & z._bitflags) === A2)) {
            var Y = M3(C2, z);
            Y !== ee && (Y._score < L3 || (Y.obj = pe, ve(Y)));
          }
        }
        else if (S5?.keys) {
          var Xe = S5.keys, we = Xe.length;
          e: for (var q = 0; q < W; ++q) {
            var pe = d3[q];
            {
              for (var ce = 0, K = 0; K < we; ++K) {
                var le = Xe[K], z = Se(pe, le);
                if (!z) {
                  Ne[K] = $e;
                  continue;
                }
                Ve(z) || (z = f6(z)), Ne[K] = z, ce |= z._bitflags;
              }
              if ((A2 & ce) !== A2) continue;
            }
            if (T2) for (let j3 = 0; j3 < C2.spaceSearches.length; j3++) V[j3] = fe;
            for (var K = 0; K < we; ++K) {
              if (z = Ne[K], z === $e) {
                he[K] = $e;
                continue;
              }
              if (he[K] = M3(C2, z, false, T2), he[K] === ee) {
                he[K] = $e;
                continue;
              }
              if (T2) for (let Q = 0; Q < C2.spaceSearches.length; Q++) {
                if (Z[Q] > -1e3 && V[Q] > fe) {
                  var se = (V[Q] + Z[Q]) / 4;
                  se > V[Q] && (V[Q] = se);
                }
                Z[Q] > V[Q] && (V[Q] = Z[Q]);
              }
            }
            if (T2) {
              for (let j3 = 0; j3 < C2.spaceSearches.length; j3++) if (V[j3] === fe) continue e;
            } else {
              var D3 = false;
              for (let j3 = 0; j3 < we; j3++) if (he[j3]._score !== fe) {
                D3 = true;
                break;
              }
              if (!D3) continue;
            }
            var Le = new a6(we);
            for (let j3 = 0; j3 < we; j3++) Le[j3] = he[j3];
            if (T2) {
              var re = 0;
              for (let j3 = 0; j3 < C2.spaceSearches.length; j3++) re += V[j3];
            } else {
              var re = fe;
              for (let Q = 0; Q < we; Q++) {
                var Y = Le[Q];
                if (Y._score > -1e3 && re > fe) {
                  var se = (re + Y._score) / 4;
                  se > re && (re = se);
                }
                Y._score > re && (re = Y._score);
              }
            }
            if (Le.obj = pe, Le._score = re, S5?.scoreFn) {
              if (re = S5.scoreFn(Le), !re) continue;
              re = p4(re), Le._score = re;
            }
            re < L3 || ve(Le);
          }
        } else for (var q = 0; q < W; ++q) {
          var z = d3[q];
          if (z && (Ve(z) || (z = f6(z)), (A2 & z._bitflags) === A2)) {
            var Y = M3(C2, z);
            Y !== ee && (Y._score < L3 || ve(Y));
          }
        }
        if (I2 === 0) return Qe;
        for (var Je = new Array(I2), q = I2 - 1; q >= 0; --q) Je[q] = Bt.poll();
        return Je.total = I2 + B3, Je;
      }, i8 = (g4, d3 = "<b>", S5 = "</b>") => {
        for (var C2 = typeof d3 == "function" ? d3 : void 0, A2 = g4.target, T2 = A2.length, L3 = g4.indexes, P2 = "", I2 = 0, B3 = 0, W = false, ve = [], le = 0; le < T2; ++le) {
          var q = A2[le];
          if (L3[B3] === le) {
            if (++B3, W || (W = true, C2 ? (ve.push(P2), P2 = "") : P2 += d3), B3 === L3.length) {
              C2 ? (P2 += q, ve.push(C2(P2, I2++)), P2 = "", ve.push(A2.substr(le + 1))) : P2 += q + S5 + A2.substr(le + 1);
              break;
            }
          } else W && (W = false, C2 ? (ve.push(C2(P2, I2++)), P2 = "") : P2 += S5);
          P2 += q;
        }
        return C2 ? ve : P2;
      }, r3 = (g4) => {
        typeof g4 == "number" ? g4 = "" + g4 : typeof g4 != "string" && (g4 = "");
        var d3 = H2(g4);
        return l5(g4, { _targetLower: d3._lower, _targetLowerCodes: d3.lowerCodes, _bitflags: d3.bitflags });
      }, o6 = () => {
        v2.clear(), x2.clear();
      };
      class s5 {
        get indexes() {
          return this._indexes.slice(0, this._indexes.len).sort((d3, S5) => d3 - S5);
        }
        set indexes(d3) {
          return this._indexes = d3;
        }
        highlight(d3, S5) {
          return i8(this, d3, S5);
        }
        get score() {
          return u4(this._score);
        }
        set score(d3) {
          this._score = p4(d3);
        }
      }
      class a6 extends Array {
        get score() {
          return u4(this._score);
        }
        set score(d3) {
          this._score = p4(d3);
        }
      }
      var l5 = (g4, d3) => {
        let S5 = new s5();
        return S5.target = g4, S5.obj = d3.obj ?? ee, S5._score = d3._score ?? fe, S5._indexes = d3._indexes ?? [], S5._targetLower = d3._targetLower ?? "", S5._targetLowerCodes = d3._targetLowerCodes ?? ee, S5._nextBeginningIndexes = d3._nextBeginningIndexes ?? ee, S5._bitflags = d3._bitflags ?? 0, S5;
      }, u4 = (g4) => g4 === fe ? 0 : g4 > 1 ? g4 : Math.E ** (((-g4 + 1) ** 0.04307 - 1) * -2), p4 = (g4) => g4 === 0 ? fe : g4 > 1 ? g4 : 1 - Math.pow(Math.log(g4) / -2 + 1, 1 / 0.04307), c5 = (g4) => {
        typeof g4 == "number" ? g4 = "" + g4 : typeof g4 != "string" && (g4 = ""), g4 = g4.trim();
        var d3 = H2(g4), S5 = [];
        if (d3.containsSpace) {
          var C2 = g4.split(/\s+/);
          C2 = [...new Set(C2)];
          for (var A2 = 0; A2 < C2.length; A2++) if (C2[A2] !== "") {
            var T2 = H2(C2[A2]);
            S5.push({ lowerCodes: T2.lowerCodes, _lower: C2[A2].toLowerCase(), containsSpace: false });
          }
        }
        return { lowerCodes: d3.lowerCodes, _lower: d3._lower, containsSpace: d3.containsSpace, bitflags: d3.bitflags, spaceSearches: S5 };
      }, f6 = (g4) => {
        if (g4.length > 999) return r3(g4);
        var d3 = v2.get(g4);
        return d3 !== void 0 || (d3 = r3(g4), v2.set(g4, d3)), d3;
      }, m5 = (g4) => {
        if (g4.length > 999) return c5(g4);
        var d3 = x2.get(g4);
        return d3 !== void 0 || (d3 = c5(g4), x2.set(g4, d3)), d3;
      }, E5 = (g4, d3) => {
        var S5 = [];
        S5.total = g4.length;
        var C2 = d3?.limit || xt;
        if (d3?.key) for (var A2 = 0; A2 < g4.length; A2++) {
          var T2 = g4[A2], L3 = Se(T2, d3.key);
          if (L3 != ee) {
            Ve(L3) || (L3 = f6(L3));
            var P2 = l5(L3.target, { _score: L3._score, obj: T2 });
            if (S5.push(P2), S5.length >= C2) return S5;
          }
        }
        else if (d3?.keys) for (var A2 = 0; A2 < g4.length; A2++) {
          for (var T2 = g4[A2], I2 = new a6(d3.keys.length), B3 = d3.keys.length - 1; B3 >= 0; --B3) {
            var L3 = Se(T2, d3.keys[B3]);
            if (!L3) {
              I2[B3] = $e;
              continue;
            }
            Ve(L3) || (L3 = f6(L3)), L3._score = fe, L3._indexes.len = 0, I2[B3] = L3;
          }
          if (I2.obj = T2, I2._score = fe, S5.push(I2), S5.length >= C2) return S5;
        }
        else for (var A2 = 0; A2 < g4.length; A2++) {
          var L3 = g4[A2];
          if (L3 != ee && (Ve(L3) || (L3 = f6(L3)), L3._score = fe, L3._indexes.len = 0, S5.push(L3), S5.length >= C2)) return S5;
        }
        return S5;
      }, M3 = (g4, d3, S5 = false, C2 = false) => {
        if (S5 === false && g4.containsSpace) return h4(g4, d3, C2);
        for (var A2 = g4._lower, T2 = g4.lowerCodes, L3 = T2[0], P2 = d3._targetLowerCodes, I2 = T2.length, B3 = P2.length, q = 0, W = 0, ve = 0; ; ) {
          var le = L3 === P2[W];
          if (le) {
            if (N2[ve++] = W, ++q, q === I2) break;
            L3 = T2[q];
          }
          if (++W, W >= B3) return ee;
        }
        var q = 0, pe = false, z = 0, Y = d3._nextBeginningIndexes;
        Y === ee && (Y = d3._nextBeginningIndexes = _2(d3.target)), W = N2[0] === 0 ? 0 : Y[N2[0] - 1];
        var Xe = 0;
        if (W !== B3) for (; ; ) if (W >= B3) {
          if (q <= 0 || (++Xe, Xe > 200)) break;
          --q;
          var we = R3[--z];
          W = Y[we];
        } else {
          var le = T2[q] === P2[W];
          if (le) {
            if (R3[z++] = W, ++q, q === I2) {
              pe = true;
              break;
            }
            ++W;
          } else W = Y[W];
        }
        var ce = I2 <= 1 ? -1 : d3._targetLower.indexOf(A2, N2[0]), K = !!~ce, se = K ? ce === 0 || d3._nextBeginningIndexes[ce - 1] === ce : false;
        if (K && !se) {
          for (var D3 = 0; D3 < Y.length; D3 = Y[D3]) if (!(D3 <= ce)) {
            for (var Le = 0; Le < I2 && T2[Le] === d3._targetLowerCodes[D3 + Le]; Le++) ;
            if (Le === I2) {
              ce = D3, se = true;
              break;
            }
          }
        }
        var re = (j3) => {
          for (var Q = 0, ur = 0, We = 1; We < I2; ++We) j3[We] - j3[We - 1] !== 1 && (Q -= j3[We], ++ur);
          var Ji = j3[I2 - 1] - j3[0] - (I2 - 1);
          if (Q -= (12 + Ji) * ur, j3[0] !== 0 && (Q -= j3[0] * j3[0] * 0.2), !pe) Q *= 1e3;
          else {
            for (var Ln = 1, We = Y[0]; We < B3; We = Y[We]) ++Ln;
            Ln > 24 && (Q *= (Ln - 24) * 10);
          }
          return Q -= (B3 - I2) / 2, K && (Q /= 1 + I2 * I2 * 1), se && (Q /= 1 + I2 * I2 * 1), Q -= (B3 - I2) / 2, Q;
        };
        if (pe) if (se) {
          for (var D3 = 0; D3 < I2; ++D3) N2[D3] = ce + D3;
          var Je = N2, it = re(N2);
        } else var Je = R3, it = re(R3);
        else {
          if (K) for (var D3 = 0; D3 < I2; ++D3) N2[D3] = ce + D3;
          var Je = N2, it = re(Je);
        }
        d3._score = it;
        for (var D3 = 0; D3 < I2; ++D3) d3._indexes[D3] = Je[D3];
        d3._indexes.len = I2;
        let qt = new s5();
        return qt.target = d3.target, qt._score = d3._score, qt._indexes = d3._indexes, qt;
      }, h4 = (g4, d3, S5) => {
        for (var C2 = /* @__PURE__ */ new Set(), A2 = 0, T2 = ee, L3 = 0, P2 = g4.spaceSearches, I2 = P2.length, B3 = 0, W = () => {
          for (let se = B3 - 1; se >= 0; se--) d3._nextBeginningIndexes[ae[se * 2 + 0]] = ae[se * 2 + 1];
        }, ve = false, K = 0; K < I2; ++K) {
          Z[K] = fe;
          var le = P2[K];
          if (T2 = M3(le, d3), S5) {
            if (T2 === ee) continue;
            ve = true;
          } else if (T2 === ee) return W(), ee;
          var q = K === I2 - 1;
          if (!q) {
            var pe = T2._indexes, z = true;
            for (let D3 = 0; D3 < pe.len - 1; D3++) if (pe[D3 + 1] - pe[D3] !== 1) {
              z = false;
              break;
            }
            if (z) {
              var Y = pe[pe.len - 1] + 1, Xe = d3._nextBeginningIndexes[Y - 1];
              for (let D3 = Y - 1; D3 >= 0 && Xe === d3._nextBeginningIndexes[D3]; D3--) d3._nextBeginningIndexes[D3] = Y, ae[B3 * 2 + 0] = D3, ae[B3 * 2 + 1] = Xe, B3++;
            }
          }
          A2 += T2._score / I2, Z[K] = T2._score / I2, T2._indexes[0] < L3 && (A2 -= (L3 - T2._indexes[0]) * 2), L3 = T2._indexes[0];
          for (var we = 0; we < T2._indexes.len; ++we) C2.add(T2._indexes[we]);
        }
        if (S5 && !ve) return ee;
        W();
        var ce = M3(g4, d3, true);
        if (ce !== ee && ce._score > A2) {
          if (S5) for (var K = 0; K < I2; ++K) Z[K] = ce._score / I2;
          return ce;
        }
        S5 && (T2 = d3), T2._score = A2;
        var K = 0;
        for (let se of C2) T2._indexes[K++] = se;
        return T2._indexes.len = K, T2;
      }, b5 = (g4) => g4.replace(/\p{Script=Latin}+/gu, (d3) => d3.normalize("NFD")).replace(/[\u0300-\u036f]/g, ""), H2 = (g4) => {
        g4 = b5(g4);
        for (var d3 = g4.length, S5 = g4.toLowerCase(), C2 = [], A2 = 0, T2 = false, L3 = 0; L3 < d3; ++L3) {
          var P2 = C2[L3] = S5.charCodeAt(L3);
          if (P2 === 32) {
            T2 = true;
            continue;
          }
          var I2 = P2 >= 97 && P2 <= 122 ? P2 - 97 : P2 >= 48 && P2 <= 57 ? 26 : P2 <= 127 ? 30 : 31;
          A2 |= 1 << I2;
        }
        return { lowerCodes: C2, bitflags: A2, containsSpace: T2, _lower: S5 };
      }, k2 = (g4) => {
        for (var d3 = g4.length, S5 = [], C2 = 0, A2 = false, T2 = false, L3 = 0; L3 < d3; ++L3) {
          var P2 = g4.charCodeAt(L3), I2 = P2 >= 65 && P2 <= 90, B3 = I2 || P2 >= 97 && P2 <= 122 || P2 >= 48 && P2 <= 57, W = I2 && !A2 || !T2 || !B3;
          A2 = I2, T2 = B3, W && (S5[C2++] = L3);
        }
        return S5;
      }, _2 = (g4) => {
        g4 = b5(g4);
        for (var d3 = g4.length, S5 = k2(g4), C2 = [], A2 = S5[0], T2 = 0, L3 = 0; L3 < d3; ++L3) A2 > L3 ? C2[L3] = A2 : (A2 = S5[++T2], C2[L3] = A2 === void 0 ? d3 : A2);
        return C2;
      }, v2 = /* @__PURE__ */ new Map(), x2 = /* @__PURE__ */ new Map(), N2 = [], R3 = [], ae = [], V = [], Z = [], Ne = [], he = [], Se = (g4, d3) => {
        var S5 = g4[d3];
        if (S5 !== void 0) return S5;
        if (typeof d3 == "function") return d3(g4);
        var C2 = d3;
        Array.isArray(d3) || (C2 = d3.split("."));
        for (var A2 = C2.length, T2 = -1; g4 && ++T2 < A2; ) g4 = g4[C2[T2]];
        return g4;
      }, Ve = (g4) => typeof g4 == "object" && typeof g4._bitflags == "number", xt = 1 / 0, fe = -xt, Qe = [];
      Qe.total = 0;
      var ee = null, $e = r3(""), Xi = (g4) => {
        var d3 = [], S5 = 0, C2 = {}, A2 = (T2) => {
          for (var L3 = 0, P2 = d3[L3], I2 = 1; I2 < S5; ) {
            var B3 = I2 + 1;
            L3 = I2, B3 < S5 && d3[B3]._score < d3[I2]._score && (L3 = B3), d3[L3 - 1 >> 1] = d3[L3], I2 = 1 + (L3 << 1);
          }
          for (var W = L3 - 1 >> 1; L3 > 0 && P2._score < d3[W]._score; W = (L3 = W) - 1 >> 1) d3[L3] = d3[W];
          d3[L3] = P2;
        };
        return C2.add = (T2) => {
          var L3 = S5;
          d3[S5++] = T2;
          for (var P2 = L3 - 1 >> 1; L3 > 0 && T2._score < d3[P2]._score; P2 = (L3 = P2) - 1 >> 1) d3[L3] = d3[P2];
          d3[L3] = T2;
        }, C2.poll = (T2) => {
          if (S5 !== 0) {
            var L3 = d3[0];
            return d3[0] = d3[--S5], A2(), L3;
          }
        }, C2.peek = (T2) => {
          if (S5 !== 0) return d3[0];
        }, C2.replaceTop = (T2) => {
          d3[0] = T2, A2();
        }, C2;
      }, Bt = Xi();
      return { single: t5, go: n4, prepare: r3, cleanup: o6 };
    });
  });
  var to = "1.14.6";
  var Xt = (e4) => {
    if (c(e4)) return e4;
    if (e4 === "") return;
    let t5 = new Date(e4);
    if (!isNaN(t5.getTime())) return t5;
  };
  function Tn(e4) {
    let t5 = /* @__PURE__ */ Object.create(null);
    for (let n4 of e4.split(",")) t5[n4] = 1;
    return (n4) => n4 in t5;
  }
  var Tr = {};
  var xr = () => {
  };
  var xn = Object.assign;
  var Cr = (e4, t5) => {
    let n4 = e4.indexOf(t5);
    n4 > -1 && e4.splice(n4, 1);
  };
  var no = Object.prototype.hasOwnProperty;
  var Jt = (e4, t5) => no.call(e4, t5);
  var Ge = Array.isArray;
  var Et = (e4) => en(e4) === "[object Map]";
  var Ar = (e4) => en(e4) === "[object Set]";
  var Zt = (e4) => typeof e4 == "function";
  var ro = (e4) => typeof e4 == "string";
  var bt = (e4) => typeof e4 == "symbol";
  var St = (e4) => e4 !== null && typeof e4 == "object";
  var io = Object.prototype.toString;
  var en = (e4) => io.call(e4);
  var Ir = (e4) => en(e4).slice(8, -1);
  var Pr = (e4) => en(e4) === "[object Object]";
  var tn = (e4) => ro(e4) && e4 !== "NaN" && e4[0] !== "-" && "" + parseInt(e4, 10) === e4;
  var nn = (e4) => {
    let t5 = /* @__PURE__ */ Object.create(null);
    return (n4) => t5[n4] || (t5[n4] = e4(n4));
  };
  var oo = /-(\w)/g;
  var Ss = nn((e4) => e4.replace(oo, (t5, n4) => n4 ? n4.toUpperCase() : ""));
  var so = /\B([A-Z])/g;
  var Ls = nn((e4) => e4.replace(so, "-$1").toLowerCase());
  var ao = nn((e4) => e4.charAt(0).toUpperCase() + e4.slice(1));
  var _s = nn((e4) => e4 ? `on${ao(e4)}` : "");
  var Ue = (e4, t5) => !Object.is(e4, t5);
  var lo = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly";
  var ws = Tn(lo + ",async,autofocus,autoplay,controls,default,defer,disabled,hidden,inert,loop,open,required,reversed,scoped,seamless,checked,muted,multiple,selected");
  function co(e4, ...t5) {
    console.warn(`[Vue warn] ${e4}`, ...t5);
  }
  var an;
  function uo() {
    return an;
  }
  var J;
  var Cn = /* @__PURE__ */ new WeakSet();
  var Ft = class {
    constructor(t5) {
      this.fn = t5, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, an && an.active && an.effects.push(this);
    }
    pause() {
      this.flags |= 64;
    }
    resume() {
      this.flags & 64 && (this.flags &= -65, Cn.has(this) && (Cn.delete(this), this.trigger()));
    }
    notify() {
      this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Nr(this);
    }
    run() {
      if (!(this.flags & 1)) return this.fn();
      this.flags |= 2, Mr(this), Or(this);
      let t5 = J, n4 = ke;
      J = this, ke = true;
      try {
        return this.fn();
      } finally {
        Rr(this), J = t5, ke = n4, this.flags &= -3;
      }
    }
    stop() {
      if (this.flags & 1) {
        for (let t5 = this.deps; t5; t5 = t5.nextDep) Kn(t5);
        this.deps = this.depsTail = void 0, Mr(this), this.onStop && this.onStop(), this.flags &= -2;
      }
    }
    trigger() {
      this.flags & 64 ? Cn.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
    }
    runIfDirty() {
      Pn(this) && this.run();
    }
    get dirty() {
      return Pn(this);
    }
  };
  var Fr = 0;
  var Mt;
  var kt;
  function Nr(e4, t5 = false) {
    if (e4.flags |= 8, t5) {
      e4.next = kt, kt = e4;
      return;
    }
    e4.next = Mt, Mt = e4;
  }
  function $n() {
    Fr++;
  }
  function Wn() {
    if (--Fr > 0) return;
    if (kt) {
      let t5 = kt;
      for (kt = void 0; t5; ) {
        let n4 = t5.next;
        t5.next = void 0, t5.flags &= -9, t5 = n4;
      }
    }
    let e4;
    for (; Mt; ) {
      let t5 = Mt;
      for (Mt = void 0; t5; ) {
        let n4 = t5.next;
        if (t5.next = void 0, t5.flags &= -9, t5.flags & 1) try {
          t5.trigger();
        } catch (i8) {
          e4 || (e4 = i8);
        }
        t5 = n4;
      }
    }
    if (e4) throw e4;
  }
  function Or(e4) {
    for (let t5 = e4.deps; t5; t5 = t5.nextDep) t5.version = -1, t5.prevActiveLink = t5.dep.activeLink, t5.dep.activeLink = t5;
  }
  function Rr(e4) {
    let t5, n4 = e4.depsTail, i8 = n4;
    for (; i8; ) {
      let r3 = i8.prevDep;
      i8.version === -1 ? (i8 === n4 && (n4 = r3), Kn(i8), fo(i8)) : t5 = i8, i8.dep.activeLink = i8.prevActiveLink, i8.prevActiveLink = void 0, i8 = r3;
    }
    e4.deps = t5, e4.depsTail = n4;
  }
  function Pn(e4) {
    for (let t5 = e4.deps; t5; t5 = t5.nextDep) if (t5.dep.version !== t5.version || t5.dep.computed && (Dr(t5.dep.computed) || t5.dep.version !== t5.version)) return true;
    return !!e4._dirty;
  }
  function Dr(e4) {
    if (e4.flags & 4 && !(e4.flags & 16) || (e4.flags &= -17, e4.globalVersion === Nt)) return;
    e4.globalVersion = Nt;
    let t5 = e4.dep;
    if (e4.flags |= 2, t5.version > 0 && !e4.isSSR && e4.deps && !Pn(e4)) {
      e4.flags &= -3;
      return;
    }
    let n4 = J, i8 = ke;
    J = e4, ke = true;
    try {
      Or(e4);
      let r3 = e4.fn(e4._value);
      (t5.version === 0 || Ue(r3, e4._value)) && (e4._value = r3, t5.version++);
    } catch (r3) {
      throw t5.version++, r3;
    } finally {
      J = n4, ke = i8, Rr(e4), e4.flags &= -3;
    }
  }
  function Kn(e4, t5 = false) {
    let { dep: n4, prevSub: i8, nextSub: r3 } = e4;
    if (i8 && (i8.nextSub = r3, e4.prevSub = void 0), r3 && (r3.prevSub = i8, e4.nextSub = void 0), n4.subs === e4 && (n4.subs = i8, !i8 && n4.computed)) {
      n4.computed.flags &= -5;
      for (let o6 = n4.computed.deps; o6; o6 = o6.nextDep) Kn(o6, true);
    }
    !t5 && !--n4.sc && n4.map && n4.map.delete(n4.key);
  }
  function fo(e4) {
    let { prevDep: t5, nextDep: n4 } = e4;
    t5 && (t5.nextDep = n4, e4.prevDep = void 0), n4 && (n4.prevDep = t5, e4.nextDep = void 0);
  }
  function $(e4, t5) {
    e4.effect instanceof Ft && (e4 = e4.effect.fn);
    let n4 = new Ft(e4);
    t5 && xn(n4, t5);
    try {
      n4.run();
    } catch (r3) {
      throw n4.stop(), r3;
    }
    let i8 = n4.run.bind(n4);
    return i8.effect = n4, i8;
  }
  var ke = true;
  var Hr = [];
  function Vr() {
    Hr.push(ke), ke = false;
  }
  function $r() {
    let e4 = Hr.pop();
    ke = e4 === void 0 ? true : e4;
  }
  function Mr(e4) {
    let { cleanup: t5 } = e4;
    if (e4.cleanup = void 0, t5) {
      let n4 = J;
      J = void 0;
      try {
        t5();
      } finally {
        J = n4;
      }
    }
  }
  var Nt = 0;
  var Mn = class {
    constructor(t5, n4) {
      this.sub = t5, this.dep = n4, this.version = n4.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
    }
  };
  var Ot = class {
    constructor(t5) {
      this.computed = t5, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0;
    }
    track(t5) {
      if (!J || !ke || J === this.computed) return;
      let n4 = this.activeLink;
      if (n4 === void 0 || n4.sub !== J) n4 = this.activeLink = new Mn(J, this), J.deps ? (n4.prevDep = J.depsTail, J.depsTail.nextDep = n4, J.depsTail = n4) : J.deps = J.depsTail = n4, Wr(n4);
      else if (n4.version === -1 && (n4.version = this.version, n4.nextDep)) {
        let i8 = n4.nextDep;
        i8.prevDep = n4.prevDep, n4.prevDep && (n4.prevDep.nextDep = i8), n4.prevDep = J.depsTail, n4.nextDep = void 0, J.depsTail.nextDep = n4, J.depsTail = n4, J.deps === n4 && (J.deps = i8);
      }
      return n4;
    }
    trigger(t5) {
      this.version++, Nt++, this.notify(t5);
    }
    notify(t5) {
      $n();
      try {
        for (let n4 = this.subs; n4; n4 = n4.prevSub) n4.sub.notify() && n4.sub.dep.notify();
      } finally {
        Wn();
      }
    }
  };
  function Wr(e4) {
    if (e4.dep.sc++, e4.sub.flags & 4) {
      let t5 = e4.dep.computed;
      if (t5 && !e4.dep.subs) {
        t5.flags |= 20;
        for (let i8 = t5.deps; i8; i8 = i8.nextDep) Wr(i8);
      }
      let n4 = e4.dep.subs;
      n4 !== e4 && (e4.prevSub = n4, n4 && (n4.nextSub = e4)), e4.dep.subs = e4;
    }
  }
  var kn = /* @__PURE__ */ new WeakMap();
  var at = /* @__PURE__ */ Symbol("");
  var Fn = /* @__PURE__ */ Symbol("");
  var Rt = /* @__PURE__ */ Symbol("");
  function ye(e4, t5, n4) {
    if (ke && J) {
      let i8 = kn.get(e4);
      i8 || kn.set(e4, i8 = /* @__PURE__ */ new Map());
      let r3 = i8.get(n4);
      r3 || (i8.set(n4, r3 = new Ot()), r3.map = i8, r3.key = n4), r3.track();
    }
  }
  function tt(e4, t5, n4, i8, r3, o6) {
    let s5 = kn.get(e4);
    if (!s5) {
      Nt++;
      return;
    }
    let a6 = (l5) => {
      l5 && l5.trigger();
    };
    if ($n(), t5 === "clear") s5.forEach(a6);
    else {
      let l5 = Ge(e4), u4 = l5 && tn(n4);
      if (l5 && n4 === "length") {
        let p4 = Number(i8);
        s5.forEach((c5, f6) => {
          (f6 === "length" || f6 === Rt || !bt(f6) && f6 >= p4) && a6(c5);
        });
      } else switch ((n4 !== void 0 || s5.has(void 0)) && a6(s5.get(n4)), u4 && a6(s5.get(Rt)), t5) {
        case "add":
          l5 ? u4 && a6(s5.get("length")) : (a6(s5.get(at)), Et(e4) && a6(s5.get(Fn)));
          break;
        case "delete":
          l5 || (a6(s5.get(at)), Et(e4) && a6(s5.get(Fn)));
          break;
        case "set":
          Et(e4) && a6(s5.get(at));
          break;
      }
    }
    Wn();
  }
  function Lt(e4) {
    let t5 = G(e4);
    return t5 === e4 ? t5 : (ye(t5, "iterate", Rt), Fe(e4) ? t5 : t5.map(me));
  }
  function Bn(e4) {
    return ye(e4 = G(e4), "iterate", Rt), e4;
  }
  var po = { __proto__: null, [Symbol.iterator]() {
    return An(this, Symbol.iterator, me);
  }, concat(...e4) {
    return Lt(this).concat(...e4.map((t5) => Ge(t5) ? Lt(t5) : t5));
  }, entries() {
    return An(this, "entries", (e4) => (e4[1] = me(e4[1]), e4));
  }, every(e4, t5) {
    return ze(this, "every", e4, t5, void 0, arguments);
  }, filter(e4, t5) {
    return ze(this, "filter", e4, t5, (n4) => n4.map(me), arguments);
  }, find(e4, t5) {
    return ze(this, "find", e4, t5, me, arguments);
  }, findIndex(e4, t5) {
    return ze(this, "findIndex", e4, t5, void 0, arguments);
  }, findLast(e4, t5) {
    return ze(this, "findLast", e4, t5, me, arguments);
  }, findLastIndex(e4, t5) {
    return ze(this, "findLastIndex", e4, t5, void 0, arguments);
  }, forEach(e4, t5) {
    return ze(this, "forEach", e4, t5, void 0, arguments);
  }, includes(...e4) {
    return In(this, "includes", e4);
  }, indexOf(...e4) {
    return In(this, "indexOf", e4);
  }, join(e4) {
    return Lt(this).join(e4);
  }, lastIndexOf(...e4) {
    return In(this, "lastIndexOf", e4);
  }, map(e4, t5) {
    return ze(this, "map", e4, t5, void 0, arguments);
  }, pop() {
    return Pt(this, "pop");
  }, push(...e4) {
    return Pt(this, "push", e4);
  }, reduce(e4, ...t5) {
    return kr(this, "reduce", e4, t5);
  }, reduceRight(e4, ...t5) {
    return kr(this, "reduceRight", e4, t5);
  }, shift() {
    return Pt(this, "shift");
  }, some(e4, t5) {
    return ze(this, "some", e4, t5, void 0, arguments);
  }, splice(...e4) {
    return Pt(this, "splice", e4);
  }, toReversed() {
    return Lt(this).toReversed();
  }, toSorted(e4) {
    return Lt(this).toSorted(e4);
  }, toSpliced(...e4) {
    return Lt(this).toSpliced(...e4);
  }, unshift(...e4) {
    return Pt(this, "unshift", e4);
  }, values() {
    return An(this, "values", me);
  } };
  function An(e4, t5, n4) {
    let i8 = Bn(e4), r3 = i8[t5]();
    return i8 !== e4 && !Fe(e4) && (r3._next = r3.next, r3.next = () => {
      let o6 = r3._next();
      return o6.value && (o6.value = n4(o6.value)), o6;
    }), r3;
  }
  var mo = Array.prototype;
  function ze(e4, t5, n4, i8, r3, o6) {
    let s5 = Bn(e4), a6 = s5 !== e4 && !Fe(e4), l5 = s5[t5];
    if (l5 !== mo[t5]) {
      let c5 = l5.apply(e4, o6);
      return a6 ? me(c5) : c5;
    }
    let u4 = n4;
    s5 !== e4 && (a6 ? u4 = function(c5, f6) {
      return n4.call(this, me(c5), f6, e4);
    } : n4.length > 2 && (u4 = function(c5, f6) {
      return n4.call(this, c5, f6, e4);
    }));
    let p4 = l5.call(s5, u4, i8);
    return a6 && r3 ? r3(p4) : p4;
  }
  function kr(e4, t5, n4, i8) {
    let r3 = Bn(e4), o6 = n4;
    return r3 !== e4 && (Fe(e4) ? n4.length > 3 && (o6 = function(s5, a6, l5) {
      return n4.call(this, s5, a6, l5, e4);
    }) : o6 = function(s5, a6, l5) {
      return n4.call(this, s5, me(a6), l5, e4);
    }), r3[t5](o6, ...i8);
  }
  function In(e4, t5, n4) {
    let i8 = G(e4);
    ye(i8, "iterate", Rt);
    let r3 = i8[t5](...n4);
    return (r3 === -1 || r3 === false) && Co(n4[0]) ? (n4[0] = G(n4[0]), i8[t5](...n4)) : r3;
  }
  function Pt(e4, t5, n4 = []) {
    Vr(), $n();
    let i8 = G(e4)[t5].apply(e4, n4);
    return Wn(), $r(), i8;
  }
  var go = Tn("__proto__,__v_isRef,__isVue");
  var Kr = new Set(Object.getOwnPropertyNames(Symbol).filter((e4) => e4 !== "arguments" && e4 !== "caller").map((e4) => Symbol[e4]).filter(bt));
  function ho(e4) {
    bt(e4) || (e4 = String(e4));
    let t5 = G(this);
    return ye(t5, "has", e4), t5.hasOwnProperty(e4);
  }
  var cn = class {
    constructor(t5 = false, n4 = false) {
      this._isReadonly = t5, this._isShallow = n4;
    }
    get(t5, n4, i8) {
      if (n4 === "__v_skip") return t5.__v_skip;
      let r3 = this._isReadonly, o6 = this._isShallow;
      if (n4 === "__v_isReactive") return !r3;
      if (n4 === "__v_isReadonly") return r3;
      if (n4 === "__v_isShallow") return o6;
      if (n4 === "__v_raw") return i8 === (r3 ? o6 ? wo : Gr : o6 ? _o : qr).get(t5) || Object.getPrototypeOf(t5) === Object.getPrototypeOf(i8) ? t5 : void 0;
      let s5 = Ge(t5);
      if (!r3) {
        let l5;
        if (s5 && (l5 = po[n4])) return l5;
        if (n4 === "hasOwnProperty") return ho;
      }
      let a6 = Reflect.get(t5, n4, je(t5) ? t5 : i8);
      return (bt(n4) ? Kr.has(n4) : go(n4)) || (r3 || ye(t5, "get", n4), o6) ? a6 : je(a6) ? s5 && tn(n4) ? a6 : a6.value : St(a6) ? r3 ? zr(a6) : Ur(a6) : a6;
    }
  };
  var Nn = class extends cn {
    constructor(t5 = false) {
      super(false, t5);
    }
    set(t5, n4, i8, r3) {
      let o6 = t5[n4];
      if (!this._isShallow) {
        let l5 = lt(o6);
        if (!Fe(i8) && !lt(i8) && (o6 = G(o6), i8 = G(i8)), !Ge(t5) && je(o6) && !je(i8)) return l5 ? false : (o6.value = i8, true);
      }
      let s5 = Ge(t5) && tn(n4) ? Number(n4) < t5.length : Jt(t5, n4), a6 = Reflect.set(t5, n4, i8, je(t5) ? t5 : r3);
      return t5 === G(r3) && (s5 ? Ue(i8, o6) && tt(t5, "set", n4, i8, o6) : tt(t5, "add", n4, i8)), a6;
    }
    deleteProperty(t5, n4) {
      let i8 = Jt(t5, n4), r3 = t5[n4], o6 = Reflect.deleteProperty(t5, n4);
      return o6 && i8 && tt(t5, "delete", n4, void 0, r3), o6;
    }
    has(t5, n4) {
      let i8 = Reflect.has(t5, n4);
      return (!bt(n4) || !Kr.has(n4)) && ye(t5, "has", n4), i8;
    }
    ownKeys(t5) {
      return ye(t5, "iterate", Ge(t5) ? "length" : at), Reflect.ownKeys(t5);
    }
  };
  var On = class extends cn {
    constructor(t5 = false) {
      super(true, t5);
    }
    set(t5, n4) {
      return true;
    }
    deleteProperty(t5, n4) {
      return true;
    }
  };
  var vo = new Nn();
  var yo = new On();
  var Rn = (e4) => e4;
  var rn = (e4) => Reflect.getPrototypeOf(e4);
  function Eo(e4, t5, n4) {
    return function(...i8) {
      let r3 = this.__v_raw, o6 = G(r3), s5 = Et(o6), a6 = e4 === "entries" || e4 === Symbol.iterator && s5, l5 = e4 === "keys" && s5, u4 = r3[e4](...i8), p4 = n4 ? Rn : t5 ? Dn : me;
      return !t5 && ye(o6, "iterate", l5 ? Fn : at), { next() {
        let { value: c5, done: f6 } = u4.next();
        return f6 ? { value: c5, done: f6 } : { value: a6 ? [p4(c5[0]), p4(c5[1])] : p4(c5), done: f6 };
      }, [Symbol.iterator]() {
        return this;
      } };
    };
  }
  function on(e4) {
    return function(...t5) {
      return e4 === "delete" ? false : e4 === "clear" ? void 0 : this;
    };
  }
  function bo(e4, t5) {
    let n4 = { get(r3) {
      let o6 = this.__v_raw, s5 = G(o6), a6 = G(r3);
      e4 || (Ue(r3, a6) && ye(s5, "get", r3), ye(s5, "get", a6));
      let { has: l5 } = rn(s5), u4 = t5 ? Rn : e4 ? Dn : me;
      if (l5.call(s5, r3)) return u4(o6.get(r3));
      if (l5.call(s5, a6)) return u4(o6.get(a6));
      o6 !== s5 && o6.get(r3);
    }, get size() {
      let r3 = this.__v_raw;
      return !e4 && ye(G(r3), "iterate", at), Reflect.get(r3, "size", r3);
    }, has(r3) {
      let o6 = this.__v_raw, s5 = G(o6), a6 = G(r3);
      return e4 || (Ue(r3, a6) && ye(s5, "has", r3), ye(s5, "has", a6)), r3 === a6 ? o6.has(r3) : o6.has(r3) || o6.has(a6);
    }, forEach(r3, o6) {
      let s5 = this, a6 = s5.__v_raw, l5 = G(a6), u4 = t5 ? Rn : e4 ? Dn : me;
      return !e4 && ye(l5, "iterate", at), a6.forEach((p4, c5) => r3.call(o6, u4(p4), u4(c5), s5));
    } };
    return xn(n4, e4 ? { add: on("add"), set: on("set"), delete: on("delete"), clear: on("clear") } : { add(r3) {
      !t5 && !Fe(r3) && !lt(r3) && (r3 = G(r3));
      let o6 = G(this);
      return rn(o6).has.call(o6, r3) || (o6.add(r3), tt(o6, "add", r3, r3)), this;
    }, set(r3, o6) {
      !t5 && !Fe(o6) && !lt(o6) && (o6 = G(o6));
      let s5 = G(this), { has: a6, get: l5 } = rn(s5), u4 = a6.call(s5, r3);
      u4 || (r3 = G(r3), u4 = a6.call(s5, r3));
      let p4 = l5.call(s5, r3);
      return s5.set(r3, o6), u4 ? Ue(o6, p4) && tt(s5, "set", r3, o6, p4) : tt(s5, "add", r3, o6), this;
    }, delete(r3) {
      let o6 = G(this), { has: s5, get: a6 } = rn(o6), l5 = s5.call(o6, r3);
      l5 || (r3 = G(r3), l5 = s5.call(o6, r3));
      let u4 = a6 ? a6.call(o6, r3) : void 0, p4 = o6.delete(r3);
      return l5 && tt(o6, "delete", r3, void 0, u4), p4;
    }, clear() {
      let r3 = G(this), o6 = r3.size !== 0, s5 = void 0, a6 = r3.clear();
      return o6 && tt(r3, "clear", void 0, void 0, s5), a6;
    } }), ["keys", "values", "entries", Symbol.iterator].forEach((r3) => {
      n4[r3] = Eo(r3, e4, t5);
    }), n4;
  }
  function Br(e4, t5) {
    let n4 = bo(e4, t5);
    return (i8, r3, o6) => r3 === "__v_isReactive" ? !e4 : r3 === "__v_isReadonly" ? e4 : r3 === "__v_raw" ? i8 : Reflect.get(Jt(n4, r3) && r3 in i8 ? n4 : i8, r3, o6);
  }
  var So = { get: Br(false, false) };
  var Lo = { get: Br(true, false) };
  var qr = /* @__PURE__ */ new WeakMap();
  var _o = /* @__PURE__ */ new WeakMap();
  var Gr = /* @__PURE__ */ new WeakMap();
  var wo = /* @__PURE__ */ new WeakMap();
  function To(e4) {
    switch (e4) {
      case "Object":
      case "Array":
        return 1;
      case "Map":
      case "Set":
      case "WeakMap":
      case "WeakSet":
        return 2;
      default:
        return 0;
    }
  }
  function xo(e4) {
    return e4.__v_skip || !Object.isExtensible(e4) ? 0 : To(Ir(e4));
  }
  function Ur(e4) {
    return lt(e4) ? e4 : jr(e4, false, vo, So, qr);
  }
  function zr(e4) {
    return jr(e4, true, yo, Lo, Gr);
  }
  function jr(e4, t5, n4, i8, r3) {
    if (!St(e4) || e4.__v_raw && !(t5 && e4.__v_isReactive)) return e4;
    let o6 = r3.get(e4);
    if (o6) return o6;
    let s5 = xo(e4);
    if (s5 === 0) return e4;
    let a6 = new Proxy(e4, s5 === 2 ? i8 : n4);
    return r3.set(e4, a6), a6;
  }
  function ln(e4) {
    return lt(e4) ? ln(e4.__v_raw) : !!(e4 && e4.__v_isReactive);
  }
  function lt(e4) {
    return !!(e4 && e4.__v_isReadonly);
  }
  function Fe(e4) {
    return !!(e4 && e4.__v_isShallow);
  }
  function Co(e4) {
    return e4 ? !!e4.__v_raw : false;
  }
  function G(e4) {
    let t5 = e4 && e4.__v_raw;
    return t5 ? G(t5) : e4;
  }
  var me = (e4) => St(e4) ? Ur(e4) : e4;
  var Dn = (e4) => St(e4) ? zr(e4) : e4;
  function je(e4) {
    return e4 ? e4.__v_isRef === true : false;
  }
  function Ee(e4) {
    return Yr(e4, false);
  }
  function ue(e4) {
    return Yr(e4, true);
  }
  function Yr(e4, t5) {
    return je(e4) ? e4 : new Hn(e4, t5);
  }
  var Hn = class {
    constructor(t5, n4) {
      this.dep = new Ot(), this.__v_isRef = true, this.__v_isShallow = false, this._rawValue = n4 ? t5 : G(t5), this._value = n4 ? t5 : me(t5), this.__v_isShallow = n4;
    }
    get value() {
      return this.dep.track(), this._value;
    }
    set value(t5) {
      let n4 = this._rawValue, i8 = this.__v_isShallow || Fe(t5) || lt(t5);
      t5 = i8 ? t5 : G(t5), Ue(t5, n4) && (this._rawValue = t5, this._value = i8 ? t5 : me(t5), this.dep.trigger());
    }
  };
  function fn(e4) {
    e4.dep && e4.dep.trigger();
  }
  var Vn = class {
    constructor(t5, n4, i8) {
      this.fn = t5, this.setter = n4, this._value = void 0, this.dep = new Ot(this), this.__v_isRef = true, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Nt - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n4, this.isSSR = i8;
    }
    notify() {
      if (this.flags |= 16, !(this.flags & 8) && J !== this) return Nr(this, true), true;
    }
    get value() {
      let t5 = this.dep.track();
      return Dr(this), t5 && (t5.version = this.dep.version), this._value;
    }
    set value(t5) {
      this.setter && this.setter(t5);
    }
  };
  function De(e4, t5, n4 = false) {
    let i8, r3;
    return Zt(e4) ? i8 = e4 : (i8 = e4.get, r3 = e4.set), new Vn(i8, r3, n4);
  }
  var sn = {};
  var un = /* @__PURE__ */ new WeakMap();
  var st;
  function Ao(e4, t5 = false, n4 = st) {
    if (n4) {
      let i8 = un.get(n4);
      i8 || un.set(n4, i8 = []), i8.push(e4);
    }
  }
  function U3(e4, t5, n4 = Tr) {
    let { immediate: i8, deep: r3, once: o6, scheduler: s5, augmentJob: a6, call: l5 } = n4, u4 = (v2) => {
      (n4.onWarn || co)("Invalid watch source: ", v2, "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.");
    }, p4 = (v2) => r3 ? v2 : Fe(v2) || r3 === false || r3 === 0 ? nt(v2, 1) : nt(v2), c5, f6, m5, E5, M3 = false, h4 = false;
    if (je(e4) ? (f6 = () => e4.value, M3 = Fe(e4)) : ln(e4) ? (f6 = () => p4(e4), M3 = true) : Ge(e4) ? (h4 = true, M3 = e4.some((v2) => ln(v2) || Fe(v2)), f6 = () => e4.map((v2) => {
      if (je(v2)) return v2.value;
      if (ln(v2)) return p4(v2);
      if (Zt(v2)) return l5 ? l5(v2, 2) : v2();
    })) : Zt(e4) ? t5 ? f6 = l5 ? () => l5(e4, 2) : e4 : f6 = () => {
      if (m5) {
        Vr();
        try {
          m5();
        } finally {
          $r();
        }
      }
      let v2 = st;
      st = c5;
      try {
        return l5 ? l5(e4, 3, [E5]) : e4(E5);
      } finally {
        st = v2;
      }
    } : f6 = xr, t5 && r3) {
      let v2 = f6, x2 = r3 === true ? 1 / 0 : r3;
      f6 = () => nt(v2(), x2);
    }
    let b5 = uo(), H2 = () => {
      c5.stop(), b5 && b5.active && Cr(b5.effects, c5);
    };
    if (o6 && t5) {
      let v2 = t5;
      t5 = (...x2) => {
        v2(...x2), H2();
      };
    }
    let k2 = h4 ? new Array(e4.length).fill(sn) : sn, _2 = (v2) => {
      if (!(!(c5.flags & 1) || !c5.dirty && !v2)) if (t5) {
        let x2 = c5.run();
        if (r3 || M3 || (h4 ? x2.some((N2, R3) => Ue(N2, k2[R3])) : Ue(x2, k2))) {
          m5 && m5();
          let N2 = st;
          st = c5;
          try {
            let R3 = [x2, k2 === sn ? void 0 : h4 && k2[0] === sn ? [] : k2, E5];
            l5 ? l5(t5, 3, R3) : t5(...R3), k2 = x2;
          } finally {
            st = N2;
          }
        }
      } else c5.run();
    };
    return a6 && a6(_2), c5 = new Ft(f6), c5.scheduler = s5 ? () => s5(_2, false) : _2, E5 = (v2) => Ao(v2, false, c5), m5 = c5.onStop = () => {
      let v2 = un.get(c5);
      if (v2) {
        if (l5) l5(v2, 4);
        else for (let x2 of v2) x2();
        un.delete(c5);
      }
    }, t5 ? i8 ? _2(true) : k2 = c5.run() : s5 ? s5(_2.bind(null, true), true) : c5.run(), H2.pause = c5.pause.bind(c5), H2.resume = c5.resume.bind(c5), H2.stop = H2, H2;
  }
  function nt(e4, t5 = 1 / 0, n4) {
    if (t5 <= 0 || !St(e4) || e4.__v_skip || (n4 = n4 || /* @__PURE__ */ new Set(), n4.has(e4))) return e4;
    if (n4.add(e4), t5--, je(e4)) nt(e4.value, t5, n4);
    else if (Ge(e4)) for (let i8 = 0; i8 < e4.length; i8++) nt(e4[i8], t5, n4);
    else if (Ar(e4) || Et(e4)) e4.forEach((i8) => {
      nt(i8, t5, n4);
    });
    else if (Pr(e4)) {
      for (let i8 in e4) nt(e4[i8], t5, n4);
      for (let i8 of Object.getOwnPropertySymbols(e4)) Object.prototype.propertyIsEnumerable.call(e4, i8) && nt(e4[i8], t5, n4);
    }
    return e4;
  }
  var Qn = ["wrapper", "list", "item", "item-link", "clear", "pagination-wrapper", "pagination-next", "pagination-previous", "page-count", "empty", "sort-trigger", "dropdown-label", "loader", "items-count", "visible-count", "visible-count-from", "visible-count-to", "results-count", "facet-count", "page-button", "page-dots", "filters", "initial", "tag", "tag-field", "tag-value", "tag-operator", "tag-operator-equal", "tag-operator-not-equal", "tag-operator-contain", "tag-operator-not-contain", "tag-operator-start", "tag-operator-not-start", "tag-operator-end", "tag-operator-not-end", "tag-operator-greater", "tag-operator-greater-equal", "tag-operator-less", "tag-operator-less-equal", "tag-operator-empty", "tag-operator-not-empty", "tag-remove", "tag-group", "tag-group-remove", "condition-group", "condition-group-match", "condition-groups-match", "condition-group-add", "condition-groups-add", "condition-group-remove", "condition", "condition-match", "condition-field", "condition-operator", "condition-value", "condition-add", "condition-remove", "slider", "tabs", "tab-link", "select", "select-value", "nest-target", "nest-slugs", "scroll-anchor", "scroll-anchor-filter", "scroll-anchor-sort", "scroll-anchor-pagination", "previous-item", "next-item", "previous-empty", "next-empty"];
  var O2 = "text";
  var Ie = "number";
  var Pe = "date";
  var pn = "select-one";
  var dn = "select-multiple";
  var qn = "contain";
  var Gn = "not-contain";
  var Un = "start";
  var zn = "not-start";
  var jn = "end";
  var Yn = "not-end";
  var ct = "equal";
  var ut = "not-equal";
  var Dt = "greater";
  var Ht = "greater-equal";
  var Vt = "less";
  var $t = "less-equal";
  var ft = "empty";
  var pt = "not-empty";
  var _e = { field: { key: "field" }, fieldmatch: { key: "fieldmatch", values: ["and", "or"], defaultValue: "or" }, filtermatch: { key: "filtermatch", values: ["and", "or"], defaultValue: "or" }, conditionsmatch: { key: "conditionsmatch", values: ["and", "or"], defaultValue: "and" }, groupsmatch: { key: "groupsmatch", values: ["and", "or"], defaultValue: "and" }, fieldtype: { key: "fieldtype", values: ["number", "date"] }, reverse: { key: "reverse", values: ["true"] }, debounce: { key: "debounce", isNumeric: true }, ascclass: { key: "ascclass", defaultValue: `is-${i6}-asc` }, descclass: { key: "descclass", defaultValue: `is-${i6}-desc` }, activeclass: { key: "activeclass", defaultValue: `is-${i6}-active` }, dynamicdisabledclass: { key: "dynamicdisabledclass", defaultValue: `is-${i6}-dynamic-disabled` }, load: { key: "load", values: ["more", "infinite", "pagination", "all"] }, loadcount: { key: "loadcount", values: ["all"] }, threshold: { key: "threshold", defaultValue: "-20", isNumeric: true }, pagesiblings: { key: "pagesiblings", defaultValue: "1" }, pageboundary: { key: "pageboundary", defaultValue: "1" }, paginationdisabledclass: { key: "paginationdisabledclass", defaultValue: `is-${i6}-pagination-disabled` }, easing: { key: "easing" }, duration: { key: "duration", defaultValue: "1000", isNumeric: true }, showquery: { key: "showquery", values: ["true"] }, highlight: { key: "highlight", values: ["true"] }, highlightclass: { key: "highlightclass", defaultValue: `is-${i6}-highlight` }, emptyfacet: { key: "emptyfacet", values: ["hide", "add-class"] }, emptyfacetclass: { key: "emptyfacetclass", defaultValue: `is-${i6}-emptyfacet` }, operator: { key: "operator", values: [ct, ut, qn, Gn, Un, zn, jn, Yn, Ht, Dt, $t, Vt, ft, pt] }, fuzzy: { key: "fuzzy", isNumeric: true }, filteron: { key: "filteron", values: ["input", "change", "submit"], defaultValue: "input" }, allowsubmit: { key: "allowsubmit", values: ["true"] }, value: { key: "value" }, split: { key: "split" }, combine: { key: "combine" }, nest: { key: "nest" }, cache: { key: "cache", values: ["true"], defaultValue: "true" }, tagfield: { key: "tagfield" }, tagvalue: { key: "tagvalue" }, tagvalues: { key: "tagvalues", values: ["combined", "separate"], defaultValue: "combined" }, showtag: { key: "showtag", values: ["false"] }, formatdisplay: { key: "formatdisplay", values: ["true"] }, position: { key: "position", isNumeric: true, defaultValue: "1" }, repeat: { key: "repeat", isNumeric: true }, interactive: { key: "interactive", values: ["true"] }, itemsperpage: { key: "itemsperpage", isNumeric: true }, filteringclass: { key: "filteringclass", defaultValue: `is-${i6}-filtering` }, loadingclass: { key: "loadingclass", defaultValue: `is-${i6}-loading` }, sortingclass: { key: "sortingclass", defaultValue: `is-${i6}-sorting` }, startingclass: { key: "startingclass", defaultValue: `is-${i6}-starting` }, stagger: { key: "stagger", isNumeric: true }, resetix: { key: "resetix", values: ["true"] }, facetcount: { key: "facetcount" } };
  var Qr = { main: 0, medium: 1, small: 2, tiny: 3 };
  var Xn = { text: { single: { [qn]: [O2], [Gn]: [O2], [Un]: [O2], [zn]: [O2], [jn]: [O2], [Yn]: [O2], [ct]: [dn, pn, O2], [ut]: [dn, pn, O2], [ft]: [], [pt]: [] }, multiple: { [qn]: [O2], [Gn]: [O2], [Un]: [O2], [zn]: [O2], [jn]: [O2], [Yn]: [O2], [ct]: [dn, pn, O2], [ut]: [dn, pn, O2], [ft]: [], [pt]: [] } }, number: { single: { [ct]: [Ie, O2], [ut]: [Ie, O2], [Vt]: [Ie, O2], [$t]: [Ie, O2], [Dt]: [Ie, O2], [Ht]: [Ie, O2], [ft]: [], [pt]: [] }, multiple: { [ct]: [Ie, O2], [ut]: [Ie, O2], [Vt]: [Ie, O2], [$t]: [Ie, O2], [Dt]: [Ie, O2], [Ht]: [Ie, O2], [ft]: [], [pt]: [] } }, date: { single: { [ct]: [Pe, O2], [ut]: [Pe, O2], [Vt]: [Pe, O2], [$t]: [Pe, O2], [Dt]: [Pe, O2], [Ht]: [Pe, O2], [ft]: [], [pt]: [] }, multiple: { [ct]: [Pe, O2], [ut]: [Pe, O2], [Vt]: [Pe, O2], [$t]: [Pe, O2], [Dt]: [Pe, O2], [Ht]: [Pe, O2], [ft]: [], [pt]: [] } } };
  var mn = `--fs-${i6}-renderindex`;
  window.CSS?.registerProperty?.({ name: mn, syntax: "<number>", inherits: false, initialValue: "0" });
  var { getElementSelector: te, queryElement: w2, queryAllElements: oe, getSettingSelector: Me, getSettingAttributeName: Io, getClosestElement: Ns, getAttribute: y3, hasAttributeValue: be, getInstance: dt, getInstanceSelector: Os } = p2(i6, Qn, _e);
  var He = Io("value");
  var gn = (e4) => {
    let t5 = y3(e4, "split");
    return t5 === "true" ? " " : t5;
  };
  var Po = { wrapper: `.${i2.wrapper}`, list: `.${i2.list}`, item: `.${i2.item}`, "pagination-wrapper": `.${i2.paginationWrapper}`, "pagination-next": `.${i2.paginationNext}`, "pagination-previous": `.${i2.paginationPrevious}`, "page-count": `.${i2.pageCount}`, empty: `.${i2.emptyState}` };
  var ne = (e4, t5) => `:is(${Po[e4]}, ${te(e4, t5)})`;
  function ie(e4, t5) {
    let n4 = e4.closest(ne("wrapper"));
    if (!n4) return null;
    let i8 = n4.querySelector(ne("list"));
    return t5 === "wrapper" ? n4 : t5 === "list" ? i8 : t5 === "item" ? [...i8?.querySelectorAll(`:scope > ${ne(t5)}`) || []] : t5 === "page-count" ? n4.querySelector(ne(t5)) : t5 === "empty" ? n4.querySelector(`:scope > ${ne(t5)}`) : n4.querySelector(ne(t5));
  }
  var mt = (e4 = document) => [...e4.querySelectorAll(ne("wrapper"))];
  var Jn = (e4) => {
    let { href: t5 } = e4, { searchParams: n4 } = new URL(t5);
    return [...n4.entries()];
  };
  var ge = /* @__PURE__ */ new Map();
  var Wt = class {
    constructor(t5, n4, i8) {
      this.element = t5;
      this.list = n4;
      this.currentIndex = i8;
      let r3 = w2("item-link", { scope: t5 });
      if (M(r3) || (r3 = t5.querySelector("a")), this.href = r3?.href, this.highlightClass = y3(t5, "highlightclass"), this.startingClass = y3(t5, "startingclass"), this.stagger = y3(t5, "stagger"), this.href) try {
        this.url = new URL(this.href, window.location.origin);
      } catch {
      }
      this.collectFields();
    }
    id = crypto.randomUUID();
    href;
    url;
    startingClass;
    highlightClass;
    stagger;
    fields = {};
    fieldElements = {};
    nesting;
    collectFields() {
      this.fields = {}, this.fieldElements = {};
      let t5 = Me("field"), n4 = [...this.element.querySelectorAll(t5)];
      for (let i8 of n4) {
        let r3 = y3(i8, "field")?.trim();
        if (!r3) continue;
        let o6 = i8.textContent;
        if (!o6) continue;
        let s5 = y3(i8, "fieldtype", { filterInvalid: true }) || "text", a6 = s5 === "number" ? f(o6) : s5 === "date" ? Xt(o6) : o6.trim();
        if (a6 === void 0) continue;
        this.fieldElements[r3] ||= [], this.fieldElements[r3].push({ value: a6, element: i8, originalHTML: i8.innerHTML });
        let l5 = ne("list"), u4 = i8.closest(l5);
        if (this.list.listElement && u4 && u4 !== this.list.listElement) {
          this.fields[r3] ||= { type: s5, rawValue: [], value: [] };
          let c5 = this.fields[r3];
          if (c5.type !== s5 || !Array.isArray(c5.value) || !Array.isArray(c5.rawValue) || c5.value.some((f6) => f6 === a6) || c5.rawValue.some((f6) => f6 === o6)) continue;
          c5.value.push(a6), c5.rawValue.push(o6);
        } else this.fields[r3] ||= { fieldKey: r3, type: s5, rawValue: o6, value: a6 };
      }
    }
    highlight(t5) {
      if (this.list.highlight) for (let n4 in this.fields) {
        let i8 = this.fieldElements[n4];
        if (!i8) continue;
        let r3 = t5[n4];
        if (!r3) {
          for (let { element: o6, originalHTML: s5 } of i8) o6.innerHTML = s5;
          continue;
        }
        for (let { value: o6, element: s5, originalHTML: a6 } of i8) {
          s5.innerHTML = a6;
          let l5 = r3.find(({ fieldValue: c5 }) => c5 === o6);
          if (!l5) continue;
          let u4 = new RegExp(l5.filterValue, "gi"), p4 = (c5) => {
            for (let f6 of Array.from(c5.childNodes)) {
              if (f6.nodeType === Node.ELEMENT_NODE) {
                p4(f6);
                continue;
              }
              if (f6.nodeType !== Node.TEXT_NODE) continue;
              let m5 = f6.textContent || "";
              if (!u4.test(m5)) continue;
              let E5 = document.createElement("template");
              E5.innerHTML = m5.replace(u4, `<span class="${this.highlightClass}">$&</span>`), f6.replaceWith(E5.content);
            }
          };
          p4(s5);
        }
      }
    }
  };
  var _t = class {
    constructor(t5, n4, i8 = true) {
      this.wrapperElement = t5;
      this.pageIndex = n4;
      let r3 = ie(t5, "list");
      this.listElement = r3;
      let o6 = dt(r3 || t5);
      this.instance = o6, this.paginationWrapperElement = ie(t5, "pagination-wrapper"), this.paginationCountElement = ie(t5, "page-count"), this.emptyElement.value = ie(t5, "empty") || w2("empty", { instance: o6 }), this.initialElement = w2("initial", { instance: o6 }), this.loaderElement = w2("loader", { instance: o6 }), this.itemsCountElement = w2("items-count", { instance: o6 }), this.visibleCountElement = w2("visible-count", { instance: o6 }), this.visibleCountFromElement = w2("visible-count-from", { instance: o6 }), this.visibleCountToElement = w2("visible-count-to", { instance: o6 }), this.resultsCountElement = w2("results-count", { instance: o6 }), this.scrollAnchorElement = w2("scroll-anchor", { instance: o6 }), this.scrollAnchorFilterElement = w2("scroll-anchor-filter", { instance: o6 }), this.scrollAnchorSortElement = w2("scroll-anchor-sort", { instance: o6 }), this.scrollAnchorPaginationElement = w2("scroll-anchor-pagination", { instance: o6 }), this.cache = be(this.listOrWrapper, "cache", "true"), this.showQuery = be(this.listOrWrapper, "showquery", "true"), this.highlight = be(this.listOrWrapper, "highlight", "true");
      let s5 = ie(t5, "pagination-next");
      s5 && this.allPaginationNextElements.value.add(s5), oe("pagination-next", { instance: o6 }).forEach((c5) => this.allPaginationNextElements.value.add(c5));
      let a6 = ie(t5, "pagination-previous");
      a6 && this.allPaginationPreviousElements.value.add(a6), oe("pagination-previous", { instance: o6 }).forEach((c5) => this.allPaginationPreviousElements.value.add(c5));
      let l5 = ie(t5, "item");
      if (this.customItemsPerPage = y3(this.listOrWrapper, "itemsperpage"), this.initialItemsPerPage = this.customItemsPerPage || l5.length, this.itemsPerPage = Ee(this.initialItemsPerPage), r3) {
        let c5 = l5.map((f6, m5) => new Wt(f6, this, m5));
        this.items.value = c5, this.renderedItems = new Set(c5);
      }
      if (!i8) return;
      this.loadingSearchParamsData = this.#r().then((c5) => {
        this.searchParamsPrefix = c5?.split("_")[0];
      }), this.loadingPaginationElements = this.#i();
      let u4 = this.#n(), p4 = this.#t();
      this.destroy = () => {
        p4(), u4(), ge.delete(this.wrapperElement);
      };
    }
    items = ue([]);
    hooks = { start: { index: 0, callbacks: [], result: ue([]) }, filter: { index: 1, previous: "start", callbacks: [], result: ue([]) }, sort: { index: 2, previous: "filter", callbacks: [], result: ue([]) }, static: { index: 3, previous: "sort", callbacks: [], result: ue([]) }, pagination: { index: 4, previous: "static", callbacks: [], result: ue([]) }, beforeRender: { index: 5, previous: "pagination", callbacks: [], result: ue([]) }, render: { index: 6, previous: "beforeRender", callbacks: [], result: ue([]) }, afterRender: { index: 7, previous: "render", callbacks: [], result: ue([]) } };
    currentHook;
    triggeredHook;
    queuedHook;
    renderedItems = /* @__PURE__ */ new Set();
    instance;
    listElement;
    paginationWrapperElement;
    paginationCountElement;
    allPaginationPreviousElements = ue(/* @__PURE__ */ new Set());
    paginationPreviousCMSElement = De(() => [...this.allPaginationPreviousElements.value].filter(M).find((t5) => t5.classList.contains(i2.paginationPrevious)));
    allPaginationNextElements = ue(/* @__PURE__ */ new Set());
    paginationNextCMSElement = De(() => [...this.allPaginationNextElements.value].filter(M).find((t5) => t5.classList.contains(i2.paginationNext)));
    emptyElement = Ee();
    initialElement;
    loaderElement;
    itemsCountElement;
    resultsCountElement;
    visibleCountElement;
    visibleCountFromElement;
    visibleCountToElement;
    scrollAnchorElement;
    scrollAnchorFilterElement;
    scrollAnchorSortElement;
    scrollAnchorPaginationElement;
    initialItemsPerPage;
    customItemsPerPage;
    itemsPerPage;
    totalPages = De(() => Math.ceil(this.hooks.static.result.value.length / this.itemsPerPage.value));
    currentPage = Ee(1);
    filters = Ee({ groups: [] });
    allFieldsData = De(() => this.items.value.reduce((t5, n4) => {
      for (let [i8, r3] of Object.entries(n4.fields)) {
        t5[i8] ||= { type: r3.type, valueType: Array.isArray(r3.value) ? "multiple" : "single", rawValues: /* @__PURE__ */ new Set() };
        let o6 = Array.isArray(r3.rawValue) ? r3.rawValue : [r3.rawValue];
        for (let s5 of o6) t5[i8].rawValues.add(s5);
      }
      return t5;
    }, {}));
    sorting = Ee({});
    loading = Ee(false);
    hasInteracted = De(() => this.sorting.value.interacted || this.filters.value.groups.some((t5) => t5.conditions.some((n4) => n4.interacted)));
    hasFilters = De(() => this.filters.value.groups.some((t5) => t5.conditions.some((n4) => !!n4.value?.length)));
    showQuery;
    highlight;
    cache;
    webflowModules = /* @__PURE__ */ new Set();
    paginationSearchParam;
    searchParamsPrefix;
    loadingSearchParamsData;
    loadingPaginationElements;
    loadingPaginatedItems;
    readingFilters;
    settingFilters;
    destroy = () => {
    };
    watch = U3;
    effect = $;
    #t() {
      let t5 = [];
      this.addHook("render", async (i8) => {
        let r3 = 0, o6 = Promise.all(i8.map((s5, a6) => {
          let l5 = i8[a6 - 1], u4 = async () => {
            s5.element.style.setProperty(mn, `${r3}`), s5.element.classList.add(s5.startingClass), s5.stagger && (s5.element.style.transitionDelay = `${r3 * s5.stagger}ms`), l5 ? l5.element.after(s5.element) : this.listElement?.prepend(s5.element), s5.currentIndex = a6, r3 += 1, await new Promise(requestAnimationFrame), s5.element.classList.remove(s5.startingClass);
            let p4 = s5.element.getAnimations({ subtree: true });
            try {
              await Promise.all(p4.map((c5) => c5.finished));
            } catch {
            }
            s5.element.style.removeProperty(mn), s5.stagger && (s5.element.style.transitionDelay = "");
          };
          if (r(s5.currentIndex)) {
            if (this.renderedItems.delete(s5), s5.currentIndex !== a6) return u4();
          } else return u4();
        }));
        return this.renderedItems.forEach((s5) => {
          s5.element.remove(), s5.currentIndex = void 0;
        }), this.renderedItems = new Set(i8), await o6, i8;
      }), this.addHook("afterRender", async () => {
        w([...this.webflowModules]);
      });
      let n4 = (i8) => {
        let { previous: r3 } = this.hooks[i8];
        if (!r3) {
          let s5 = U3(this.items, () => this.triggerHook(i8), { immediate: true });
          t5.push(s5);
          return;
        }
        let o6 = U3(this.hooks[r3].result, async () => {
          if (await this.#e(i8), i8 === "afterRender" && (this.currentHook = void 0, this.triggeredHook = void 0, this.queuedHook)) {
            let { queuedHook: s5 } = this;
            this.queuedHook = void 0, this.triggerHook(s5);
          }
        });
        t5.push(o6), n4(r3);
      };
      return n4("afterRender"), () => {
        t5.forEach((i8) => i8()), t5.length = 0;
      };
    }
    #n() {
      let t5 = $(() => {
        this.itemsCountElement && (this.itemsCountElement.textContent = `${this.items.value.length}`);
      }), n4 = $(() => {
        if (!this.initialElement) return;
        let o6 = !this.hasInteracted.value || !this.hasFilters.value;
        this.wrapperElement.style.display = o6 ? "none" : "", this.initialElement.style.display = o6 ? "" : "none";
      }), i8 = $(() => {
        this.loaderElement && (this.loaderElement.style.display = this.loading.value ? "" : "none");
      }), r3 = U3([this.hooks.render.result, this.emptyElement], ([o6, s5]) => {
        let a6 = o6.length > 0;
        this.listElement && (this.listElement.style.display = a6 ? "" : "none"), s5 && (s5.style.display = a6 ? "none" : "");
      });
      return () => {
        t5.effect.stop(), n4.effect.stop(), i8.effect.stop(), r3();
      };
    }
    async #r() {
      let t5 = this.paginationNextCMSElement.value || this.paginationPreviousCMSElement.value;
      if (!t5) return;
      let n4 = Jn(t5);
      if (!n4.length) return;
      let i8, r3;
      if (n4.length === 1) {
        let [a6] = n4;
        if (!a6) return;
        [i8, r3] = a6;
      } else {
        let { origin: a6, pathname: l5 } = location, u4 = await U(a6 + l5);
        if (!u4) return;
        let c5 = u4.querySelectorAll(ne("wrapper"))[this.pageIndex];
        if (!c5) return;
        let f6 = ie(c5, "pagination-next");
        if (!f6) return;
        let [m5] = Jn(f6) || [];
        if (!m5) return;
        [i8] = m5, [, r3] = n4.find(([E5]) => E5 === i8) || [];
      }
      if (!i8 || !r3) return;
      let o6 = parseInt(r3), s5 = this.paginationNextCMSElement.value ? o6 - 1 : o6 + 1;
      return this.paginationSearchParam = i8, this.currentPage.value = s5, i8;
    }
    async #i() {
      await this.loadingSearchParamsData;
      let { origin: t5, pathname: n4 } = window.location, { wrapperElement: i8, listElement: r3, paginationWrapperElement: o6, paginationNextCMSElement: s5, paginationPreviousCMSElement: a6, emptyElement: l5, currentPage: u4, paginationSearchParam: p4, pageIndex: c5 } = this;
      await Promise.all([(async () => {
        if (s5.value) return;
        let f6 = u4.value;
        if (!f6 || f6 === 1 || !p4) return;
        let m5 = await U(`${t5}${n4}?${p4}=${f6 - 1}`);
        if (!m5) return;
        let M3 = mt(m5)[c5];
        if (!M3) return;
        let h4 = ie(M3, "pagination-next");
        if (!h4) return;
        let b5 = a6.value?.parentElement || o6;
        b5 && (h4.style.display = "none", b5.append(h4), this.allPaginationNextElements.value.add(h4));
      })(), (async () => {
        if (a6.value && l5.value || !p4) return;
        let f6 = await U(`${t5}${n4}?${p4}=9999`);
        if (!f6) return;
        let E5 = mt(f6)[c5];
        if (!E5) return;
        let M3 = ie(E5, "pagination-previous"), h4 = ie(E5, "empty");
        if (M3 && !a6.value) {
          let b5 = s5.value?.parentElement || o6;
          if (!b5) return;
          M3.style.display = "none", b5.prepend(M3), this.allPaginationPreviousElements.value.add(M3);
        }
        h4 && !l5.value && (h4.style.display = "none", i8.insertBefore(h4, r3?.nextSibling || null), l5.value = h4);
      })()]);
    }
    addHook(t5, n4, { forceTrigger: i8 } = {}) {
      let r3 = this.hooks[t5];
      return r3.callbacks.push(n4), i8 && this.triggerHook(t5), () => {
        r3.callbacks = r3.callbacks.filter((o6) => o6 !== n4);
      };
    }
    async #e(t5) {
      this.currentHook = t5;
      let n4 = this.hooks[t5], { previous: i8 } = n4, o6 = (i8 ? this.hooks[i8].result : void 0)?.value || this.items.value;
      for (let s5 of n4.callbacks) o6 = await s5(o6) || o6;
      n4.result.value = [...o6];
    }
    triggerHook(t5, { scrollToAnchor: n4, resetCurrentPage: i8 } = {}) {
      if (this.currentHook) {
        let r3 = this.hooks[t5].index;
        if (this.hooks[this.currentHook].index >= r3) if (this.queuedHook) {
          let s5 = this.hooks[this.queuedHook].index;
          this.queuedHook = r3 < s5 ? t5 : this.queuedHook;
        } else this.queuedHook = t5;
        return;
      }
      return this.triggeredHook = t5, this.currentHook = t5, n4 && this.scrollToAnchor(t5), i8 && (this.currentPage.value = 1), this.#e(t5);
    }
    createItem = (t5) => new Wt(t5, this);
    scrollToAnchor(t5) {
      let { scrollAnchorFilterElement: n4, scrollAnchorSortElement: i8, scrollAnchorPaginationElement: r3, scrollAnchorElement: o6 } = this, s5 = (t5 === "filter" ? n4 : t5 === "sort" ? i8 : t5 === "pagination" ? r3 : o6) || o6;
      s5 && s5.scrollIntoView({ behavior: "smooth" });
    }
    async getSearchParam(t5, n4 = true) {
      await this.loadingSearchParamsData;
      let { searchParams: i8 } = new URL(location.href);
      if (!n4) return i8.get(t5);
      let r3 = [this.instance, this.searchParamsPrefix, this.pageIndex.toString()];
      for (let o6 of r3) {
        if (!o6) continue;
        let s5 = `${o6}_${t5}`, a6 = i8.get(s5);
        if (a6) return a6;
      }
      return null;
    }
    async getAllSearchParams(t5 = true) {
      await this.loadingSearchParamsData;
      let { searchParams: n4 } = new URL(location.href);
      if (!t5) return [...n4.entries()];
      let i8 = /* @__PURE__ */ new Map(), r3 = [this.instance, this.searchParamsPrefix, this.pageIndex.toString()];
      for (let [o6, s5] of n4) for (let a6 of r3) {
        if (!a6 || !o6.startsWith(`${a6}_`)) continue;
        let l5 = o6.replace(`${a6}_`, "");
        i8.set(l5, s5);
        break;
      }
      return [...i8.entries()];
    }
    async setSearchParam(t5, n4, { usePrefix: i8 = true, useSearchParamsPrefix: r3 = false } = {}) {
      await this.loadingSearchParamsData;
      let o6 = new URL(location.href), s5 = t5;
      r3 ? s5 = `${this.searchParamsPrefix}_${t5}` : i8 && (s5 = `${this.instance || this.searchParamsPrefix || this.pageIndex.toString()}_${t5}`), n4 ? o6.searchParams.set(s5, n4) : o6.searchParams.delete(s5), history.replaceState({}, "", o6.toString());
    }
    get listOrWrapper() {
      return this.listElement || this.wrapperElement;
    }
  };
  var Xr = (e4, t5) => {
    let n4 = u2(t5), i8 = [...ge.values()].filter((o6) => o6 !== e4 && o6.instance && n4.includes(o6.instance));
    if (!i8.length) return;
    let r3 = i8.map((o6) => {
      let s5 = $(() => {
        if (!o6.items.value.length) return;
        let a6 = o6.items.value.map((l5) => (l5.currentIndex = void 0, e4.createItem(l5.element)));
        o6.renderedItems.clear(), o6.items.value = [], e4.items.value = [...e4.items.value, ...a6];
      });
      return () => s5.effect.stop();
    });
    return () => {
      r3.forEach((o6) => o6());
    };
  };
  var Si = o3(f2(), 1);
  var Zr = (e4) => {
    let t5 = $(() => {
      let n4 = e4.hooks.filter.result.value;
      e4.resultsCountElement && (e4.resultsCountElement.textContent = `${n4.length}`);
    });
    return () => t5.effect.stop();
  };
  var hn = (e4) => {
    let t5 = be(e4, "allowsubmit", "true"), n4 = v(e4, "submit", (r3) => {
      if (t5) return;
      r3.preventDefault(), r3.stopPropagation();
      let { activeElement: o6 } = document, s5 = matchMedia("(pointer: coarse)").matches, a6 = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
      (s5 || a6) && t(o6) && o6.blur();
    }), i8 = v(e4, "change", (r3) => {
      let { target: o6 } = r3;
      H(o6) && Jr(o6);
    });
    for (let r3 of e4.elements) {
      if (!H(r3)) continue;
      let { type: o6 } = r3;
      o6 !== "submit" && Jr(r3);
    }
    return () => {
      n4(), i8();
    };
  };
  var Jr = (e4) => {
    let t5 = y3(e4, "activeclass");
    switch (e4.type) {
      case "checkbox": {
        let { checked: n4 } = e4;
        S3(e4).classList.toggle(t5, n4);
        break;
      }
      case "radio": {
        let n4 = b3(e4);
        for (let i8 of n4) S3(i8).classList.toggle(t5, i8.checked);
        break;
      }
      default:
        e4.classList.toggle(t5, !!e4.value);
    }
  };
  var Kt = o3(f2(), 1);
  var Mo = o3(ti(), 1);
  var Zn = (e4, t5, n4) => {
    if (n4 === "date" || t5 === "date" || t5 === "time" || t5 === "datetime-local" || t5 === "month" || t5 === "week") {
      let i8 = Xt(e4);
      return i8 === void 0 || isNaN(i8.getTime()) ? null : i8;
    }
    if (n4 === "number" || t5 === "number" || t5 === "range") {
      let i8 = f(e4);
      return i8 === void 0 || isNaN(i8) ? null : i8;
    }
    return e4;
  };
  var yn = (e4, t5) => e4.split(t5).map((n4) => n4.trim()).filter(Boolean);
  var ko = /\[field=(?:"([^"]*)"|([^\]]+))\]/;
  var Fo = new RegExp(`^(${_e.operator.values.join("|")})`);
  var ni = _e.fieldmatch.values.join("|");
  var No = new RegExp(`\\[fieldmatch=(${ni}|"(${ni})")\\]`);
  var gt = (e4) => e4.value === "or" ? "or" : "and";
  var En = (e4) => {
    let t5, n4, i8, r3 = e4.match(Fo);
    r3 && (t5 = r3[1]);
    let o6 = e4.match(ko);
    o6 && (n4 = o6[1] || o6[2]);
    let s5 = e4.match(No);
    return s5 && (i8 = s5[2] || s5[1]), { op: t5, fieldKey: n4, fieldMatch: i8 };
  };
  var ri = (e4, t5, n4) => {
    let i8 = v(t5, "change", () => {
      let s5 = wt(e4, n4);
      if (!s5) return;
      let a6 = gt(t5);
      s5.conditionsMatch = a6;
    }), r3 = y3(t5, "dynamicdisabledclass"), o6 = $(() => {
      let s5 = n4.conditions.value.length <= 1;
      t5.setAttribute("aria-disabled", s5 ? "true" : "false"), t5.classList.toggle(r3, s5);
    });
    return () => {
      i8(), o6.effect.stop();
    };
  };
  var ii = (e4, t5, n4, i8) => v(t5, "click", () => {
    let o6 = l2(n4), s5 = er(e4, o6, i8);
    if (!s5) return;
    let a6 = i8.conditions.value, l5 = a6[a6.length - 2];
    l5 ? l5.element.after(s5.element) : i8.element.append(s5.element);
  });
  var Oo = (e4, t5, n4) => {
    let i8 = v(e4, "click", () => {
      n4.conditions.value.length <= 1 || t5.cleanup();
    }), r3 = y3(e4, "dynamicdisabledclass"), o6 = $(() => {
      let s5 = n4.conditions.value.length <= 1;
      e4.setAttribute("aria-disabled", s5 ? "true" : "false"), e4.classList.toggle(r3, s5);
    });
    return () => {
      i8(), o6.effect.stop();
    };
  };
  var Ro = (e4, t5, n4) => {
    let i8 = v(t5, "change", () => {
      let o6 = Ye(e4, n4);
      o6 && (o6.fieldKey = t5.value);
    }), r3 = $(() => {
      let o6 = false;
      for (let s5 of t5.options) {
        let a6 = !!e4.allFieldsData.value[s5.value];
        s5.style.display = a6 ? "" : "none", s5.disabled = !a6, !a6 && s5.selected && (s5.selected = false, o6 = true);
      }
      o6 && i4(t5, ["input", "change"]);
    });
    return () => {
      i8(), r3.effect.stop();
    };
  };
  var Do = (e4, t5, n4) => {
    let i8 = v(t5, "change", () => {
      let s5 = Ye(e4, n4);
      if (!s5) return;
      let { op: a6, fieldMatch: l5 = _e.fieldmatch.defaultValue } = En(t5.value);
      Object.assign(s5, { op: a6, fieldMatch: l5 });
    }), r3 = ([s5, a6]) => {
      let l5 = s5 ? a6[s5] : void 0, u4 = Object.keys(a6), p4 = false, { optionsData: c5, optionsDataByOp: f6, optionsToHide: m5, optionsToDisplay: E5 } = [...t5.options].reduce((h4, b5) => {
        let H2 = () => (h4.optionsToHide.push(b5), h4);
        if (!b5.value || !l5) return H2();
        let k2 = En(b5.value);
        if (!k2.op) return H2();
        let _2 = !k2.fieldKey;
        if (k2.fieldKey && (_2 = (k2.fieldKey === "*" ? u4 : u2(k2.fieldKey)).some((R3) => R3 === s5)), !_2 || !!!Xn[l5.type]?.[l5.valueType]?.[k2.op]) return H2();
        let x2 = { option: b5, ...k2 };
        return h4.optionsData.push(x2), h4.optionsDataByOp.set(k2.op, [...h4.optionsDataByOp.get(k2.op) || [], x2]), h4;
      }, { optionsData: [], optionsDataByOp: /* @__PURE__ */ new Map(), optionsToHide: [], optionsToDisplay: [] }), M3 = l5?.valueType === "multiple";
      for (let { op: h4, option: b5, fieldMatch: H2 = _e.fieldmatch.defaultValue } of c5) {
        let k2 = f6.get(h4) || [], _2;
        M3 ? _2 = k2.find((x2) => x2.fieldMatch === H2) || k2.find((x2) => x2.fieldMatch) || k2.find((x2) => !x2.fieldMatch) : _2 = k2.find((x2) => !x2.fieldMatch), _2?.option !== b5 ? m5.push(b5) : E5.push(b5);
      }
      for (let h4 of E5) h4.style.display = "", h4.disabled = false;
      for (let h4 of m5) h4.style.display = "none", h4.disabled = true, h4.selected && (h4.selected = false, p4 = true);
      p4 && i4(t5, ["input", "change"]);
    }, o6 = U3([() => Ye(e4, n4)?.fieldKey, e4.allFieldsData], (0, Kt.default)(r3, 0), { immediate: true });
    return () => {
      i8(), o6();
    };
  };
  var Ho = (e4, t5, n4, i8) => {
    let r3 = new Comment();
    t5.after(r3);
    let { instance: o6 } = e4, s5 = te("condition", { instance: o6 }), a6 = te("condition-value", { instance: o6 }), l5 = `:is(${a6}):not(:is(${s5}) :is(${a6}))`, u4 = oe("condition-value", { scope: n4 }), p4 = document.querySelectorAll(l5), c5 = /* @__PURE__ */ new Map();
    for (let _2 of u4) {
      if (!H(_2)) continue;
      let v2 = _2.type;
      c5.has(v2) || c5.set(v2, _2);
    }
    for (let _2 of p4) {
      if (!H(_2)) continue;
      let v2 = _2.type;
      if (c5.has(v2)) continue;
      let x2 = l2(_2);
      c5.set(v2, x2);
    }
    let f6, m5 = () => {
      if (e4.settingFilters || !f6) return;
      let _2 = Ye(e4, i8);
      if (!_2) return;
      e4.readingFilters = true;
      let v2 = c5.get(f6), x2 = y3(v2, "fuzzy"), N2 = gn(v2), R3 = oi(v2);
      i(R3) && N2 && (R3 = yn(R3, N2)), Object.assign(_2, { value: R3, fuzzyThreshold: x2, type: f6 }), e4.readingFilters = false;
    }, E5 = [...c5].map(([, _2]) => {
      let v2 = y3(_2, "filteron", { filterInvalid: true }), x2 = y3(_2, "debounce"), N2 = v2 === "submit" ? _2.form : _2, R3 = x2 ? (0, Kt.default)(m5, x2) : m5;
      return v(N2, v2, R3);
    }), M3 = ([_2, v2, x2]) => {
      let N2 = _2 ? x2[_2] : void 0, R3 = [];
      N2 && v2 && (R3 = Xn[N2.type]?.[N2.valueType]?.[v2] || []);
      let ae = f6;
      f6 = R3.find((V) => c5.has(V));
      for (let [V, Z] of c5) V === f6 ? r3.after(Z) : Z.remove();
      if (f6 && ae !== f6) {
        let V = c5.get(f6);
        o(V) ? V.selectedIndex = 0 : V.value = "", i4(V, ["input", "change"]);
      }
    }, h4 = ([_2, v2]) => {
      let x2 = [...c5.values()].filter(o);
      if (!x2.length) return;
      let N2 = f6 ? c5.get(f6) : void 0, ae = (_2 ? v2[_2] : void 0)?.rawValues || /* @__PURE__ */ new Set(), V = [...ae].sort((Z, Ne) => Z.localeCompare(Ne));
      for (let Z of x2) {
        let Ne = Z.value !== "" && !ae.has(Z.value);
        for (let he of [...Z.options]) he.value !== "" && he.remove();
        for (let he of V) {
          let Se = document.createElement("option");
          Se.value = he, Se.textContent = he, Z.append(Se);
        }
        Z === N2 && Ne && i4(Z, ["input", "change"]);
      }
    }, b5 = U3([() => Ye(e4, i8)?.fieldKey, () => Ye(e4, i8)?.op, e4.allFieldsData], (0, Kt.default)(M3, 0), { immediate: true }), H2 = U3([() => Ye(e4, i8)?.fieldKey, e4.allFieldsData], (0, Kt.default)(h4, 0), { immediate: true }), k2 = U3(() => Ye(e4, i8)?.value, (_2, v2) => {
      if (!e4.readingFilters) {
        _2 ??= Array.isArray(v2) ? [] : "";
        for (let x2 of c5.values()) E2(x2, _2, He);
      }
    });
    return () => {
      for (let _2 of E5) _2();
      b5(), H2(), k2();
    };
  };
  var oi = (e4) => {
    let t5 = e4.type, n4;
    switch (t5) {
      case "select-multiple": {
        n4 = [...e4.selectedOptions].map((i8) => i8.value).filter(Boolean);
        break;
      }
      case "date":
      case "month":
      case "week":
      case "time": {
        let { valueAsDate: i8, value: r3 } = e4;
        n4 = i8 ? i8.toISOString() : r3;
        break;
      }
      default:
        n4 = e4.value;
    }
    return n4;
  };
  var Ye = (e4, t5) => {
    let n4 = wt(e4, t5.conditionGroup);
    if (n4) return n4.conditions.find((i8) => i8.id === t5.id);
  };
  var er = (e4, t5, n4) => {
    let i8 = w2("condition-field", { scope: t5 });
    if (!o(i8)) return;
    let r3 = w2("condition-operator", { scope: t5 });
    if (!o(r3)) return;
    let o6 = w2("condition-value", { scope: t5 });
    if (!H(o6)) return;
    let s5 = crypto.randomUUID(), a6 = /* @__PURE__ */ new Set(), l5 = { id: s5, element: t5, conditionGroup: n4, cleanup: () => {
      for (let R3 of a6) R3();
      a6.clear(), t5.remove(), n4.conditions.value = n4.conditions.value.filter((R3) => R3.id !== s5);
      let x2 = wt(e4, n4);
      if (!x2) return;
      let N2 = x2.conditions.findIndex((R3) => R3.id === s5);
      N2 !== -1 && x2.conditions.splice(N2, 1);
    } }, u4 = i8.value, p4 = o6.type, c5 = oi(o6), f6 = y3(o6, "fuzzy"), m5 = y3(o6, "tagvalues", { filterInvalid: true }), { op: E5, fieldMatch: M3 } = En(r3.value);
    n4.conditions.value = [...n4.conditions.value, l5];
    let h4 = wt(e4, n4);
    if (!h4) return;
    h4.conditions.push({ id: s5, type: p4, fieldKey: u4, op: E5, value: c5, fuzzyThreshold: f6, fieldMatch: M3, showTag: true, interacted: true, tagValuesDisplay: m5 });
    let b5 = w2("condition-remove", { scope: t5 });
    if (b5) {
      let x2 = Oo(b5, l5, n4);
      a6.add(x2);
    }
    let H2 = Ro(e4, i8, l5);
    a6.add(H2);
    let k2 = Do(e4, r3, l5);
    a6.add(k2);
    let _2 = Ho(e4, o6, t5, l5);
    a6.add(_2);
    let v2 = U3(() => Ye(e4, l5), (x2) => {
      x2 || l5.cleanup();
    });
    return a6.add(v2), l5;
  };
  var si = (e4, t5, n4) => {
    let i8 = v(t5, "change", () => {
      e4.filters.value.groupsMatch = gt(t5);
    }), r3 = y3(t5, "dynamicdisabledclass"), o6 = $(() => {
      let s5 = n4.value.length <= 1;
      t5.setAttribute("aria-disabled", s5 ? "true" : "false"), t5.classList.toggle(r3, s5);
    });
    return () => {
      i8(), o6.effect.stop();
    };
  };
  var ai = (e4, t5, n4, i8, r3) => v(t5, "click", () => {
    let s5 = l2(n4), a6 = tr(e4, s5, r3);
    if (!a6) return;
    let l5 = r3.value[r3.value.length - 2];
    l5 ? l5.element.after(a6.element) : i8.append(a6.element);
  });
  var Vo = (e4, t5, n4) => {
    let i8 = v(e4, "click", () => {
      n4.value.length <= 1 || t5.cleanup();
    }), r3 = y3(e4, "dynamicdisabledclass"), o6 = $(() => {
      let s5 = n4.value.length <= 1;
      e4.setAttribute("aria-disabled", s5 ? "true" : "false"), e4.classList.toggle(r3, s5);
    });
    return () => {
      i8(), o6.effect.stop();
    };
  };
  var wt = (e4, t5) => e4.filters.value.groups.find((n4) => n4.id === t5.id);
  var tr = (e4, t5, n4) => {
    let i8 = w2("condition", { scope: t5 });
    if (!i8) return;
    let r3 = l2(i8), o6 = crypto.randomUUID(), s5 = /* @__PURE__ */ new Set(), a6 = { id: o6, element: t5, conditions: ue([]), cleanup: () => {
      for (let E5 of a6.conditions.value) E5.cleanup();
      for (let E5 of s5) E5();
      s5.clear(), t5.remove(), n4.value = n4.value.filter((E5) => E5.id !== o6);
      let m5 = e4.filters.value.groups.findIndex((E5) => E5.id === o6);
      m5 !== -1 && e4.filters.value.groups.splice(m5, 1);
    } }, l5 = "and", u4 = w2("condition-match", { scope: t5 });
    if (u4) {
      l5 = gt(u4);
      let m5 = ri(e4, u4, a6);
      s5.add(m5);
    }
    n4.value = [...n4.value, a6], e4.filters.value.groups.push({ id: o6, conditionsMatch: l5, conditions: [] });
    let p4 = w2("condition-add", { scope: t5 });
    if (p4) {
      let m5 = ii(e4, p4, r3, a6);
      s5.add(m5);
    }
    let c5 = w2("condition-group-remove", { scope: t5 });
    if (c5) {
      let m5 = Vo(c5, a6, n4);
      s5.add(m5);
    }
    er(e4, i8, a6);
    let f6 = U3(() => wt(e4, a6), (m5) => {
      m5 || a6.cleanup();
    });
    return s5.add(f6), a6;
  };
  var li = (e4, t5) => {
    let n4 = w2("condition-group", { scope: t5 });
    if (!n4) return;
    let i8 = n4.parentElement;
    if (!i8) return;
    let r3 = l2(n4), o6 = ue([]), s5 = /* @__PURE__ */ new Set(), a6 = hn(t5);
    s5.add(a6);
    let l5 = w2("condition-group-add", { scope: t5 }) || w2("condition-groups-add", { scope: t5 });
    if (l5) {
      let f6 = ai(e4, l5, r3, i8, o6);
      s5.add(f6);
    }
    let u4 = "and", p4 = w2("condition-group-match", { scope: t5 }) || w2("condition-groups-match", { scope: t5 });
    if (p4) {
      u4 = gt(p4);
      let f6 = si(e4, p4, o6);
      s5.add(f6);
    }
    e4.filters.value.groupsMatch = u4;
    let c5 = $o(e4);
    return s5.add(c5), tr(e4, n4, o6), () => {
      for (let f6 of o6.value) f6.cleanup();
      for (let f6 of s5) f6();
      s5.clear();
    };
  };
  var $o = (e4) => v(window, "click", (t5) => {
    let { target: n4 } = t5;
    if (!(n4 instanceof Element)) return;
    let { instance: i8, filters: r3 } = e4, o6 = te("clear", { instance: i8 });
    if (!n4?.closest(o6)) return;
    e4.settingFilters = true, r3.value.groups.splice(1);
    let a6 = r3.value.groups[0];
    if (!a6) return;
    a6.conditions.splice(1);
    let l5 = a6.conditions[0];
    if (!l5) return;
    let u4 = { value: Array.isArray(l5.value) ? [] : "", interacted: false };
    Object.assign(l5, u4), e4.settingFilters = false;
  });
  function nr(e4) {
    let t5 = new Blob([e4], { type: "text/javascript" }), n4 = URL.createObjectURL(t5), i8 = new Worker(n4);
    return URL.revokeObjectURL(n4), i8;
  }
  function rr() {
    return nr(`var Oe=Object.create;var Le=Object.defineProperty,Pe=Object.defineProperties,Ge=Object.getOwnPropertyDescriptor,Ve=Object.getOwnPropertyDescriptors,We=Object.getOwnPropertyNames,Fe=Object.getOwnPropertySymbols,Ye=Object.getPrototypeOf,Se=Object.prototype.hasOwnProperty,Ke=Object.prototype.propertyIsEnumerable;var Ee=(i,a,m)=>a in i?Le(i,a,{enumerable:!0,configurable:!0,writable:!0,value:m}):i[a]=m,Me=(i,a)=>{for(var m in a||(a={}))Se.call(a,m)&&Ee(i,m,a[m]);if(Fe)for(var m of Fe(a))Ke.call(a,m)&&Ee(i,m,a[m]);return i},Ie=(i,a)=>Pe(i,Ve(a));var Je=(i,a)=>()=>(a||i((a={exports:{}}).exports,a),a.exports);var Qe=(i,a,m,x)=>{if(a&&typeof a=="object"||typeof a=="function")for(let L of We(a))!Se.call(i,L)&&L!==m&&Le(i,L,{get:()=>a[L],enumerable:!(x=Ge(a,L))||x.enumerable});return i};var Ue=(i,a,m)=>(m=i!=null?Oe(Ye(i)):{},Qe(a||!i||!i.__esModule?Le(m,"default",{value:i,enumerable:!0}):m,i));var Ne=Je((He,_e)=>{((i,a)=>{typeof define=="function"&&define.amd?define([],a):typeof _e=="object"&&_e.exports?_e.exports=a():i.fuzzysort=a()})(He,i=>{"use strict";var a=(r,e)=>{if(!r||!e)return C;var n=w(r);ie(e)||(e=z(e));var o=n.bitflags;return(o&e._bitflags)!==o?C:Z(n,e)},m=(r,e,n)=>{if(!r)return n!=null&&n.all?ve(e,n):ye;var o=w(r),l=o.bitflags,s=o.containsSpace,t=J((n==null?void 0:n.threshold)||0),u=(n==null?void 0:n.limit)||pe,f=0,v=0,g=e.length;function O(ae){f<u?(de.add(ae),++f):(++v,ae._score>de.peek()._score&&de.replaceTop(ae))}if(n!=null&&n.key)for(var A=n.key,h=0;h<g;++h){var D=e[h],_=ge(D,A);if(_&&(ie(_)||(_=z(_)),(l&_._bitflags)===l)){var y=Z(o,_);y!==C&&(y._score<t||(y.obj=D,O(y)))}}else if(n!=null&&n.keys){var ne=n.keys,Y=ne.length;e:for(var h=0;h<g;++h){var D=e[h];{for(var B=0,d=0;d<Y;++d){var A=ne[d],_=ge(D,A);if(!_){se[d]=fe;continue}ie(_)||(_=z(_)),se[d]=_,B|=_._bitflags}if((l&B)!==l)continue}if(s)for(let p=0;p<o.spaceSearches.length;p++)S[p]=G;for(var d=0;d<Y;++d){if(_=se[d],_===fe){oe[d]=fe;continue}if(oe[d]=Z(o,_,!1,s),oe[d]===C){oe[d]=fe;continue}if(s)for(let b=0;b<o.spaceSearches.length;b++){if(E[b]>-1e3&&S[b]>G){var H=(S[b]+E[b])/4;H>S[b]&&(S[b]=H)}E[b]>S[b]&&(S[b]=E[b])}}if(s){for(let p=0;p<o.spaceSearches.length;p++)if(S[p]===G)continue e}else{var c=!1;for(let p=0;p<Y;p++)if(oe[p]._score!==G){c=!0;break}if(!c)continue}var V=new W(Y);for(let p=0;p<Y;p++)V[p]=oe[p];if(s){var M=0;for(let p=0;p<o.spaceSearches.length;p++)M+=S[p]}else{var M=G;for(let b=0;b<Y;b++){var y=V[b];if(y._score>-1e3&&M>G){var H=(M+y._score)/4;H>M&&(M=H)}y._score>M&&(M=y._score)}}if(V.obj=D,V._score=M,n!=null&&n.scoreFn){if(M=n.scoreFn(V),!M)continue;M=J(M),V._score=M}M<t||O(V)}}else for(var h=0;h<g;++h){var _=e[h];if(_&&(ie(_)||(_=z(_)),(l&_._bitflags)===l)){var y=Z(o,_);y!==C&&(y._score<t||O(y))}}if(f===0)return ye;for(var te=new Array(f),h=f-1;h>=0;--h)te[h]=de.poll();return te.total=f+v,te},x=(r,e="<b>",n="</b>")=>{for(var o=typeof e=="function"?e:void 0,l=r.target,s=l.length,t=r.indexes,u="",f=0,v=0,g=!1,O=[],A=0;A<s;++A){var h=l[A];if(t[v]===A){if(++v,g||(g=!0,o?(O.push(u),u=""):u+=e),v===t.length){o?(u+=h,O.push(o(u,f++)),u="",O.push(l.substr(A+1))):u+=h+n+l.substr(A+1);break}}else g&&(g=!1,o?(O.push(o(u,f++)),u=""):u+=n);u+=h}return o?O:u},L=r=>{typeof r=="number"?r=""+r:typeof r!="string"&&(r="");var e=q(r);return K(r,{_targetLower:e._lower,_targetLowerCodes:e.lowerCodes,_bitflags:e.bitflags})},I=()=>{re.clear(),$.clear()};class P{get indexes(){return this._indexes.slice(0,this._indexes.len).sort((e,n)=>e-n)}set indexes(e){return this._indexes=e}highlight(e,n){return x(this,e,n)}get score(){return N(this._score)}set score(e){this._score=J(e)}}class W extends Array{get score(){return N(this._score)}set score(e){this._score=J(e)}}var K=(r,e)=>{var o,l,s,t,u,f,v;let n=new P;return n.target=r,n.obj=(o=e.obj)!=null?o:C,n._score=(l=e._score)!=null?l:G,n._indexes=(s=e._indexes)!=null?s:[],n._targetLower=(t=e._targetLower)!=null?t:"",n._targetLowerCodes=(u=e._targetLowerCodes)!=null?u:C,n._nextBeginningIndexes=(f=e._nextBeginningIndexes)!=null?f:C,n._bitflags=(v=e._bitflags)!=null?v:0,n},N=r=>r===G?0:r>1?r:Math.E**(((-r+1)**.04307-1)*-2),J=r=>r===0?G:r>1?r:1-Math.pow(Math.log(r)/-2+1,1/.04307),X=r=>{typeof r=="number"?r=""+r:typeof r!="string"&&(r=""),r=r.trim();var e=q(r),n=[];if(e.containsSpace){var o=r.split(/\\s+/);o=[...new Set(o)];for(var l=0;l<o.length;l++)if(o[l]!==""){var s=q(o[l]);n.push({lowerCodes:s.lowerCodes,_lower:o[l].toLowerCase(),containsSpace:!1})}}return{lowerCodes:e.lowerCodes,_lower:e._lower,containsSpace:e.containsSpace,bitflags:e.bitflags,spaceSearches:n}},z=r=>{if(r.length>999)return L(r);var e=re.get(r);return e!==void 0||(e=L(r),re.set(r,e)),e},w=r=>{if(r.length>999)return X(r);var e=$.get(r);return e!==void 0||(e=X(r),$.set(r,e)),e},ve=(r,e)=>{var n=[];n.total=r.length;var o=(e==null?void 0:e.limit)||pe;if(e!=null&&e.key)for(var l=0;l<r.length;l++){var s=r[l],t=ge(s,e.key);if(t!=C){ie(t)||(t=z(t));var u=K(t.target,{_score:t._score,obj:s});if(n.push(u),n.length>=o)return n}}else if(e!=null&&e.keys)for(var l=0;l<r.length;l++){for(var s=r[l],f=new W(e.keys.length),v=e.keys.length-1;v>=0;--v){var t=ge(s,e.keys[v]);if(!t){f[v]=fe;continue}ie(t)||(t=z(t)),t._score=G,t._indexes.len=0,f[v]=t}if(f.obj=s,f._score=G,n.push(f),n.length>=o)return n}else for(var l=0;l<r.length;l++){var t=r[l];if(t!=C&&(ie(t)||(t=z(t)),t._score=G,t._indexes.len=0,n.push(t),n.length>=o))return n}return n},Z=(r,e,n=!1,o=!1)=>{if(n===!1&&r.containsSpace)return R(r,e,o);for(var l=r._lower,s=r.lowerCodes,t=s[0],u=e._targetLowerCodes,f=s.length,v=u.length,h=0,g=0,O=0;;){var A=t===u[g];if(A){if(U[O++]=g,++h,h===f)break;t=s[h]}if(++g,g>=v)return C}var h=0,D=!1,_=0,y=e._nextBeginningIndexes;y===C&&(y=e._nextBeginningIndexes=ee(e.target)),g=U[0]===0?0:y[U[0]-1];var ne=0;if(g!==v)for(;;)if(g>=v){if(h<=0||(++ne,ne>200))break;--h;var Y=T[--_];g=y[Y]}else{var A=s[h]===u[g];if(A){if(T[_++]=g,++h,h===f){D=!0;break}++g}else g=y[g]}var B=f<=1?-1:e._targetLower.indexOf(l,U[0]),d=!!~B,H=d?B===0||e._nextBeginningIndexes[B-1]===B:!1;if(d&&!H){for(var c=0;c<y.length;c=y[c])if(!(c<=B)){for(var V=0;V<f&&s[V]===e._targetLowerCodes[c+V];V++);if(V===f){B=c,H=!0;break}}}var M=p=>{for(var b=0,Te=0,j=1;j<f;++j)p[j]-p[j-1]!==1&&(b-=p[j],++Te);var qe=p[f-1]-p[0]-(f-1);if(b-=(12+qe)*Te,p[0]!==0&&(b-=p[0]*p[0]*.2),!D)b*=1e3;else{for(var be=1,j=y[0];j<v;j=y[j])++be;be>24&&(b*=(be-24)*10)}return b-=(v-f)/2,d&&(b/=1+f*f*1),H&&(b/=1+f*f*1),b-=(v-f)/2,b};if(D)if(H){for(var c=0;c<f;++c)U[c]=B+c;var te=U,ae=M(U)}else var te=T,ae=M(T);else{if(d)for(var c=0;c<f;++c)U[c]=B+c;var te=U,ae=M(te)}e._score=ae;for(var c=0;c<f;++c)e._indexes[c]=te[c];e._indexes.len=f;let he=new P;return he.target=e.target,he._score=e._score,he._indexes=e._indexes,he},R=(r,e,n)=>{for(var o=new Set,l=0,s=C,t=0,u=r.spaceSearches,f=u.length,v=0,g=()=>{for(let H=v-1;H>=0;H--)e._nextBeginningIndexes[F[H*2+0]]=F[H*2+1]},O=!1,d=0;d<f;++d){E[d]=G;var A=u[d];if(s=Z(A,e),n){if(s===C)continue;O=!0}else if(s===C)return g(),C;var h=d===f-1;if(!h){var D=s._indexes,_=!0;for(let c=0;c<D.len-1;c++)if(D[c+1]-D[c]!==1){_=!1;break}if(_){var y=D[D.len-1]+1,ne=e._nextBeginningIndexes[y-1];for(let c=y-1;c>=0&&ne===e._nextBeginningIndexes[c];c--)e._nextBeginningIndexes[c]=y,F[v*2+0]=c,F[v*2+1]=ne,v++}}l+=s._score/f,E[d]=s._score/f,s._indexes[0]<t&&(l-=(t-s._indexes[0])*2),t=s._indexes[0];for(var Y=0;Y<s._indexes.len;++Y)o.add(s._indexes[Y])}if(n&&!O)return C;g();var B=Z(r,e,!0);if(B!==C&&B._score>l){if(n)for(var d=0;d<f;++d)E[d]=B._score/f;return B}n&&(s=e),s._score=l;var d=0;for(let H of o)s._indexes[d++]=H;return s._indexes.len=d,s},k=r=>r.replace(new RegExp("\\\\p{Script=Latin}+","gu"),e=>e.normalize("NFD")).replace(/[\\u0300-\\u036f]/g,""),q=r=>{r=k(r);for(var e=r.length,n=r.toLowerCase(),o=[],l=0,s=!1,t=0;t<e;++t){var u=o[t]=n.charCodeAt(t);if(u===32){s=!0;continue}var f=u>=97&&u<=122?u-97:u>=48&&u<=57?26:u<=127?30:31;l|=1<<f}return{lowerCodes:o,bitflags:l,containsSpace:s,_lower:n}},me=r=>{for(var e=r.length,n=[],o=0,l=!1,s=!1,t=0;t<e;++t){var u=r.charCodeAt(t),f=u>=65&&u<=90,v=f||u>=97&&u<=122||u>=48&&u<=57,g=f&&!l||!s||!v;l=f,s=v,g&&(n[o++]=t)}return n},ee=r=>{r=k(r);for(var e=r.length,n=me(r),o=[],l=n[0],s=0,t=0;t<e;++t)l>t?o[t]=l:(l=n[++s],o[t]=l===void 0?e:l);return o},re=new Map,$=new Map,U=[],T=[],F=[],S=[],E=[],se=[],oe=[],ge=(r,e)=>{var n=r[e];if(n!==void 0)return n;if(typeof e=="function")return e(r);var o=e;Array.isArray(e)||(o=e.split("."));for(var l=o.length,s=-1;r&&++s<l;)r=r[o[s]];return r},ie=r=>typeof r=="object"&&typeof r._bitflags=="number",pe=1/0,G=-pe,ye=[];ye.total=0;var C=null,fe=L(""),De=r=>{var e=[],n=0,o={},l=s=>{for(var t=0,u=e[t],f=1;f<n;){var v=f+1;t=f,v<n&&e[v]._score<e[f]._score&&(t=v),e[t-1>>1]=e[t],f=1+(t<<1)}for(var g=t-1>>1;t>0&&u._score<e[g]._score;g=(t=g)-1>>1)e[t]=e[g];e[t]=u};return o.add=(s=>{var t=n;e[n++]=s;for(var u=t-1>>1;t>0&&s._score<e[u]._score;u=(t=u)-1>>1)e[t]=e[u];e[t]=s}),o.poll=(s=>{if(n!==0){var t=e[0];return e[0]=e[--n],l(),t}}),o.peek=(s=>{if(n!==0)return e[0]}),o.replaceTop=(s=>{e[0]=s,l()}),o},de=De();return{single:a,go:m,prepare:L,cleanup:I}})});var ue=i=>typeof i=="string",ke=i=>typeof i=="number";var we=i=>i===void 0,Q=i=>i instanceof Date;var le=i=>{if(Q(i))return i;if(i==="")return;let a=new Date(i);if(!isNaN(a.getTime()))return a};var xe=i=>{if(ke(i))return i;if(Q(i))return i.getTime();if(i)return parseFloat(i.replace(/[^0-9.-]+/g,""))};var Ce=(i,a=!0)=>i?i.split(",").reduce((x,L)=>{let I=L.trim();return(!a||I)&&x.push(I),x},[]):[];var Ae=Ue(Ne(),1),ce=(i,a,m)=>{if(m==="date"||a==="date"||a==="time"||a==="datetime-local"||a==="month"||a==="week"){let x=le(i);return x===void 0||isNaN(x.getTime())?null:x}if(m==="number"||a==="number"||a==="range"){let x=xe(i);return x===void 0||isNaN(x)?null:x}return i},Be=(i,a,m)=>{var I;typeof i!=typeof a&&(Q(i)?a=le(a)||a:Q(a)&&(i=le(i)||i));let x=Q(i)?i.getTime():ue(i)?i.toLowerCase():i,L=Q(a)?a.getTime():ue(a)?a.toLowerCase():a;if(m){let P=m/100,W=(I=Ae.single(L.toString(),x.toString()))==null?void 0:I.score;return!!W&&W>=P}return x===L},ze=(i,a,m)=>{var I,P;let x,L;return Q(i)||Q(a)?(x=(I=le(i))==null?void 0:I.getTime(),L=(P=le(a))==null?void 0:P.getTime()):ue(i)||ue(a)?(x=xe(i),L=xe(a)):(x=i,L=a),we(x)||we(L)?!1:m==="greater"?x>L:m==="greater-equal"?x>=L:m==="less"?x<L:m==="less-equal"?x<=L:!1};self.onmessage=i=>{let{filters:a,items:m}=i.data,x=a.groups.reduce((I,P)=>{let W=P.conditions.reduce((K,N)=>{let{op:J,value:X,fieldKey:z}=N;return!z||!J||J!=="empty"&&J!=="not-empty"&&(X===""||Array.isArray(X)&&!X.length)||K.push(N),K},[]);return W.length&&I.push(Ie(Me({},P),{validConditions:W})),I},[]),L=m.filter(I=>{let P=W=>{let K=N=>{let J=z=>{let{op:w,filterMatch:ve,fieldMatch:Z}=N,R=I.fields[z];if(!R)return!1;let k=R.value,q=N.value;if(w==="empty")return Array.isArray(k)?!k.length:!k;if(w==="not-empty")return Array.isArray(k)?!!k.length:!!k;let me=w==null?void 0:w.startsWith("not-"),ee=(T,F,S)=>{var se;let E=!1;return w==="equal"||w==="not-equal"?E=Be(T,S,N.fuzzyThreshold):w==="start"||w==="not-start"?E=T.toString().toLowerCase().startsWith(F.toLowerCase()):w==="end"||w==="not-end"?E=T.toString().toLowerCase().endsWith(F.toLowerCase()):w==="contain"||w==="not-contain"?E=T.toString().toLowerCase().includes(F.toLowerCase()):(w==="greater"||w==="greater-equal"||w==="less"||w==="less-equal")&&(E=ze(T,S,w)),E&&(w==="equal"||w==="contain")&&((se=I.matchedFields)[z]||(se[z]=[]),I.matchedFields[z].push({fieldValue:T,filterValue:F})),me?!E:E},re=Array.isArray(q),$=Array.isArray(k);if(k===""||$&&!k.length)return me;if(re&&$){let T=F=>{let S=ce(F,N.type,R.type);return S===null?!1:Z==="and"?k.every(E=>ee(E,F,S)):k.some(E=>ee(E,F,S))};return ve==="and"?q.every(T):q.some(T)}if(re&&!$){let T=F=>{let S=ce(F,N.type,R.type);return S===null?!1:ee(k,F,S)};return ve==="and"?q.every(T):q.some(T)}if(!re&&$){let T=ce(q,N.type,R.type);return T===null?!1:Z==="and"?k.every(F=>ee(F,q,T)):k.some(F=>ee(F,q,T))}if(!re&&!$){let T=ce(q,N.type,R.type);return T===null?!1:ee(k,q,T)}return!1},X=N.fieldKey==="*"?Object.keys(I.fields):Ce(N.fieldKey);return N.fieldMatch==="and"?X.every(J):X.some(J)};return W.conditionsMatch==="or"?W.validConditions.some(K):W.validConditions.every(K)};return a.groupsMatch==="or"?x.some(P):x.every(P)});self.postMessage(L)};
`);
  }
  var Wo = navigator.hardwareConcurrency || 4;
  var Ko = Array.from({ length: Wo }, () => new rr());
  var ci = Ko.slice();
  var ui = [];
  var fi = (e4, t5) => {
    let n4 = new AbortController(), { signal: i8 } = n4, r3 = () => {
      n4.abort();
      let o6 = ui.shift();
      o6 ? fi(e4, o6) : ci.push(e4);
    };
    e4.addEventListener("message", (o6) => {
      t5.resolve(o6.data), r3();
    }, { signal: i8, once: true }), e4.addEventListener("error", (o6) => {
      t5.reject(o6), r3();
    }, { signal: i8, once: true }), e4.postMessage(t5.data);
  };
  var Bo = (e4) => {
    let t5 = ci.pop();
    t5 ? fi(t5, e4) : ui.push(e4);
  };
  var qo = (e4) => new Promise((t5, n4) => {
    Bo({ data: e4, resolve: t5, reject: n4 });
  });
  var bn = async (e4, t5, n4) => {
    let i8 = /* @__PURE__ */ new Map(), r3 = t5.map((a6) => {
      i8.set(a6.id, a6);
      let { id: l5, fields: u4 } = a6;
      return { id: l5, fields: u4, matchedFields: {} };
    }), s5 = (await qo({ items: r3, filters: G(e4) })).map(({ id: a6, matchedFields: l5 }) => {
      let u4 = i8.get(a6);
      return i8.delete(a6), n4 && u4.highlight(l5), u4;
    });
    return n4 && i8.forEach((a6) => a6.highlight({})), s5;
  };
  var ir = (e4, t5, n4 = false) => {
    let i8 = e4.type, r3 = Sn(e4), o6 = `${t5}_${r3}`, s5 = y3(e4, "tagfield"), a6 = Go(e4), l5 = y3(e4, "tagvalues", { filterInvalid: true }), u4 = y3(e4, "filtermatch", { filterInvalid: true }), p4 = y3(e4, "fieldmatch", { filterInvalid: true }), c5 = y3(e4, "fuzzy"), f6 = !be(e4, "showtag", "false"), m5 = gn(e4), E5 = f5(e4, He);
    return i(E5) && m5 && (E5 = yn(E5, m5)), { id: o6, fieldKey: t5, type: i8, op: r3, value: E5, filterMatch: u4, fieldMatch: p4, fuzzyThreshold: c5, interacted: n4, tagCustomField: s5, tagCustomValues: a6, tagValuesDisplay: l5, showTag: f6 };
  };
  var pi = (e4, t5, n4) => {
    e4.settingFilters = true;
    for (let { fieldKey: i8, value: r3, op: o6, type: s5 } of n4) {
      let a6 = `:is(input[type="${s5}"], select, textarea)`, l5 = Me("field", i8), u4 = `:is(${Me("operator", o6)}, :not(${Me("operator")}))`, p4 = [a6, l5, u4].join(""), c5 = t5.querySelector(p4);
      H(c5) && E2(c5, r3, He);
    }
    e4.settingFilters = false;
  };
  var Sn = (e4) => {
    let t5 = e4.type, i8 = ["text", "password", "email", "tel", "url", "search", "color"].includes(t5) ? "contain" : "equal";
    return y3(e4, "operator", { filterInvalid: true }) || i8;
  };
  var or = (e4, t5, n4, i8 = false) => {
    e4.readingFilters = true;
    let r3 = { id: n4.toString(), conditions: [], conditionsMatch: y3(t5, "conditionsmatch", { filterInvalid: true }) };
    for (let o6 of t5.elements) {
      if (!H(o6)) continue;
      let { type: s5 } = o6;
      if (s5 === "submit") continue;
      let a6 = y3(o6, "field")?.trim();
      if (!a6) continue;
      let l5 = ir(o6, a6, i8);
      r3.conditions.some((u4) => u4.fieldKey === a6 && u4.op === l5.op) || r3.conditions.push(l5);
    }
    return e4.readingFilters = false, r3;
  };
  var Go = (e4) => {
    let t5;
    switch (e4.type) {
      case "checkbox": {
        let i8 = y2(e4.name, e4.form, He);
        if (i8?.length) {
          for (let o6 of i8) {
            let s5 = o6.getAttribute(He) ?? o6.value;
            if (!s5) continue;
            let a6 = y3(o6, "tagvalue");
            a6 && (t5 ||= /* @__PURE__ */ new Map(), t5.set(s5, a6));
          }
          break;
        }
        let r3 = y3(e4, "tagvalue");
        if (!r3) break;
        t5 = /* @__PURE__ */ new Map([["true", r3]]);
        break;
      }
      case "radio": {
        let i8 = b3(e4);
        if (!i8?.length) break;
        for (let r3 of i8) {
          let o6 = r3.getAttribute(He) ?? r3.value;
          if (!o6) continue;
          let s5 = y3(r3, "tagvalue");
          s5 && (t5 ||= /* @__PURE__ */ new Map(), t5.set(o6, s5));
        }
        break;
      }
    }
    return t5;
  };
  var sr = o3(f2(), 1);
  var di = (e4, t5, n4) => {
    let i8 = /* @__PURE__ */ new Map(), r3 = (s5) => {
      let a6 = t(s5), l5 = o(s5);
      if (!a6 && !l5) return;
      let u4 = a6 ? Uo(e4, s5, n4) : zo(e4, s5, n4);
      if (!u4) return;
      let p4 = U3(e4.items, (f6) => u4({ items: f6 })), c5 = U3(e4.filters, (f6) => u4({ filters: f6 }), { deep: true, immediate: true });
      return () => {
        p4(), c5();
      };
    };
    for (let s5 of [...t5.elements]) {
      let a6 = r3(s5);
      i8.set(s5, a6);
    }
    let o6 = new MutationObserver((s5) => {
      for (let { addedNodes: a6, removedNodes: l5 } of s5) {
        for (let u4 of a6) {
          if (!u(u4)) continue;
          let p4 = [u4, ...u4.querySelectorAll("input, select")];
          for (let c5 of p4) {
            if (i8.has(c5)) continue;
            let f6 = r3(c5);
            i8.set(c5, f6);
          }
        }
        for (let u4 of l5) {
          if (!u(u4)) continue;
          let p4 = [u4, ...u4.querySelectorAll("input, select")];
          for (let c5 of p4) i8.get(c5)?.(), i8.delete(c5);
        }
      }
    });
    return o6.observe(t5, { childList: true, subtree: true }), () => {
      o6.disconnect();
      for (let [, s5] of i8) s5?.();
    };
  };
  var Uo = (e4, t5, n4) => {
    let i8 = y3(t5, "field")?.trim();
    if (!i8) return;
    let r3 = w2("facet-count", { scope: t5.parentElement });
    o(r3) && (r3 = null);
    let o6 = t5.closest(Me("emptyfacet", "hide")), s5 = t5.closest(Me("emptyfacet", "add-class"));
    if (!r3 && !o6 && !s5) return;
    let a6 = t5.type, l5 = Sn(t5), u4 = y3(s5, "emptyfacetclass"), c5 = a6 === "checkbox" && !y2(t5.name, t5.form, He)?.length ? y3(t5, "value") || "true" : y3(t5, "value") || t5.value, f6;
    return (0, sr.default)(async ({ filters: E5 = e4.filters.value, items: M3 = e4.items.value }) => {
      await f6, f6 = mi({ filters: E5, items: M3, fieldKey: i8, op: l5, groupIndex: n4, value: c5 });
      let h4 = await f6;
      if (!h4) return;
      let b5 = h4.length > 0;
      r3 && (r3.textContent = `${h4.length}`), o6 && (o6.style.display = b5 ? "" : "none"), s5 && s5.classList.toggle(u4, !b5);
    }, 0);
  };
  var zo = (e4, t5, n4) => {
    let i8 = y3(t5, "field")?.trim();
    if (!i8) return;
    let r3 = Sn(t5), o6 = y3(t5, "emptyfacet", { filterInvalid: true }) === "hide", s5 = t5.matches(te("facet-count")) || t5.matches(Me("facetcount"));
    if (!o6 && !s5) return;
    let a6 = /* @__PURE__ */ new Map(), l5;
    return (0, sr.default)(async ({ filters: p4 = e4.filters.value, items: c5 = e4.items.value }) => {
      await l5, l5 = Promise.all([...t5.options].map(async (f6) => {
        let { value: m5 } = f6;
        if (!m5) return;
        a6.has(f6) || a6.set(f6, f6.text);
        let E5 = await mi({ filters: p4, items: c5, fieldKey: i8, op: r3, groupIndex: n4, value: m5 });
        if (!E5) return;
        let M3 = !E5.length;
        if (s5) {
          let h4 = a6.get(f6) || "";
          f6.text = `${h4} (${E5.length})`;
        }
        o6 && !f6.selected && (f6.hidden = M3, f6.disabled = M3);
      }));
    }, 0);
  };
  var mi = ({ filters: e4, items: t5, fieldKey: n4, op: i8, groupIndex: r3, value: o6 }) => {
    let s5 = structuredClone(G(e4)), a6 = s5.groups[r3];
    if (!a6) return;
    let { conditions: l5 = [] } = a6, u4 = l5.findIndex((c5) => c5.fieldKey === n4 && c5.op === i8), p4 = l5[u4];
    if (p4) return Array.isArray(p4.value) ? p4.filterMatch === "and" ? p4.value.push(o6) : p4.value = [o6] : p4.value = o6, bn(s5, t5);
  };
  var gi = (e4, t5) => {
    let n4 = t5.map((i8, r3) => jo(e4, i8, r3));
    return () => {
      for (let i8 of n4) i8();
    };
  };
  var jo = (e4, t5, n4) => {
    let i8 = /* @__PURE__ */ new Map(), r3 = hn(t5), o6 = Yo(e4, t5, n4, i8), s5 = Qo(e4, n4, i8), a6 = y3(t5, "groupsmatch", { filterInvalid: true });
    e4.filters.value.groupsMatch ||= a6, e4.filters.value.groups[n4] = or(e4, t5, n4);
    let l5 = U3(() => e4.filters.value.groups[n4]?.conditions, (p4) => {
      e4.readingFilters || pi(e4, t5, p4);
    }, { deep: true }), u4 = di(e4, t5, n4);
    return () => {
      r3(), o6(), s5(), l5(), u4();
    };
  };
  var Yo = (e4, t5, n4, i8) => {
    let r3 = y3(t5, "filteron", { filterInvalid: true });
    return r3 === "submit" ? v(t5, "submit", () => {
      e4.readingFilters = true, e4.filters.value.groups[n4] = or(e4, t5, n4, true), e4.readingFilters = false;
    }) : v(t5, r3, (o6) => {
      if (e4.settingFilters) return;
      let { target: s5 } = o6;
      if (!H(s5)) return;
      let a6 = y3(s5, "field")?.trim();
      if (!a6) return;
      let l5 = ir(s5, a6, true), u4 = () => {
        let m5 = e4.filters.value.groups[n4]?.conditions || [], E5 = m5.findIndex((M3) => M3.fieldKey === a6 && M3.op === l5.op);
        e4.readingFilters = true, E5 >= 0 ? m5[E5] = l5 : m5.push(l5), e4.readingFilters = false;
      }, p4 = `${a6}_${l5.op}`, c5 = i8.get(p4);
      c5 && clearTimeout(c5);
      let f6 = y3(s5, "debounce");
      if (r(f6) && !isNaN(f6)) {
        let m5 = window.setTimeout(u4, f6);
        i8.set(p4, m5);
        return;
      }
      u4();
    });
  };
  var Qo = (e4, t5, n4) => v(window, "click", (i8) => {
    let { target: r3 } = i8;
    if (!(r3 instanceof Element)) return;
    let { instance: o6, filters: s5 } = e4, a6 = te("clear", { instance: o6 }), l5 = r3?.closest(a6);
    if (!l5) return;
    let u4 = y3(l5, "field")?.trim(), p4 = s5.value.groups[t5]?.conditions || [], c5 = u4 ? p4.filter((f6) => f6.fieldKey === u4) : p4;
    for (let f6 of c5) {
      n4.delete(`${f6.fieldKey}_${f6.op}`);
      let m5 = { value: Array.isArray(f6.value) ? [] : "", interacted: false };
      Object.assign(f6, m5);
    }
  });
  var hi = (e4) => {
    let t5 = Object.keys(e4.allFieldsData.value), n4 = e4.filters.value.groups.flatMap((s5) => s5.conditions.flatMap((a6) => a6.fieldKey)), r3 = [.../* @__PURE__ */ new Set([...t5, ...n4])].map((s5) => s5.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    return new RegExp(`^(?:([0-9]+)_)?(${r3.join("|")})(?:_(${_e.operator.values.join("|")}))?$`);
  };
  var vi = async (e4) => {
    let t5 = ge.size > 1, n4 = await e4.getAllSearchParams(t5), i8 = hi(e4), r3 = n4.filter(([o6]) => o6.match(i8));
    for (let [o6, s5] of r3) {
      let a6 = o6.match(i8);
      if (!a6) continue;
      let l5 = a6[1] ? parseInt(a6[1]) : 0, u4 = a6[2], p4 = a6[3] ? a6[3] : void 0, c5 = e4.filters.value.groups[l5]?.conditions.find((m5) => m5.fieldKey === u4 && m5.op === p4);
      if (!c5) continue;
      let f6 = s5;
      try {
        let m5 = JSON.parse(s5);
        (Array.isArray(m5) && m5.every(i) || i(m5)) && (f6 = m5);
      } catch {
      }
      c5.value = f6, c5.interacted = true;
    }
  };
  var yi = async (e4) => {
    let t5 = ge.size > 1, n4 = await e4.getAllSearchParams(t5), i8 = hi(e4);
    for (let [o6] of n4) o6.match(i8) && await e4.setSearchParam(o6, null, { usePrefix: t5 });
    let r3 = e4.filters.value.groups.length > 1;
    e4.filters.value.groups.forEach((o6, s5) => {
      o6.conditions.forEach(({ fieldKey: a6, op: l5, value: u4, interacted: p4 }) => {
        let c5 = [r3 ? s5 : void 0, a6, l5].filter(T).join("_"), f6 = Array.isArray(u4);
        if (!p4 || !u4 || f6 && !u4.length) return;
        let m5 = null;
        if (f6) try {
          m5 = JSON.stringify(u4);
        } catch {
        }
        else m5 = u4;
        e4.setSearchParam(c5, m5, { usePrefix: t5 });
      });
    });
  };
  var Xo = { empty: "\u2205", "not-empty": "!\u2205", contain: "\u2283", "not-contain": "\u2285", start: "\u22C0", "not-start": "\u22C0\u0338", end: "\u22C1", "not-end": "\u22C1\u0338", equal: "=", "not-equal": "\u2260", less: "<", "less-equal": "\u2264", greater: ">", "greater-equal": "\u2265" };
  var bi = (e4, t5) => {
    let n4 = w2("tag", { instance: e4.instance });
    if (!n4) return;
    let i8 = n4.closest(te("tag-group")) || n4.parentElement;
    if (!i8) return;
    let r3 = i8.parentNode;
    if (!r3) return;
    let o6 = Array.from(i8.children).indexOf(n4), s5 = Array.from(r3.children).indexOf(i8);
    i8.remove(), n4.remove();
    let a6 = /* @__PURE__ */ new Map(), l5 = U3(e4.filters, (u4) => {
      let p4 = /* @__PURE__ */ new Map();
      u4.groups.forEach((c5) => {
        let f6 = a6.get(c5.id), m5 = !!f6;
        if (!f6) {
          let h4 = l2(i8), b5 = w2("tag-group-remove", { scope: h4 }), H2 = v(b5, "click", () => {
            f6?.remove();
          });
          f6 = { element: h4, renderedTags: /* @__PURE__ */ new Map(), remove: () => {
            f6?.renderedTags.forEach((_2) => _2.remove());
            let k2 = u4.groups.length > 1;
            if (t5 && k2) {
              let _2 = u4.groups.findIndex((v2) => v2.id === c5.id);
              u4.groups.splice(_2, 1);
            }
          }, cleanup: () => {
            H2(), f6?.renderedTags.forEach((k2) => k2.cleanup()), f6?.element.remove(), a6.delete(c5.id);
          } }, a6.set(c5.id, f6);
        }
        let E5 = /* @__PURE__ */ new Map(), M3 = c5.conditions.map((h4) => {
          let b5 = h4.value;
          if (Array.isArray(b5) && h4.tagValuesDisplay === "separate") return b5.map((R3) => {
            let ae = `${h4.id}:${R3}`, V = f6.renderedTags.get(ae), Z = !!V;
            if (!(h4.showTag && !!h4.interacted && !!R3)) return V?.cleanup(), false;
            if (!V) {
              let Se = l2(n4), Ve = w2("tag-remove", { scope: Se }), xt = v(Ve, "click", () => V?.remove());
              V = { element: Se, remove: () => {
                let fe = c5.conditions.length > 1, Qe = c5.conditions.findIndex(($e) => $e.id === h4.id), ee = c5.conditions[Qe].value;
                Array.isArray(ee) && ee.length > 1 ? c5.conditions[Qe].value = ee.filter(($e) => $e !== R3) : t5 && fe ? c5.conditions.splice(Qe, 1) : c5.conditions[Qe].value = [];
              }, cleanup: () => {
                xt(), V?.element.remove(), f6.renderedTags.delete(ae);
              } }, f6.renderedTags.set(ae, V);
            }
            let he = { ...h4, value: R3 };
            if (Ei(he, V), !Z) {
              let Se = f6.element.children[o6 + E5.size] || null;
              f6.element.insertBefore(V.element, Se);
            }
            return E5.set(ae, V), true;
          }).some(Boolean);
          let k2 = h4.id, _2 = f6.renderedTags.get(k2), v2 = !!_2;
          if (!(h4.showTag && !!h4.interacted && !!h4.value && (Array.isArray(h4.value) ? !!h4.value.length : true))) return _2?.cleanup(), false;
          if (!_2) {
            let N2 = l2(n4), R3 = w2("tag-remove", { scope: N2 }), ae = v(R3, "click", () => _2?.remove());
            _2 = { element: N2, remove: () => {
              let V = c5.conditions.length > 1, Z = c5.conditions.findIndex((Ne) => Ne.id === h4.id);
              t5 && V ? c5.conditions.splice(Z, 1) : c5.conditions[Z].value = Array.isArray(h4.value) ? [] : "";
            }, cleanup: () => {
              ae(), _2?.element.remove(), f6.renderedTags.delete(k2);
            } }, f6.renderedTags.set(k2, _2);
          }
          if (Ei(h4, _2), !v2) {
            let N2 = f6.element.children[o6 + E5.size] || null;
            f6.element.insertBefore(_2.element, N2);
          }
          return E5.set(k2, _2), true;
        }).some(Boolean);
        for (let [h4, b5] of f6.renderedTags) E5.has(h4) || b5.cleanup();
        if (!M3) {
          f6.cleanup();
          return;
        }
        if (!m5) {
          let h4 = r3.children[s5 + p4.size] || null;
          r3.insertBefore(f6.element, h4);
        }
        p4.set(c5.id, f6);
      });
      for (let [c5, f6] of a6) p4.has(c5) || f6.cleanup();
    }, { deep: true });
    return () => {
      l5();
      for (let [, { cleanup: u4 }] of a6) u4();
    };
  };
  var Ei = (e4, t5) => {
    let n4 = t5.element, i8 = w2("tag-field", { scope: n4 }), r3 = w2("tag-operator", { scope: n4 }), o6 = w2("tag-value", { scope: n4 }), s5 = new Map(_e.operator.values.map((l5) => {
      let u4 = w2(`tag-operator-${l5}`, { scope: n4 });
      if (u4) return [l5, u4];
    }).filter(T));
    i8 && (i8.textContent = e4.tagCustomField || e4.fieldKey);
    let a6 = e4.op;
    if (a6) {
      if (s5.get(a6)) r3?.remove(), s5.delete(a6);
      else if (r3) {
        let u4 = Xo[a6];
        r3.textContent = u4;
      }
      for (let [, u4] of s5) u4.remove();
    }
    if (o6) if (!e4.value) o6.remove();
    else {
      let l5 = e4.value;
      e4.tagCustomValues && (Array.isArray(e4.value) ? l5 = e4.value.map((c5) => e4.tagCustomValues?.get(c5) || c5) : l5 = e4.tagCustomValues?.get(e4.value) || e4.value);
      let u4 = y3(o6, "formatdisplay");
      if (u4) {
        let c5 = u4 === "true" ? void 0 : u4;
        if (Array.isArray(e4.value)) l5 = e4.value.map((f6) => {
          let m5 = Zn(f6, e4.type);
          return r(m5) ? m5.toLocaleString(c5) : c(m5) ? m5.toLocaleDateString(c5) : f6;
        });
        else {
          let f6 = Zn(e4.value, e4.type);
          r(f6) && (l5 = f6.toLocaleString(c5)), c(f6) && (l5 = f6.toLocaleDateString(c5));
        }
      }
      let p4 = Array.isArray(l5) ? l5.join(e4.filterMatch === "and" ? " & " : " | ") : l5;
      o6.textContent = p4;
    }
  };
  var Li = (e4, t5) => {
    let n4 = y3(e4.listElement, "filteringclass"), i8 = e4.addHook("filter", async (c5) => await bn(e4.filters.value, c5, e4.highlight)), r3 = e4.addHook("beforeRender", async (c5) => {
      if (e4.triggeredHook === "filter") {
        e4.wrapperElement.classList.add(n4);
        let f6 = e4.wrapperElement.getAnimations({ subtree: true });
        try {
          await Promise.all(f6.map((m5) => m5.finished));
        } catch {
        }
      }
      return c5;
    }), o6 = e4.addHook("afterRender", (c5) => (e4.wrapperElement.classList.remove(n4), c5)), s5 = Zr(e4), a6 = !!w2("condition-group", { scope: t5[0] }), l5 = a6 ? li(e4, t5[0]) : gi(e4, t5), u4 = bi(e4, a6), p4 = U3(e4.filters, (0, Si.default)(() => {
      e4.triggerHook("filter", { scrollToAnchor: e4.hasInteracted.value, resetCurrentPage: e4.hasInteracted.value }), e4.showQuery && yi(e4);
    }, 0), { deep: true, immediate: true });
    return vi(e4), () => {
      i8(), r3(), o6(), s5(), u4?.(), p4(), l5?.();
    };
  };
  var rt = (e4) => {
    let { paginationNextCMSElement: t5, paginationPreviousCMSElement: n4, paginationCountElement: i8, loadingSearchParamsData: r3, cache: o6 } = e4;
    if (!t5.value && !n4.value) return Promise.resolve();
    e4.loading.value = true;
    let s5;
    if (i8) {
      let [, a6] = i8.textContent?.split("/") || [];
      a6 && (s5 = parseInt(a6.trim()));
    }
    return e4.loadingPaginatedItems = (async () => {
      await r3, s5 ? await _i(e4, s5, o6) : await Jo(e4, o6), e4.loading.value = false;
    })(), e4.loadingPaginatedItems;
  };
  var Jo = async (e4, t5) => {
    let n4 = e4.currentPage.value;
    if (n4 > 1 && await _i(e4, n4, t5), !e4.paginationNextCMSElement.value) return;
    let { href: i8 } = e4.paginationNextCMSElement.value, r3 = [i8], o6 = async (s5) => {
      let a6 = await U(s5, { cache: t5 });
      if (!a6) return;
      let l5 = await ar(a6, e4);
      !l5 || r3.includes(l5) || (r3.push(l5), await o6(l5));
    };
    await o6(i8);
  };
  var _i = async (e4, t5, n4) => {
    if (!e4.paginationNextCMSElement.value && !e4.paginationPreviousCMSElement.value) return;
    let i8 = e4.currentPage.value;
    if (!e4.paginationSearchParam || !i8) return;
    let { origin: r3, pathname: o6 } = window.location, s5 = (l5) => `${r3}${o6}?${e4.paginationSearchParam}=${l5}`;
    for (let l5 = i8 - 1; l5 >= 1; l5--) {
      let u4 = s5(l5), p4 = await U(u4, { cache: n4 });
      if (!p4) return;
      await ar(p4, e4, "unshift");
    }
    let a6 = [];
    for (let l5 = i8 + 1; l5 <= t5; l5++) a6[l5] = (async () => {
      let u4 = a6[l5 - 1], p4 = s5(l5), c5 = await U(p4, { cache: n4 });
      await u4, c5 && await ar(c5, e4);
    })();
    await Promise.all(a6);
  };
  var ar = async (e4, t5, n4 = "push") => {
    let r3 = e4.querySelectorAll(ne("wrapper"))[t5.pageIndex];
    if (!r3) return;
    let o6 = ie(r3, "pagination-next")?.href, s5 = ie(r3, "item"), { length: a6 } = s5;
    o6 && t5.initialItemsPerPage !== a6 && !t5.customItemsPerPage && (t5.initialItemsPerPage = a6, t5.itemsPerPage.value = a6);
    let l5 = s5.map(t5.createItem).filter(T);
    return n4 === "push" ? t5.items.value = [...t5.items.value, ...l5] : t5.items.value = [...l5, ...t5.items.value], o6;
  };
  var wi = (e4) => {
    rt(e4).then(() => {
      e4.itemsPerPage.value = e4.items.value.length;
    });
    let t5 = v([...e4.allPaginationPreviousElements.value, ...e4.allPaginationNextElements.value], "click", (n4) => {
      n4.preventDefault();
    });
    return () => {
      t5();
    };
  };
  var Ti = (e4) => {
    let t5 = $(() => {
      let n4 = e4.hooks.filter.result.value;
      if (e4.visibleCountElement) {
        let i8 = Math.min(e4.itemsPerPage.value, n4.length);
        e4.visibleCountElement.textContent = `${i8}`;
      }
      if (e4.visibleCountFromElement) {
        let i8 = Math.min((e4.currentPage.value - 1) * e4.itemsPerPage.value + 1, n4.length);
        e4.visibleCountFromElement.textContent = `${i8}`;
      }
      if (e4.visibleCountToElement) {
        let i8 = Math.min(e4.currentPage.value * e4.itemsPerPage.value, n4.length);
        e4.visibleCountToElement.textContent = `${i8}`;
      }
    });
    return () => {
      t5.effect.stop();
    };
  };
  var xi = (e4) => {
    e4.addHook("pagination", (i8) => i8.slice(0, e4.itemsPerPage.value), { forceTrigger: !e4.paginationNextCMSElement.value && !e4.paginationPreviousCMSElement.value }), rt(e4);
    let t5 = lr(e4), n4 = cr(e4);
    return () => {
      t5(), n4();
    };
  };
  var lr = (e4) => {
    let t5, n4 = v(e4.allPaginationNextElements.value, "click", async (i8) => {
      if (!i8.target || !u(i8.target)) return;
      i8.preventDefault();
      let r3 = y3(i8.target, "loadcount") || y3(e4.listOrWrapper, "loadcount");
      r3 === "all" ? t5 ||= U3(e4.items, (o6) => {
        e4.itemsPerPage.value = o6.length;
      }, { immediate: true }) : e4.itemsPerPage.value += a3(r3, e4.initialItemsPerPage), e4.triggerHook("pagination");
    });
    return () => {
      n4(), t5?.();
    };
  };
  var cr = (e4) => {
    let t5 = $(() => {
      let n4 = e4.itemsPerPage.value >= e4.hooks.filter.result.value.length;
      if (e4.allPaginationNextElements.value.forEach((i8) => {
        i8.style.display = n4 ? "none" : "", i8.setAttribute("aria-hidden", n4 ? "true" : "false"), i8.setAttribute("tabindex", n4 ? "-1" : "0");
      }), e4.paginationCountElement) {
        let i8 = Math.ceil(e4.hooks.filter.result.value.length / e4.initialItemsPerPage), r3 = Math.ceil(e4.itemsPerPage.value / e4.initialItemsPerPage);
        e4.paginationCountElement.innerText = `${r3} / ${i8}`, e4.paginationCountElement.setAttribute("aria-label", `Page ${r3} of ${i8}`);
      }
    });
    return () => {
      t5.effect.stop();
    };
  };
  var Ci = (e4) => {
    if (!e4.listElement) return;
    let t5 = Zo(e4);
    e4.addHook("pagination", (a6) => a6.slice(0, e4.itemsPerPage.value), { forceTrigger: !e4.paginationNextCMSElement.value && !e4.paginationPreviousCMSElement.value }), rt(e4);
    let n4 = s(async () => {
      if (!e4.listElement) return;
      let { innerHeight: a6 } = window, { bottom: l5 } = e4.listElement.getBoundingClientRect(), u4 = t5 * a6;
      l5 > 0 && l5 <= u4 && e4.itemsPerPage.value < e4.items.value.length && (e4.itemsPerPage.value += e4.initialItemsPerPage, e4.triggerHook("pagination"));
    }, 10), i8 = new IntersectionObserver((a6) => {
      for (let { isIntersecting: l5 } of a6) window[l5 ? "addEventListener" : "removeEventListener"]("scroll", n4);
    });
    i8.observe(e4.listElement);
    let r3 = v(window, "scroll", n4), o6 = lr(e4), s5 = cr(e4);
    return () => {
      i8.disconnect(), r3(), o6(), s5();
    };
  };
  var Zo = (e4) => 1 - y3(e4.listOrWrapper, "threshold") / 100;
  var Ii = o3(f2(), 1);
  var Pi = async (e4) => {
    let { currentPage: t5, itemsPerPage: n4, paginationWrapperElement: i8 } = e4;
    if (!i8) return;
    e4.addHook("pagination", (h4) => {
      let b5 = n4.value, H2 = (t5.value - 1) * b5, k2 = H2 + b5;
      return h4.slice(H2, k2);
    }, { forceTrigger: !e4.paginationNextCMSElement.value && !e4.paginationPreviousCMSElement.value });
    let r3 = U3(e4.currentPage, () => {
      e4.triggeredHook || e4.triggerHook("pagination", { scrollToAnchor: true }), e4.showQuery && e4.setSearchParam("page", t5.value.toString(), { useSearchParamsPrefix: true });
    }, {}), o6 = U3(e4.itemsPerPage, () => {
      e4.triggerHook("pagination", { scrollToAnchor: true });
    });
    rt(e4), await e4.loadingSearchParamsData;
    let [s5, a6] = Ai(e4, "pageboundary"), [l5, u4] = Ai(e4, "pagesiblings"), p4 = w2("page-button", { scope: i8 }), c5 = w2("page-dots", { scope: i8 });
    c5 ? c5.remove() : (c5 = document.createElement("div"), c5.textContent = "...");
    let f6;
    if (p4) {
      let { parentElement: h4 } = p4;
      p4.remove(), h4 && (f6 = es(e4, h4, p4, c5, l5, s5));
    }
    let m5 = rs(e4), E5 = is(e4), M3 = ns(e4);
    return () => {
      a6?.(), u4?.(), f6?.(), m5?.(), M3?.(), E5(), r3(), o6();
    };
  };
  var es = (e4, t5, n4, i8, r3, o6) => {
    let { currentPage: s5, totalPages: a6 } = e4, l5 = /* @__PURE__ */ new Map(), u4 = $(() => {
      let c5 = r3.value * 2 + 1, m5 = o6.value * 2 + c5 + 2, E5 = s5.value - 1 < m5 - c5, M3 = a6.value - s5.value < m5 - c5, h4 = [...l5];
      for (let b5 = 1; b5 <= m5; b5++) {
        let [H2, k2] = h4[b5 - 1] || [], [_2] = h4[b5 - 2] || [];
        if (b5 > a6.value) {
          H2 && (H2.remove(), h4[b5 - 1] = void 0);
          continue;
        }
        let v2;
        a6.value <= m5 ? v2 = b5 : E5 ? b5 > m5 - o6.value ? v2 = a6.value - (m5 - b5) : b5 === m5 - o6.value ? v2 = null : v2 = b5 : M3 ? b5 < o6.value + 1 ? v2 = b5 : b5 === o6.value + 1 ? v2 = null : v2 = a6.value - (m5 - b5) : b5 < o6.value + 1 ? v2 = b5 : b5 > m5 - o6.value ? v2 = a6.value - (m5 - b5) : b5 === o6.value + 1 || b5 === m5 - o6.value ? v2 = null : v2 = s5.value + (b5 - (o6.value + 1) - (1 + r3.value));
        let x2;
        k2 !== v2 && (H2?.remove(), x2 = ts(n4, i8, v2, e4), h4[b5 - 1] = [x2, v2], _2 ? t5.insertBefore(x2, _2.nextSibling) : t5.appendChild(x2), x2.style.opacity = "");
        let N2 = x2 || H2;
        N2 && (v2 === s5.value ? (N2.classList.add(o2), N2.setAttribute("aria-current", "page")) : (N2.classList.remove(o2), N2.removeAttribute("aria-current")));
      }
      l5 = new Map([...h4.filter(T)]);
    }), p4 = v(t5, "click", (c5) => {
      let { target: f6 } = c5;
      if (!u(f6)) return;
      let m5 = f6.closest(te("page-button"));
      if (!m5) return;
      c5.preventDefault();
      let E5 = l5.get(m5);
      E5 && (e4.currentPage.value = E5);
    });
    return () => {
      u4.effect.stop(), p4();
    };
  };
  var ts = (e4, t5, n4, { paginationSearchParam: i8 }) => {
    if (!n4) return l2(t5);
    let r3 = l2(e4);
    return r3.classList.remove(o2), r3.textContent = `${n4}`, M(r3) && i8 && (r3.href = `?${i8}=${n4}`), r3;
  };
  var ns = ({ paginationCountElement: e4, currentPage: t5, totalPages: n4 }) => {
    if (!e4) return;
    let i8 = $(() => {
      e4.setAttribute("aria-label", `Page ${t5.value} of ${n4.value}`), e4.textContent = `${t5.value} / ${n4.value}`;
    });
    return () => i8.effect.stop();
  };
  var rs = (e4) => {
    if (!e4.paginationWrapperElement) return;
    let t5 = $(() => {
      e4.paginationWrapperElement.style.display = e4.hooks.pagination.result.value.length > 0 ? "" : "none";
    });
    return () => t5.effect.stop();
  };
  var is = (e4) => {
    let t5 = (r3, o6) => {
      let s5 = y3(r3, "paginationdisabledclass");
      r3.style.display = "", r3.classList[o6 ? "remove" : "add"](s5), r3.setAttribute("aria-disabled", o6 ? "false" : "true"), r3.setAttribute("tabindex", o6 ? "0" : "-1");
    }, n4 = $(() => {
      e4.allPaginationPreviousElements.value.forEach((r3) => {
        let o6 = e4.currentPage.value !== 1;
        t5(r3, o6), M(r3) && (r3.href = `?${e4.paginationSearchParam}=${e4.currentPage.value - 1}`);
      }), e4.allPaginationNextElements.value.forEach((r3) => {
        let o6 = e4.currentPage.value !== e4.totalPages.value;
        t5(r3, o6), M(r3) && (r3.href = `?${e4.paginationSearchParam}=${e4.currentPage.value + 1}`);
      });
    }), i8 = v(window, "click", (r3) => {
      let { target: o6 } = r3;
      if (!u(o6)) return;
      let s5 = o6.closest(ne("wrapper")), a6 = o6.closest(ne("pagination-next")), l5 = o6.closest(ne("pagination-previous")), u4 = a6 || l5;
      if (!u4 || !(e4.wrapperElement === s5 || dt(u4) === e4.instance)) return;
      r3.preventDefault();
      let c5 = a6 ? e4.currentPage.value + 1 : e4.currentPage.value - 1;
      c5 && (c5 < 1 || c5 > e4.totalPages.value || (e4.currentPage.value = c5));
    });
    return () => {
      n4.effect.stop(), i8();
    };
  };
  var Ai = ({ listOrWrapper: e4 }, t5) => {
    let n4 = y3(e4, t5), i8 = u2(n4).map(parseInt), r3 = Ee(i8[0]), o6 = () => {
      let a6 = b(), l5 = Qr[a6];
      for (let u4 = l5; u4 >= 0; u4--) {
        let p4 = i8[u4];
        if (r(p4)) {
          r3.value = p4;
          break;
        }
      }
    }, s5 = v(window, "resize", (0, Ii.default)(o6, 100));
    return o6(), [r3, s5];
  };
  var Mi = (e4, t5) => {
    let n4 = y3(e4.listElement, "loadingclass");
    be(e4.listOrWrapper, "resetix", "true") && e4.webflowModules.add("ix2");
    let r3 = Ti(e4), o6 = t5 === "all" ? wi(e4) : t5 === "more" ? xi(e4) : t5 === "infinite" ? Ci(e4) : Pi(e4), s5 = e4.addHook("beforeRender", async (l5) => {
      if (e4.triggeredHook === "pagination") {
        e4.wrapperElement.classList.add(n4);
        let u4 = e4.wrapperElement.getAnimations({ subtree: true });
        try {
          await Promise.all(u4.map((p4) => p4.finished));
        } catch {
        }
      }
      return l5;
    }), a6 = e4.addHook("afterRender", (l5) => (e4.wrapperElement.classList.remove(n4), l5));
    return async () => {
      (await o6)?.(), s5(), a6(), r3();
    };
  };
  var ki = (e4) => {
    let t5 = /* @__PURE__ */ new Set(), n4 = $(() => {
      let i8 = false;
      Promise.all(e4.items.value.map(async (r3) => {
        if (t5.has(r3)) return;
        t5.add(r3);
        let o6 = oe("nest-target", { scope: r3.element });
        o6.length && (await Promise.all(o6.map(async (s5) => os(e4, r3, s5))), i8 = true);
      })).then(() => {
        i8 && fn(e4.items);
      });
    });
    return () => {
      n4.effect.stop(), t5.clear();
    };
  };
  var os = (e4, t5, n4) => {
    let i8 = y3(n4, "nest");
    if (!i8) return;
    let r3 = t5.element.querySelector(`${te("nest-slugs")}${Me("nest", i8)}`);
    return t5.nesting = new Promise((o6) => {
      if (r3) {
        let s5 = u2(r3.textContent);
        ss(e4, t5, n4, s5, i8).then(o6);
      } else Fi(e4, t5, n4, i8).then(o6);
    }), t5.nesting;
  };
  var ss = async (e4, t5, n4, i8, r3) => {
    if (!i8.length) return;
    let o6 = [...ge.values()].find((l5) => l5 !== e4 && l5.instance === r3);
    if (!o6) return;
    let s5 = o6.items.value.filter(({ href: l5 }) => {
      if (!l5) return false;
      try {
        let u4 = new URL(l5), [p4] = u4.pathname.match(/[^/]+(?=\/$|$)/g) || [];
        return p4 && i8.includes(p4);
      } catch {
        return false;
      }
    }), a6 = l2(o6.wrapperElement, false);
    if (s5.length) {
      let l5 = o6.listElement ? l2(o6.listElement, false) : document.createElement("div");
      await Promise.resolve();
      let u4 = await Promise.all(s5.map(async (p4) => (await p4.nesting, l2(p4.element))));
      l5.append(...u4), a6.append(l5);
    } else {
      let l5 = o6.emptyElement.value;
      l5 || (await o6.loadingPaginationElements, l5 = o6.emptyElement.value), l5 && a6.append(l5);
    }
    n4.append(a6), t5.collectFields();
  };
  var Fi = async (e4, t5, n4, i8) => {
    if (!t5.href) return;
    let r3 = await U(t5.href, { cache: e4.cache });
    if (!r3) return;
    let o6 = w2("wrapper", { scope: r3, instance: i8 }) || w2("list", { scope: r3, instance: i8 });
    if (!o6) return;
    let s5 = ie(o6, "wrapper");
    if (!s5) return;
    let l5 = mt(r3).indexOf(s5);
    if (l5 === -1) return;
    let u4 = new _t(s5, l5, false);
    if (u4.emptyElement.value) {
      n4.append(u4.emptyElement.value);
      return;
    }
    if (!u4.items.value.length) return;
    let p4 = S2(r3);
    await Promise.all(u4.items.value.map(async (c5) => {
      let f6 = oe("nest-target", { scope: c5.element });
      f6.length && await Promise.all(f6.map(async (m5) => {
        let E5 = y3(m5, "nest");
        E5 && (await Fi(e4, c5, m5, E5), t5.collectFields());
      }));
    })), await p4, n4.append(s5), t5.collectFields();
  };
  var Ni = (e4, t5, n4) => {
    let i8 = w2("previous-empty", { instance: e4.instance }), r3 = w2("next-empty", { instance: e4.instance });
    i8?.remove(), r3?.remove();
    let o6 = !!e4.loadingPaginatedItems, s5, a6;
    e4.loadingPaginatedItems?.then(() => {
      o6 = false, l5(e4.items.value);
    });
    let l5 = (p4) => {
      if (s5 && a6) return;
      let c5 = window.location.origin + window.location.pathname, f6 = p4.findIndex((m5) => m5.href === c5);
      if (f6 === -1 && !o6 && (i8 && t5?.append(i8), r3 && n4?.append(r3)), f6 !== -1) {
        if (!s5) if (s5 = p4[f6 - 1], s5) {
          let m5 = l2(s5.element);
          i8?.remove(), t5?.append(m5);
        } else !o6 && i8 && t5?.append(i8);
        if (!a6) if (a6 = p4[f6 + 1], a6) {
          let m5 = l2(a6.element);
          r3?.remove(), n4?.append(m5);
        } else !o6 && r3 && n4?.append(r3);
      }
    };
    return U3(e4.items, l5, { immediate: true });
  };
  var Oi = (e4, t5) => {
    e4.webflowModules.add("slider"), t5.forEach((n4) => as(e4, n4));
  };
  var as = (e4, t5) => {
    if (!o(t5)) return;
    let n4 = /* @__PURE__ */ new Map();
    e4.addHook("render", (i8 = []) => {
      let r3 = /* @__PURE__ */ new Set();
      for (let o6 of i8) {
        let s5 = oe("select-value", { scope: o6.element });
        for (let a6 of s5) r3.add(a6.innerText);
      }
      for (let o6 of r3) {
        if (n4.has(o6)) continue;
        let s5 = new Option(o6, o6);
        t5.options.add(s5), n4.set(o6, s5);
      }
      for (let [o6, s5] of n4) r3.has(o6) || (s5?.remove(), n4.delete(o6));
    });
  };
  var Ri = (e4, t5) => {
    e4.webflowModules.add("slider"), t5.forEach((n4) => ls(e4, n4));
  };
  var ls = (e4, t5) => {
    let n4 = t5.closest(`.${a.slider}`);
    if (!n4) return;
    let i8 = n4.querySelector(`.${a.sliderMask}`);
    if (!i8) return;
    let r3 = n4.querySelectorAll(`.${a.slide}`);
    if (!r3.length) return;
    let o6 = r3[0].classList.value;
    for (let a6 of r3) a6.remove();
    let s5 = /* @__PURE__ */ new Map();
    e4.addHook("beforeRender", (a6 = []) => {
      for (let l5 of a6) {
        if (s5.has(l5.id)) continue;
        l5.currentIndex = void 0, l5.element.removeAttribute(o4);
        let u4 = document.createElement("div");
        u4.setAttribute("class", o6), u4.appendChild(l5.element), i8.appendChild(u4), s5.set(l5.id, u4);
      }
      for (let [l5, u4] of s5) a6.some((p4) => p4.id === l5) || (u4?.remove(), s5.delete(l5));
      return e4.renderedItems.clear(), [];
    }), e4.triggerHook("beforeRender");
  };
  var qi = o3(f2(), 1);
  var Di = (e4, t5) => {
    let n4 = Ee(), i8 = e4.flatMap((r3) => {
      let o6 = y3(r3, "field")?.trim();
      if (!o6) return;
      let s5 = be(r3, "reverse", "true"), a6 = y3(r3, "ascclass"), l5 = y3(r3, "descclass"), u4 = Ee();
      r3.setAttribute(o4, "columnheader"), r3.setAttribute(t3, "0");
      let p4 = De(() => n4.value !== r3 ? "none" : u4.value === "asc" ? "ascending" : "descending"), c5 = $(() => {
        r3.setAttribute(g3, p4.value);
      }), f6 = De(() => n4.value !== r3 ? null : u4.value === "asc" ? a6 : l5), m5 = $(() => {
        r3.classList.remove(a6, l5), f6.value && r3.classList.add(f6.value);
      }), E5 = v(r3, "click", async (M3) => {
        M3.preventDefault(), n4.value = r3, u4.value = us(u4.value, s5), t5.sorting.value = { fieldKey: o6, direction: u4.value, interacted: true };
      });
      return [() => c5.effect.stop(), () => m5.effect.stop(), E5];
    }).filter(T);
    return () => {
      for (let r3 of i8) r3();
    };
  };
  var us = (e4, t5) => e4 ? e4 === "desc" ? "asc" : "desc" : t5 ? "desc" : "asc";
  var Hi = (e4, t5) => {
    let n4 = e4.querySelector(`.${S.dropdownToggle}`), i8 = e4.querySelector(`.${S.dropdownList}`);
    if (!n4 || !i8) return;
    ds(n4, i8);
    let r3 = Ee(), o6 = ps(n4, r3), s5 = fs(i8, r3);
    if (!s5) return;
    let a6 = v(i8, "click", async (l5) => {
      l5.preventDefault();
      let { target: u4 } = l5;
      if (!u(u4)) return;
      let p4 = u4.closest("a");
      if (!p4) return;
      let c5 = s5.get(p4);
      !c5 || r3.value?.element === p4 || (r3.value = c5, t5.sorting.value = { fieldKey: c5.fieldKey, direction: c5.direction, interacted: true }, m3(n4));
    });
    return () => {
      o6?.(), a6();
    };
  };
  var fs = (e4, t5) => {
    let n4 = /* @__PURE__ */ new Map(), i8 = [...e4.querySelectorAll("a")];
    if (i8.length) {
      for (let r3 of i8) {
        r3.setAttribute(o4, "option");
        let o6 = y3(r3, "field")?.trim(), s5, a6;
        o6 && (o6.endsWith("-asc") ? (a6 = "asc", s5 = o6.slice(0, -4)) : o6.endsWith("-desc") ? (a6 = "desc", s5 = o6.slice(0, -5)) : (a6 = "asc", s5 = o6));
        let l5 = $(() => {
          t5.value?.element === r3 ? (r3.setAttribute(i5, "true"), r3.classList.add(o2)) : (r3.removeAttribute(i5), r3.classList.remove(o2));
        });
        n4.set(r3, { element: r3, fieldKey: s5, direction: a6, cleanup: () => l5.effect.stop() });
      }
      return n4;
    }
  };
  var ps = (e4, t5) => {
    let n4 = w2("dropdown-label", { scope: e4 });
    if (!n4) return;
    let i8 = n4.innerHTML, r3 = $(() => {
      if (!t5.value) {
        n4.innerHTML = i8;
        return;
      }
      n4.innerHTML = t5.value.element.innerHTML;
    });
    return () => r3.effect.stop();
  };
  var ds = (e4, t5) => {
    e4.setAttribute(c3, "listbox"), t5.setAttribute(o4, "listbox"), t5.setAttribute(E3, "false");
  };
  var Vi = (e4) => {
    let t5 = Object.keys(e4.allFieldsData.value);
    return new RegExp(`sort_(${t5.join("|")})$`);
  };
  var $i = async (e4) => {
    let t5 = ge.size > 1, n4 = await e4.getAllSearchParams(t5), i8 = Vi(e4), r3 = n4.find(([u4, p4]) => u4.match(i8) && (p4 === "asc" || p4 === "desc"));
    if (!r3) return;
    let [o6, s5] = r3, a6 = o6.match(i8);
    if (!a6) return;
    let l5 = a6[1];
    e4.sorting.value.fieldKey = l5, e4.sorting.value.direction = s5, e4.sorting.value.interacted = true;
  };
  var Wi = async (e4) => {
    let t5 = ge.size > 1, n4 = await e4.getAllSearchParams(t5), i8 = Vi(e4);
    for (let [a6] of n4) a6.match(i8) && await e4.setSearchParam(a6, null, { usePrefix: t5 });
    let { fieldKey: r3, direction: o6 } = e4.sorting.value;
    if (!r3 || !o6) return;
    let s5 = `sort_${r3}`;
    e4.setSearchParam(s5, o6, { usePrefix: t5 });
  };
  var Ki = (e4, t5) => {
    let n4 = (a6 = false) => {
      t5.sorting.value = gs(e4.value, a6);
    }, i8 = v(e4, "change", () => n4(true));
    n4();
    let r3 = e4.closest("form"), s5 = be(e4, "allowsubmit", "true") ? v(r3, "submit", ms) : void 0;
    return () => {
      i8(), s5?.();
    };
  };
  var ms = (e4) => (e4.preventDefault(), e4.stopImmediatePropagation(), false);
  var gs = (e4, t5 = false) => {
    let n4, i8;
    return e4.endsWith("-asc") ? (i8 = "asc", n4 = e4.slice(0, -4)) : e4.endsWith("-desc") ? (i8 = "desc", n4 = e4.slice(0, -5)) : (i8 = "asc", n4 = e4), { fieldKey: n4, direction: i8, interacted: t5 };
  };
  var Bi = (e4, { fieldKey: t5, direction: n4 }) => !!n4 && !!t5 && e4.some(({ fields: o6 }) => t5 in o6) ? [...e4].sort((o6, s5) => {
    let a6 = o6.fields[t5], l5 = s5.fields[t5];
    if (!a6) return 1;
    if (!l5) return -1;
    if (a6.type === "number" && l5.type === "number") {
      let u4 = Tt(a6.value), p4 = Tt(l5.value);
      return isNaN(u4) ? 1 : isNaN(p4) ? -1 : n4 === "asc" ? u4 - p4 : p4 - u4;
    }
    if (a6.type === "date" && l5.type === "date") {
      let u4 = Tt(a6.value).getTime(), p4 = Tt(l5.value).getTime();
      return n4 === "asc" ? u4 - p4 : p4 - u4;
    }
    if (a6.type === "text" && l5.type === "text") {
      let u4 = Tt(a6.value), p4 = Tt(l5.value), c5 = { numeric: true, sensitivity: "base" };
      return n4 === "asc" ? u4.localeCompare(p4, void 0, c5) : p4.localeCompare(u4, void 0, c5);
    }
    return 0;
  }) : void 0;
  var Tt = (e4) => {
    let [t5] = Array.isArray(e4) ? e4 : [e4];
    return t5;
  };
  var Gi = (e4, t5) => {
    let n4 = y3(e4.listElement, "sortingclass"), [i8] = t5, r3 = o(i8), o6 = i8.closest(`.${S.dropdown}`), s5 = r3 ? Ki(i8, e4) : o6 ? Hi(o6, e4) : Di(t5, e4), a6 = e4.addHook("sort", (c5) => Bi(c5, e4.sorting.value)), l5 = e4.addHook("beforeRender", async (c5) => {
      if (e4.triggeredHook === "sort") {
        e4.wrapperElement.classList.add(n4);
        let f6 = e4.wrapperElement.getAnimations({ subtree: true });
        try {
          await Promise.all(f6.map((m5) => m5.finished));
        } catch {
        }
      }
      return c5;
    }), u4 = e4.addHook("afterRender", (c5) => (e4.wrapperElement.classList.remove(n4), c5)), p4 = U3(e4.sorting, (0, qi.default)(() => {
      e4.triggerHook("sort", { scrollToAnchor: e4.hasInteracted.value, resetCurrentPage: e4.hasInteracted.value }), e4.showQuery && Wi(e4);
    }, 0), { deep: true, immediate: true });
    return $i(e4), () => {
      s5?.(), a6(), l5(), u4(), p4();
    };
  };
  var Ui = /* @__PURE__ */ new WeakSet();
  var zi = (e4, t5) => {
    let { interactiveItems: n4, nonInteractiveItems: i8 } = t5.reduce((o6, s5) => {
      let a6 = y3(s5, "position") - 1, l5 = y3(s5, "repeat"), u4 = y3(s5, "interactive"), p4;
      if (Ui.has(s5)) {
        let c5 = l2(s5);
        p4 = e4.createItem(c5);
      } else p4 = e4.createItem(s5);
      return Ui.add(s5), u4 ? o6.interactiveItems.push({ position: a6, item: p4 }) : o6.nonInteractiveItems.push({ position: a6, item: p4, repeat: l5 }), o6;
    }, { interactiveItems: [], nonInteractiveItems: [] });
    n4.sort((o6, s5) => o6.position - s5.position), i8.sort((o6, s5) => o6.position - s5.position);
    let r3 = e4.addHook("static", (o6) => {
      let s5 = [...o6];
      for (let { position: a6, item: l5, repeat: u4 } of i8) {
        if (s5.splice(a6, 0, l5), !u4) continue;
        let p4 = a6 + u4;
        for (; p4 < s5.length; ) {
          let c5 = l2(l5.element), f6 = e4.createItem(c5);
          s5.splice(p4, 0, f6), p4 += u4;
        }
      }
      return s5;
    });
    for (let { position: o6, item: s5 } of n4) e4.items.value.splice(o6, 0, s5);
    return n4.length ? fn(e4.items) : i8.length && e4.triggerHook("static"), r3;
  };
  var ji = (e4, t5) => {
    e4.webflowModules.add("tabs"), t5.forEach((n4) => hs(e4, n4));
  };
  var hs = (e4, t5) => {
    let n4 = t5.closest(`.${n.tabs}`);
    if (!n4) return;
    let i8 = n4.querySelector(`.${n.tabsMenu}`);
    if (!i8) return;
    let r3 = n4.querySelector(`.${n.tabsContent}`);
    if (!r3) return;
    let o6 = n4.querySelectorAll(`.${n.tabLink}`);
    if (!o6.length) return;
    let s5 = n4.querySelectorAll(`.${n.tabPane}`);
    if (!s5.length) return;
    let a6 = o6[0].classList.value, l5 = s5[0].classList.value;
    for (let p4 of [...o6, ...s5]) p4.remove();
    let u4 = /* @__PURE__ */ new Map();
    e4.addHook("beforeRender", (p4 = []) => {
      for (let c5 of p4) {
        if (u4.has(c5.id)) continue;
        c5.currentIndex = void 0, c5.element.removeAttribute(o4);
        let f6 = document.createElement("div");
        f6.setAttribute("class", a6);
        let m5 = document.createElement("div");
        m5.setAttribute("class", l5);
        let E5 = w2("tab-link", { scope: c5.element });
        E5 ? E5 = l2(E5) : (E5 = document.createElement("div"), E5.innerHTML = 'Missing <strong>fs-list-element="tab-link"</strong>'), f6.appendChild(E5), i8.appendChild(f6), m5.appendChild(c5.element), r3.appendChild(m5), u4.set(c5.id, { tabLink: f6, tabPane: m5 });
      }
      for (let [c5, { tabLink: f6, tabPane: m5 }] of u4) p4.some((E5) => E5.id === c5) || (f6?.remove(), m5?.remove(), u4.delete(c5));
      return [...u4.values()].forEach(({ tabLink: c5, tabPane: f6 }, m5) => {
        let E5 = `Tab ${m5}`;
        c5.dataset.wTab = E5, f6.dataset.wTab = E5;
      }), e4.renderedItems.clear(), [];
    }), e4.triggerHook("beforeRender");
  };
  var Yi = (e4) => {
    let t5 = ie(e4, "wrapper");
    if (!t5) return;
    let n4 = ge.get(t5);
    if (n4) return n4;
    let r3 = mt().indexOf(t5);
    if (r3 === -1) return;
    let o6 = new _t(t5, r3);
    return ge.set(t5, o6), o6;
  };
  var Qi = (e4) => {
    let { instance: t5 } = e4, n4 = /* @__PURE__ */ new Set(), i8 = oe("filters", { instance: t5 }).filter(L);
    if (i8.length) {
      let b5 = Li(e4, i8);
      n4.add(b5);
    }
    let r3 = oe("sort-trigger", { instance: t5 });
    if (r3.length) {
      let b5 = Gi(e4, r3);
      n4.add(b5);
    }
    let o6 = y3(e4.listOrWrapper, "load", { filterInvalid: true });
    if (o6) {
      let b5 = Mi(e4, o6);
      n4.add(b5);
    }
    let s5 = y3(e4.listOrWrapper, "combine");
    if (s5) {
      let b5 = Xr(e4, s5);
      n4.add(b5);
    }
    let a6 = ki(e4);
    n4.add(a6);
    let l5 = te("list", { instance: t5 }), u4 = te("item", { instance: t5 }), p4 = `:is(${u4}):not(:is(${l5}) :is(${u4}))`, c5 = document.querySelectorAll(p4);
    if (c5.length) {
      let b5 = zi(e4, [...c5]);
      n4.add(b5);
    }
    let f6 = oe("slider", { instance: t5 });
    f6.length && Ri(e4, f6);
    let m5 = oe("tabs", { instance: t5 });
    m5.length && ji(e4, m5);
    let E5 = oe("select", { instance: t5 });
    E5.length && Oi(e4, E5);
    let M3 = w2("previous-item", { instance: t5 }), h4 = w2("next-item", { instance: t5 });
    return (M3 || h4) && Ni(e4, M3, h4), () => {
      for (let b5 of n4) b5?.();
      n4.clear(), e4.destroy();
    };
  };
  var vs = async () => {
    await i7();
    let t5 = oe("list").map((i8) => {
      let r3 = ne("list"), o6 = [], s5 = i8.parentElement?.closest(r3);
      for (; s5; ) o6.push(s5), s5 = s5.parentElement?.closest(r3);
      if (o6.length > 0) {
        let l5 = dt(i8);
        if (o6.some((p4) => {
          let c5 = dt(p4);
          return l5 === c5;
        })) return;
      }
      return Yi(i8);
    }).filter(T), n4 = t5.map(Qi);
    return { result: t5, destroy() {
      for (let i8 of n4) i8();
    } };
  };
  return __toCommonJS(src_T7SM3ONB_exports);
})();
/*! Bundled license information:

@vue/shared/dist/shared.esm-bundler.js:
  (**
  * @vue/shared v3.5.13
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)
  (*! #__NO_SIDE_EFFECTS__ *)

@vue/reactivity/dist/reactivity.esm-bundler.js:
  (**
  * @vue/reactivity v3.5.13
  * (c) 2018-present Yuxi (Evan) You and Vue contributors
  * @license MIT
  **)
*/
