(function () {
  // Digistore24 checkout links by language and kit. Leave "" to keep the button without a link.
  var CHECKOUT = {
    en: { "1": "", "2": "", "3": "" },
    es: { "1": "", "2": "", "3": "" }
  };
  var links = CHECKOUT[document.documentElement.lang] || CHECKOUT.en;
  var btn = document.getElementById("buy-btn"), img = document.getElementById("kit-img");
  var base = img.getAttribute("src").replace(/kit\d\.jpg.*$/, "");
  function kit() { return document.querySelector('input[name="kit"]:checked').value; }
  // Keeps the ad parameters (UTMs) from the page URL
  function setLink() {
    var link = links[kit()];
    if (!link) { btn.removeAttribute("href"); return; }
    var u = new URL(link);
    new URLSearchParams(location.search).forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.append(k, v); });
    btn.href = u.toString();
  }
  function update() {
    setLink();
    img.src = base + "kit" + kit() + ".jpg";
    document.querySelectorAll(".kit").forEach(function (k) { k.classList.toggle("on", k.querySelector("input").checked); });
  }
  document.querySelectorAll('input[name="kit"]').forEach(function (r) { r.addEventListener("change", update); });
  btn.addEventListener("click", setLink);
  update();
})();
