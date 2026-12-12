// MyST renders the launch dialog in a portal and navigates without a full reload.
(() => {
  const { repo, ref, binder } = document.currentScript.dataset;
  const notebooks = new Map(Object.entries(JSON.parse(document.currentScript.dataset.notebooks)));
  // Leave the server-rendered body unchanged for MyST hydration.
  document.currentScript.remove();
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
    .myst-fm-launch-modal { max-width: min(400px, calc(100vw - 24px)); }
    .cookbook-launch { display: flex; flex-wrap: wrap; gap: 8px; padding: 6px 6px 12px 0; }
    .cookbook-launch a {
      display: inline-flex; padding: 7px 12px; border: 1px solid currentColor; border-radius: 6px;
      color: inherit; font: 600 14px/1.4 system-ui; text-decoration: none;
    }
    .cookbook-launch a:first-child { background: #882e46; border-color: #882e46; color: white; }
    .cookbook-launch a:hover { text-decoration: underline; }
    .myst-jp-nb-toolbar { position: relative; top: auto; }
    @media (max-width: 345px) {
      .myst-fm-block-header:has(.myst-fm-launch-button) .myst-fm-block-subject { flex-basis:100%; }
      .myst-fm-block-header:has(.myst-fm-launch-button) .flex-grow {display:none;}
    }
  `;


  function updateLaunchers() {
    const header = document.querySelector(".myst-fm-block-header");
    const slug = location.pathname.split("/").filter(Boolean).pop();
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

    const modal = document.querySelector(".myst-fm-launch-modal");
    if (!modal || !path) return;
    const previous = modal.querySelector(".cookbook-launch");
    if (previous?.firstElementChild.href === url) return;
    const shortcuts = document.createElement("div");
    shortcuts.className = "cookbook-launch";
    const binderUrl = binder + "/v2/gh/" + repo + "/" + ref + "?urlpath=lab/tree" + path;
    for (const [label, href] of [["Open in Google Colab", url], ["Open in Binder", binderUrl]]) {
      const link = document.createElement("a");
      link.textContent = label;
      link.href = href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      shortcuts.append(link);
    }
    if (previous) previous.replaceWith(shortcuts);
    else modal.prepend(shortcuts);
  }

  // Let MyST hydrate the server-rendered controls before adding DOM children.
  function start() {
    if (style.isConnected) return;
    document.head.append(style);
    window.addEventListener("popstate", updateLaunchers);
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
