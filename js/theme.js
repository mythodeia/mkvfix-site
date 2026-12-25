(function () {
  var dark = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  try { document.documentElement.dataset.theme = localStorage.getItem("mkvfix-theme") || dark; }
  catch (e) { document.documentElement.dataset.theme = dark; }
})();
