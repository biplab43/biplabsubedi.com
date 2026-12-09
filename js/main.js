(function () {
  // Pop-ups that load a separate page only when someone opens them
  function setup(dialogId, openId, closeId, frameId) {
    var d = document.getElementById(dialogId);
    var openBtn = document.getElementById(openId);
    var closeBtn = document.getElementById(closeId);
    var frame = document.getElementById(frameId);
    var isLink = openBtn && openBtn.tagName === "A";
    if (!d || !openBtn || typeof d.showModal !== "function") {
      // A real link still works without the pop-up; a button has nothing to fall back on
      if (openBtn && !isLink) openBtn.hidden = true;
      return;
    }
    openBtn.addEventListener("click", function (e) {
      // Let Ctrl/Cmd/Shift-click and middle-click open the page in a new tab as usual
      if (isLink && (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0)) return;
      e.preventDefault();
      if (frame && !frame.getAttribute("src")) { frame.setAttribute("src", frame.getAttribute("data-src")); }
      d.showModal();
    });
    closeBtn.addEventListener("click", function () { d.close(); });
    d.addEventListener("click", function (e) { var r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { d.close(); } });
  }
  setup("ikigai-dialog", "ikigai-open", "ikigai-close", "ikigai-frame");
  setup("services-dialog", "services-open", "services-close", "services-frame");
})();
