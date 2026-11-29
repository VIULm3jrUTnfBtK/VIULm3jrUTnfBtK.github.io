// Bygger knappene og innleggene på forsiden fra innhold.js. Du trenger ikke endre denne.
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

  var liste = document.getElementById("innlegg");
  var innlegg = typeof INNLEGG !== "undefined" ? INNLEGG : [];
  if (!innlegg.length) { liste.closest("main").hidden = true; return; }

  innlegg.forEach(function (i, index) {
    var artikkel = el("article", "entry");
    artikkel.appendChild(el("div", "number", String(i.nr || innlegg.length - index)));
    var innhold = el("div");
    innhold.appendChild(el("h2", "", i.tittel));
    if (i.dato) {
      var t = el("time", "", dato(i.dato));
      t.setAttribute("datetime", i.dato);
      innhold.appendChild(t);
    }
    if (i.tekst) innhold.appendChild(el("p", "", i.tekst));
    if (i.lenke) {
      var a = el("a", "button", "Les mer");
      a.href = i.lenke;
      innhold.appendChild(a);
    }
    artikkel.appendChild(innhold);
    liste.appendChild(artikkel);
  });
})();
