// The Colab links and the power button are refreshed on every page change, with or without a full reload.
(() => {
  const { repo, ref } = document.currentScript.dataset;
  const notebooks = new Map(Object.entries(JSON.parse(document.currentScript.dataset.notebooks)));
  const litePages = new Set(JSON.parse(document.currentScript.dataset.lite));
  // Leave the server-rendered body unchanged for MyST hydration.
  document.currentScript.remove();
  const pageSlug = () => location.pathname.split("/").filter(Boolean).pop();
  // The <head> style from link_colab.py keeps the power button hidden unless this attribute is set.
  const showPowerButton = () => document.documentElement.toggleAttribute("data-cookbook-lite", litePages.has(pageSlug()));
  showPowerButton();
  const colab = "https://colab.research.google.com/github/" + repo + "/";
  const style = document.createElement("style");
  style.textContent = `
    .myst-fm-block-header:has(.myst-fm-launch-button) {
      display: flex; flex-wrap: wrap; align-items: center; row-gap: 6px;
    }
    .myst-fm-block-header:has(.myst-fm-launch-button) .myst-breadcrumbs {
      flex: 0 0 100%; margin: 0 0 4px;
    }
    .myst-fm-block-header:has(.myst-fm-launch-button) .myst-fm-block-subject {
      padding: 0; border: 0; line-height: 28px;
    }
    .myst-fm-block-header:has(.myst-fm-launch-button) :is(.myst-fm-block-badges, .myst-fm-downloads-dropdown) {
      display: inline-flex; align-items: center; margin: 0;
    }
    .myst-fm-block-header:has(.myst-fm-launch-button) :is(.myst-fm-block-badges a, .myst-fm-edit-link, .myst-fm-downloads-button, .myst-fm-launch-button) {
      display: inline-flex; align-items: center; justify-content: center;
      width: 30px; height: 30px; margin: 0; padding: 0; flex: none; border-radius: 5px;
    }
    .myst-fm-block-header:has(.myst-fm-launch-button) :is(.myst-fm-block-badges a, .myst-fm-edit-link, .myst-fm-downloads-button, .myst-fm-launch-button) svg {
      width: 20px; height: 20px; margin: 0; display: block;
    }
    a[data-colab="launch"] svg { opacity: .65; }
    a[data-colab="launch"]:hover svg { opacity: 1; }
    a[data-colab="launch"]:focus-visible { outline: 2px solid #DA283D; outline-offset: 2px; }
    @media (max-width: 345px) {
      .myst-fm-block-header:has(.myst-fm-launch-button) .myst-fm-block-subject { flex-basis:100%; }
      .myst-fm-block-header:has(.myst-fm-launch-button) .flex-grow {display:none;}
    }
    .cookbook-slow-start {
      margin: 0 0 16px; padding: 12px 16px; border-left: 4px solid #F59E0B; border-radius: 4px;
      background: #FFF4D6; color: #1A1A1A;
    }
  `;

  // When Python cannot start (for example, the network blocks PyPI), cells stay busy and nothing says why.
  const runButtons = 'button[title="Run all cells"], button[title="Run cell"]';
  const outputs = () => [...document.querySelectorAll(".myst-jp-nb-block .jp-OutputArea-output")].map((output) =>
    output.closest(".myst-jp-nb-block").id + output.textContent + output.querySelectorAll("img, iframe, svg, canvas, table").length);
  const note = document.createElement("div");
  note.className = "cookbook-slow-start";
  note.setAttribute("role", "status");
  note.textContent = "This is taking longer than expected. If nothing appears, open this recipe in Google Colab instead.";
  let page, savedOutputs, runButtonsSince, noteTimer, pythonAnswered;

  function watchPython() {
    if (page !== pageSlug()) {
      clearTimeout(noteTimer);
      note.remove();
      page = pageSlug();
      savedOutputs = new Set();
      runButtonsSince = noteTimer = pythonAnswered = undefined;
    }
    if (pythonAnswered || !litePages.has(page)) return;
    // MyST draws the saved results again just after the Run buttons appear, so those are not an answer.
    if (!runButtonsSince && document.querySelector(runButtons)) runButtonsSince = Date.now();
    if (runButtonsSince && Date.now() - runButtonsSince < 10000) outputs().forEach((output) => savedOutputs.add(output));
    if (noteTimer && (document.querySelector(".jp-Stdin-input") || outputs().some((output) => !savedOutputs.has(output)))) {
      clearTimeout(noteTimer);
      note.remove();
      pythonAnswered = true;
    }
  }

  function waitForPython(event) {
    if (noteTimer || pythonAnswered || !litePages.has(page) || !event.target.closest?.(runButtons)) return;
    outputs().forEach((output) => savedOutputs.add(output));
    noteTimer = setTimeout(() => document.querySelector(".myst-fm-block")?.after(note), 60000);
  }

  // The rocket opens the notebook in Colab; MyST's own launch button cannot do that.
  function updateRocket(header, url) {
    let rocket = header?.querySelector('a[data-colab="launch"]');
    if (!header || !url) {
      rocket?.remove();
      return;
    }
    const native = header.querySelector("button.myst-fm-launch-button");
    if (!rocket) {
      rocket = document.createElement("a");
      rocket.className = "myst-fm-launch-button text-inherit hover:text-inherit";
      rocket.dataset.colab = "launch";
      rocket.title = "Open in Google Colab";
      rocket.setAttribute("aria-label", rocket.title);
      rocket.target = "_blank";
      rocket.rel = "noopener noreferrer";
      rocket.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5c3 2.4 4.3 5.8 4.3 9.3 0 1.4-.3 2.8-.9 4H8.6a10 10 0 0 1-.9-4c0-3.5 1.3-6.9 4.3-9.3z"/><circle cx="12" cy="9.5" r="1.7"/><path d="M8.2 13.3 5.4 16v3.2l3.2-1.6M15.8 13.3l2.8 2.7v3.2l-3.2-1.6M10.2 20.2c.4 1 1 1.6 1.8 1.8.8-.2 1.4-.8 1.8-1.8"/></svg>';
      if (native) native.replaceWith(rocket);
      else header.append(rocket);
    } else native?.remove();
    if (rocket.href !== url) rocket.href = url;
  }

  function updateLaunchers() {
    showPowerButton();
    watchPython();
    const header = document.querySelector(".myst-fm-block-header");
    const slug = pageSlug();
    const edit = header?.querySelector(".myst-fm-edit-link:not([data-fallback])");
    const path = notebooks.get(slug) || edit?.pathname.match(/\/book\/notebooks\/[^/]+\.ipynb$/)?.[0];
    const fallback = header?.querySelector("[data-fallback]");
    // MyST cannot infer an edit URL in a preview built outside a Git checkout.
    if (header && path && !edit) {
      const target = "https://github.com/" + repo + "/edit/" + ref + path;
      if (!fallback) {
        const link = document.createElement("a");
        link.className = "myst-fm-edit-link text-inherit hover:text-inherit";
        link.dataset.fallback = "edit";
        link.title = "Edit This Page";
        link.setAttribute("aria-label", link.title);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.href = target;
        link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".65"><path d="M12 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 5l3 3M19 2l3 3-12 12-4 1 1-4z"/></svg>';
        header.querySelector(".myst-fm-downloads-dropdown")?.before(link);
      } else if (fallback.href !== target) fallback.href = target;
    } else fallback?.remove();
    const url = path ? colab + "blob/" + ref + path : colab;
    for (const link of document.querySelectorAll('a[href^="' + colab + '"]')) {
      if (link.textContent.trim() === "Open in Colab" && link.href !== url) link.href = url;
    }
    updateRocket(header, path ? url : null);
  }

  // Let MyST hydrate the server-rendered controls before adding DOM children.
  function start() {
    if (style.isConnected) return;
    document.head.append(style);
    window.addEventListener("popstate", updateLaunchers);
    document.addEventListener("click", waitForPython, true);
    updateLaunchers();
    new MutationObserver(updateLaunchers).observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["href"],
    });
  }
  window.addEventListener("load", () => {
    // Defer the extra Edit link until the initial React render has settled.
    const timer = setTimeout(start, 1200);
    document.addEventListener("click", () => {
      clearTimeout(timer);
      start();
    }, { once: true, capture: true });
  }, { once: true });
})();
