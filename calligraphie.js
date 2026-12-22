/* Outil « اكتب اسمك بالخطّ العربيّ » de la page d'accueil.
   Pour ajouter ou retirer un style : modifier la liste STYLES ci-dessous.
   Les polices sont libres (Google Fonts). Le texte saisi reste dans le
   navigateur de l'élève : il n'est ni envoyé ni enregistré. */
(function () {
  var STYLES = [
    { id: "naskh", ar: "النّسخ", fr: "Naskh", note: "خطّ الكتب والمصاحف: واضح وسهل القراءة.", noteFr: "L'écriture des livres et des manuscrits : claire et facile à lire.", polices: [
      ["Amiri", 400, "نسخ كلاسيكيّ", "Naskh classique"], ["Amiri Quran", 400, "خطّ المصحف", "Style coranique"],
      ["Scheherazade New", 400, "نسخ تقليديّ", "Naskh traditionnel"], ["Lateef", 400, "نسخ رشيق", "Naskh élancé"],
      ["Ruwudu", 400, "نسخ إفريقيّ", "Naskh ouest-africain"], ["Alkalami", 400, "خطّ القلم", "Au calame, Afrique de l'Ouest"]] },
    { id: "kufi", ar: "الكوفيّ", fr: "Coufique", note: "من أقدم الخطوط العربيّة: زوايا وخطوط مستقيمة.", noteFr: "L'un des plus anciens styles : des angles et des lignes droites.", polices: [
      ["Reem Kufi", 700, "كوفيّ", "Coufique"], ["Qahiri", 400, "كوفيّ قاهريّ", "Coufique du Caire"],
      ["Noto Kufi Arabic", 700, "كوفيّ هندسيّ", "Coufique géométrique"], ["Kufam", 600, "كوفيّ معاصر", "Coufique contemporain"]] },
    { id: "ruqaa", ar: "الرّقعة والفارسيّ", fr: "Ruqʿa et persan", note: "الرّقعة خطّ الكتابة اليوميّة، والنّستعليق خطّ الشّعر الفارسيّ.", noteFr: "La ruqʿa sert à l'écriture courante ; le nastaliq est le style de la poésie persane.", polices: [
      ["Aref Ruqaa", 400, "رقعة", "Ruqʿa"], ["Aref Ruqaa", 700, "رقعة عريضة", "Ruqʿa grasse"],
      ["Gulzar", 400, "نستعليق", "Nastaliq"], ["Noto Nastaliq Urdu", 400, "نستعليق أرديّ", "Nastaliq ourdou"],
      ["Mirza", 400, "فارسيّ", "D'inspiration persane"]] },
    { id: "zukhruf", ar: "الزّخرفيّ", fr: "Décoratif", note: "خطوط للعناوين والملصقات واللّافتات.", noteFr: "Pour les titres, les affiches et les enseignes.", polices: [
      ["Rakkas", 400, "خطّ الملصقات", "Affiche"], ["Katibeh", 400, "زخرفيّ رفيع", "Décoratif fin"],
      ["Jomhuria", 400, "عنوان عريض", "Titre massif"], ["Lalezar", 400, "زخرفيّ ناعم", "Tout en rondeur"],
      ["Blaka", 400, "قوطيّ", "Gothique"], ["Vibes", 400, "زخرفيّ حرّ", "Fantaisie"], ["Marhey", 600, "مرح", "Joyeux"]] }
  ];
  // [identifiant, encre, fond (null = transparent), arabe, français]
  var COULEURS = [
    ["encre", "#16243b", "#fbf6e9", "حبر على ورق", "Encre sur papier"],
    ["nuit", "#f0c860", "#101c30", "ذهبيّ على أزرق ليليّ", "Or sur bleu nuit"],
    ["bleu", "#ffffff", "#1f5aa6", "أبيض على أزرق", "Blanc sur bleu"],
    ["vert", "#ffffff", "#1d6e5f", "أبيض على أخضر", "Blanc sur vert"],
    ["ocre", "#8a5a0c", "#fbf0d6", "بنّيّ على رمليّ", "Ocre sur sable"],
    ["vide", "#16243b", null, "خلفيّة شفّافة", "Fond transparent"]
  ];
  var LETTRES = "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ء أ إ آ ؤ ئ ة ى".split(" ");
  var SIGNES = [["\u064e", "فتحة"], ["\u064f", "ضمّة"], ["\u0650", "كسرة"], ["\u0652", "سكون"], ["\u0651", "شدّة"]];
  var EXEMPLES = ["سلمى", "يوسف", "أهلًا وسهلًا", "العلم نور"];
  var DEFAUT = "اسمك";

  var hote = document.getElementById("calligraphie-outil");
  if (!hote) return;

  hote.innerHTML =
    '<div class="cl-saisie"><label for="cl-texte">اسمك أو جملة قصيرة <span lang="fr">Ton prénom ou une petite phrase, en lettres arabes</span></label>' +
    '<div class="cl-ligne"><input id="cl-texte" type="text" lang="ar" dir="rtl" maxlength="40" autocomplete="off" spellcheck="false" placeholder="اكتب هنا" aria-describedby="cl-msg">' +
    '<button type="button" class="cl-b" id="cl-clavier-b" aria-expanded="false" aria-controls="cl-clavier">لوحة الحروف <span lang="fr">Clavier</span></button></div>' +
    '<p id="cl-msg" role="status"></p>' +
    '<div class="cl-clavier" id="cl-clavier" hidden>' +
      LETTRES.map(function (l) { return '<button type="button" data-l="' + l + '">' + l + "</button>"; }).join("") +
      SIGNES.map(function (s) { return '<button type="button" data-l="' + s[0] + '" aria-label="' + s[1] + '" title="' + s[1] + '">\u0640' + s[0] + "</button>"; }).join("") +
      '<button type="button" class="large" data-l=" ">مسافة</button><button type="button" class="large" data-l="eff">حذف</button></div>' +
    '<div class="cl-ex"><span>جرّب:</span>' + EXEMPLES.map(function (e) { return '<button type="button" data-ex="' + e + '">' + e + "</button>"; }).join("") + "</div></div>" +
    '<div class="cl-scene"><div class="cl-tableau"><canvas id="cl-grand" width="1600" height="900" role="img"></canvas></div>' +
    '<div class="cl-actions"><div class="cl-couleurs" role="group" aria-label="الألوان / Couleurs">' +
      COULEURS.map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-pressed="false" aria-label="' + c[3] + " / " + c[4] + '" title="' + c[3] + " / " + c[4] + '" style="--e:' + c[1] + ";--f:" + (c[2] || "transparent") + '"' + (c[2] ? "" : ' class="vide"') + "><span>ع</span></button>"; }).join("") +
    '</div><button type="button" class="cl-b plein" id="cl-png">حمّل الصّورة <span lang="fr">Télécharger</span></button></div></div>' +
    '<div class="cl-choix"><div class="cl-familles" role="group" aria-label="أنواع الخطوط / Styles">' +
      STYLES.map(function (s) { return '<button type="button" class="onglet" data-f="' + s.id + '" aria-pressed="false">' + s.ar + '<span lang="fr">' + s.fr + "</span></button>"; }).join("") +
    '</div><p class="cl-note" id="cl-note"></p><div class="cl-styles" id="cl-styles"></div></div>';

  var $ = function (id) { return document.getElementById(id); };
  var champ = $("cl-texte"), msg = $("cl-msg"), grand = $("cl-grand"), grille = $("cl-styles");
  var famille = STYLES[0], police = famille.polices[0], couleur = COULEURS[0], tour = 0, liees = false;

  function chargerPolices() { // une seule fois, quand l'outil approche de l'écran
    if (liees) return liees;
    var graisses = {};
    STYLES.forEach(function (s) { s.polices.forEach(function (p) { (graisses[p[0]] = graisses[p[0]] || []).push(p[1]); }); });
    var url = "https://fonts.googleapis.com/css2?" + Object.keys(graisses).map(function (n) {
      return "family=" + n.replace(/ /g, "+") + ":wght@" + graisses[n].join(";");
    }).join("&") + "&display=swap";
    liees = new Promise(function (ok) {
      var l = document.createElement("link");
      l.rel = "stylesheet"; l.href = url; l.onload = l.onerror = function () { ok(); };
      document.head.appendChild(l);
    });
    return liees;
  }

  // Texte à dessiner : seulement ce qui s'écrit en arabe
  function texte() {
    var t = champ.value.replace(/[A-Za-z\u00c0-\u024f]/g, "").replace(/\s+/g, " ").trim();
    return /[\u0621-\u064a]/.test(t) ? t : "";
  }
  function lignes(t) { // une phrase longue passe sur deux lignes équilibrées
    if (t.length < 15 || t.indexOf(" ") < 0) return [t];
    var mieux = null;
    for (var i = 0; i < t.length; i++) if (t[i] === " ") {
      var e = Math.abs(i - (t.length - i));
      if (!mieux || e < mieux[0]) mieux = [e, i];
    }
    return [t.slice(0, mieux[1]), t.slice(mieux[1] + 1)];
  }
  // Dessine le texte centré, aussi grand que possible, d'après l'encre réelle des lettres
  function dessiner(cv, t, p, encre, marge) {
    var x = cv.getContext("2d"), ls = lignes(t), T = 200;
    x.direction = "rtl"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.fillStyle = encre;
    var f = function (k) { return p[1] + " " + k + 'px "' + p[0] + '", "Noto Naskh Arabic", serif'; };
    x.font = f(T);
    var m = ls.map(function (l) { return x.measureText(l); });
    var ecart = ls.length > 1 ? T * 0.16 : 0, L = 0, H = ecart;
    m.forEach(function (a) {
      L = Math.max(L, a.actualBoundingBoxLeft + a.actualBoundingBoxRight);
      H += a.actualBoundingBoxAscent + a.actualBoundingBoxDescent;
    });
    var k = Math.min(cv.width * (1 - 2 * marge) / L, cv.height * (1 - 2 * marge) / H);
    x.font = f(T * k);
    var y = (cv.height - H * k) / 2;
    ls.forEach(function (l, i) {
      var a = m[i];
      y += a.actualBoundingBoxAscent * k;
      x.fillText(l, cv.width / 2 + (a.actualBoundingBoxLeft - a.actualBoundingBoxRight) / 2 * k, y);
      y += (a.actualBoundingBoxDescent + ecart) * k;
    });
  }
  function pret(p, t) { // attend la police, sans bloquer l'outil si le réseau échoue
    return chargerPolices().then(function () { return document.fonts.load(p[1] + ' 40px "' + p[0] + '"', t); }).catch(function () {});
  }

  function peindreGrand(n) {
    var t = texte() || DEFAUT, p = police, c = couleur;
    return pret(p, t).then(function () {
      if (n !== tour) return;
      var x = grand.getContext("2d");
      x.clearRect(0, 0, grand.width, grand.height);
      if (c[2]) { x.fillStyle = c[2]; x.fillRect(0, 0, grand.width, grand.height); }
      x.globalAlpha = texte() ? 1 : 0.35;
      dessiner(grand, t, p, c[1], 0.14);
      x.globalAlpha = 1;
      grand.setAttribute("aria-label", t + " — " + p[2] + " / " + p[3]);
    });
  }
  function peindreCartes(n) {
    var t = texte() || DEFAUT, encre = getComputedStyle(hote).color;
    grille.querySelectorAll("canvas").forEach(function (cv, i) {
      var p = famille.polices[i];
      pret(p, t).then(function () {
        if (n !== tour) return;
        cv.getContext("2d").clearRect(0, 0, cv.width, cv.height);
        dessiner(cv, t, p, encre, 0.1);
      });
    });
  }
  function peindre() { tour++; peindreGrand(tour); peindreCartes(tour); }

  function message() {
    var latin = /[A-Za-z\u00c0-\u024f]/.test(champ.value);
    msg.innerHTML = latin ? 'اكتب بالحروف العربيّة. <span lang="fr">Écris en lettres arabes : le clavier ci-dessous peut t\'aider.</span>' : "";
    if (latin) clavier(true);
    $("cl-png").disabled = !texte();
  }
  function clavier(ouvert) { $("cl-clavier").hidden = !ouvert; $("cl-clavier-b").setAttribute("aria-expanded", ouvert); }
  function marquer() {
    hote.querySelectorAll("[data-f]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.f === famille.id); });
    hote.querySelectorAll("[data-c]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.c === couleur[0]); });
    grille.querySelectorAll("button").forEach(function (b, i) { b.setAttribute("aria-pressed", famille.polices[i] === police); });
    hote.querySelector(".cl-tableau").classList.toggle("damier", !couleur[2]);
  }
  function montrerFamille(s) {
    famille = s; police = s.polices[0];
    $("cl-note").innerHTML = s.note + ' <span lang="fr">' + s.noteFr + "</span>";
    grille.innerHTML = s.polices.map(function (p, i) {
      return '<button type="button" data-p="' + i + '"><canvas width="480" height="220" aria-hidden="true"></canvas><b>' + p[2] + '</b><small lang="fr">' + p[3] + "</small></button>";
    }).join("");
    marquer();
  }
  function inserer(l) {
    var a = champ.selectionStart, b = champ.selectionEnd, v = champ.value;
    if (a == null) a = b = v.length;
    if (l === "eff") { if (a === b && a > 0) a--; l = ""; }
    else if (v.length - (b - a) >= champ.maxLength) return;
    champ.value = v.slice(0, a) + l + v.slice(b);
    champ.setSelectionRange(a + l.length, a + l.length);
    saisie();
  }
  var attente;
  function saisie() { message(); clearTimeout(attente); attente = setTimeout(peindre, 60); }

  champ.addEventListener("input", saisie);
  $("cl-clavier").addEventListener("mousedown", function (e) { e.preventDefault(); }); // garde le curseur dans le champ
  hote.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var d = b.dataset;
    if (d.l) inserer(d.l);
    else if (d.ex) { champ.value = d.ex; message(); peindre(); }
    else if (d.f) { montrerFamille(STYLES.find(function (s) { return s.id === d.f; })); peindre(); }
    else if (d.p) { police = famille.polices[+d.p]; marquer(); tour++; peindreGrand(tour); peindreCartes(tour); }
    else if (d.c) { couleur = COULEURS.find(function (c) { return c[0] === d.c; }); marquer(); peindre(); }
    else if (b.id === "cl-clavier-b") clavier($("cl-clavier").hidden);
    else if (b.id === "cl-png") telecharger();
  });
  function telecharger() {
    tour++; peindreCartes(tour);
    peindreGrand(tour).then(function () {
      grand.toBlob(function (blob) {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "calligraphie-" + texte().replace(/[^\u0621-\u064a ]/g, "").replace(/ /g, "-") + ".png";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
      }, "image/png");
    });
  }
  if (window.matchMedia) {
    var sombre = matchMedia("(prefers-color-scheme:dark)");
    if (sombre.addEventListener) sombre.addEventListener("change", peindre);
  }

  montrerFamille(famille); message();
  if ("IntersectionObserver" in window) {
    var oeil = new IntersectionObserver(function (es) {
      if (es.some(function (x) { return x.isIntersecting; })) { oeil.disconnect(); peindre(); }
    }, { rootMargin: "500px" });
    oeil.observe(hote);
  } else peindre();
})();
