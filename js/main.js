(function () {
  // Pop-ups that load a separate page only when someone opens them
  function setup(dialogId, openId, closeId, frameId) {
    var d = document.getElementById(dialogId);
    var openBtn = document.getElementById(openId);
    var closeBtn = document.getElementById(closeId);
    var frame = document.getElementById(frameId);
    if (!d || !openBtn || typeof d.showModal !== "function") { if (openBtn) openBtn.hidden = true; return; }
    openBtn.addEventListener("click", function () {
      if (frame && !frame.getAttribute("src")) { frame.setAttribute("src", frame.getAttribute("data-src")); }
      d.showModal();
    });
    closeBtn.addEventListener("click", function () { d.close(); });
    d.addEventListener("click", function (e) { var r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { d.close(); } });
  }
  setup("ikigai-dialog", "ikigai-open", "ikigai-close", "ikigai-frame");
  setup("services-dialog", "services-open", "services-close", "services-frame");
})();
