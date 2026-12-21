// "Pick a Color" box.
// Clicking a radio button puts  data-theme="blue"  (etc.) on the <html> tag.
// The CSS has a matching  [data-theme="blue"] { ... }  block that swaps the colors.
// The choice is saved in the visitor's browser so it sticks on reload.
(function () {
  var KEY = "profile-theme";
  var root = document.documentElement;

  function apply(name) {
    if (name === "default") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", name);
  }

  var saved = "default";
  try { saved = localStorage.getItem(KEY) || "default"; } catch (e) { /* storage blocked: ignore */ }
  apply(saved);

  var radios = document.querySelectorAll('input[name="theme"]');
  radios.forEach(function (radio) {
    radio.checked = (radio.value === saved);
    radio.addEventListener("change", function () {
      apply(radio.value);
      try { localStorage.setItem(KEY, radio.value); } catch (e) {}
    });
  });
})();
