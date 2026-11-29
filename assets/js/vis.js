// Bygger knappene (innhold.js) og konseptene (konsepter.js) på forsiden. Du trenger ikke endre denne.
(function () {
  var MAANEDER = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august",
                  "september", "oktober", "november", "desember"];

  function dato(s) {
    var m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(s || "");
    if (!m) return s || "";
    var maaned = MAANEDER[parseInt(m[2], 10) - 1];
    return m[3] ? parseInt(m[3], 10) + ". " + maaned + " " + m[1] : maaned + " " + m[1];
  }

  function el(tag, klasse, tekst) {
    var e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (tekst) e.textContent = tekst;
    return e;
  }

  var nav = document.getElementById("nav");
  (typeof SIDER !== "undefined" ? SIDER : []).forEach(function (side) {
    var a = el("a", "button", side.tittel);
    a.href = side.fil;
    nav.appendChild(a);
  });
  if (!nav.children.length) nav.hidden = true;

  var liste = document.getElementById("konsepter");
  var konsepter = typeof KONSEPTER !== "undefined" ? KONSEPTER : [];
  if (!konsepter.length) { liste.closest("main").hidden = true; return; }

  konsepter.forEach(function (k, index) {
    var artikkel = el("article", "entry");
    artikkel.appendChild(el("div", "number", String(k.nr || konsepter.length - index)));
    var innhold = el("div");
    innhold.appendChild(el("h3", "", k.tittel));
    if (k.dato) {
      var t = el("time", "", dato(k.dato));
      t.setAttribute("datetime", k.dato);
      innhold.appendChild(t);
    }
    [].concat(k.tekst || []).forEach(function (avsnitt) {
      innhold.appendChild(el("p", "", avsnitt));
    });
    if (k.lenke) {
      var a = el("a", "button", "Les mer");
      a.href = k.lenke;
      innhold.appendChild(a);
    }
    artikkel.appendChild(innhold);
    liste.appendChild(artikkel);
  });
})();
