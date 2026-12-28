(function () {
  const shell = document.querySelector(".page-shell");
  if (!shell) return;

  function shellIsScroller() {
    const overflow = getComputedStyle(shell).overflowY;
    return overflow === "auto" || overflow === "scroll";
  }

  function scrollToHash(hash, smooth) {
    if (!hash || hash === "#") return false;
    const id = decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (!target || !shellIsScroller()) return false;
    const header = document.querySelector(".site-header");
    const headerOffset = header ? header.getBoundingClientRect().height + 12 : 0;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = target.getBoundingClientRect().top - shell.getBoundingClientRect().top + shell.scrollTop - Math.max(margin, headerOffset);
    shell.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
    return true;
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !shellIsScroller()) return;
    const hash = link.getAttribute("href");
    if (!scrollToHash(hash, !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    event.preventDefault();
    history.pushState(null, "", hash);
  });

  if (location.hash) {
    requestAnimationFrame(() => scrollToHash(location.hash, false));
  }
})();
