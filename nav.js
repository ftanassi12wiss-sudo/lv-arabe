/* Barre de navigation des activités (fiches, jeux).
   Ajoutée automatiquement par la ligne
     <script src="progression.js"></script><script src="nav.js"></script>
   en bas de chaque page d'activité. Rien à modifier ici :
   l'ordre précédent / suivant vient de progression.js. */
(function () {
  var NIVEAUX = window.NIVEAUX || [];
  var fichier = decodeURIComponent(location.pathname.split("/").pop() || "index.html");

  // Retrouver l'activité courante et la liste ordonnée de son niveau
  var niveau = null, liste = [], pos = -1;
  NIVEAUX.forEach(function (n) {
    var l = [];
    n.axes.forEach(function (a, i) {
      a.seqs.forEach(function (s) {
        s.res.forEach(function (r) { l.push({ r: r, axe: i }); });
      });
    });
    l.forEach(function (x, k) {
      if (!niveau && x.r.href === fichier) { niveau = n; liste = l; pos = k; }
    });
  });

  // Page « outil » (méthodologie...) : fragment indépendant, sans précédent / suivant
  var outil = false;
  if (!niveau) NIVEAUX.forEach(function (n) {
    (n.outils ? n.outils.res : []).forEach(function (r) {
      if (!niveau && r.href === fichier) { niveau = n; outil = true; }
    });
  });

  // Habillage commun : ajouté ici aux nouvelles pages qui ne l'ont pas encore
  if (niveau && !document.documentElement.dataset.niv) document.documentElement.dataset.niv = niveau.id;
  if (!document.querySelector('link[href="theme.css"]')) {
    var theme = document.createElement("link");
    theme.rel = "stylesheet"; theme.media = "screen"; theme.href = "theme.css";
    document.head.appendChild(theme);
  }

  var accueil = "index.html";
  var prec = niveau && !outil && pos > 0 ? liste[pos - 1] : null;
  var suiv = niveau && !outil && pos < liste.length - 1 ? liste[pos + 1] : null;
  var lienNiveau = !niveau ? accueil : outil ? accueil + "#" + niveau.id + "-outils" : accueil + "#" + niveau.id + "-axe-" + (liste[pos].axe + 1);
  var nomNiveau = niveau ? niveau.ar : "الصّفحة الرّئيسيّة";

  var ico = {
    maison: '<path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h5v-6h3v6h5V9.5"/>',
    // en arabe (droite → gauche) : « précédent » pointe vers la droite, « suivant » vers la gauche
    prec: '<path d="M9 5l7 7-7 7"/>',
    suiv: '<path d="M15 5l-7 7 7 7"/>',
    porte: '<path d="M6 21V10a6 6 0 0 1 12 0v11M4 21h16M14.5 14.5h.01"/>'
  };
  function svg(d) {
    return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function bouton(href, icone, texte, titre, classe) {
    if (!href) return '<span class="b off ' + (classe || "") + '" aria-disabled="true">' + svg(icone) + '<span class="t">' + texte + "</span></span>";
    return '<a class="b ' + (classe || "") + '" href="' + esc(href) + '" title="' + esc(titre || texte) + '">' + svg(icone) + '<span class="t">' + texte + "</span></a>";
  }

  var hote = document.createElement("div");
  hote.id = "nav-lv-arabe";
  var racine = hote.attachShadow ? hote.attachShadow({ mode: "open" }) : hote;
  racine.innerHTML =
    "<style>" +
    ":host{--bleu:#1b46dc;--vert:#04765a;--ocre:#a15600;all:initial}" +
    "nav{position:fixed;z-index:2147483000;bottom:calc(14px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);" +
    "display:flex;align-items:center;gap:2px;padding:5px;border-radius:40px;background:#081872;color:#fff;direction:rtl;" +
    "font:600 15px/1.2 'Tajawal','Noto Naskh Arabic',Arial,sans-serif;box-shadow:0 10px 30px -8px #0008,0 0 0 1px #ffffff1f;max-width:calc(100vw - 16px)}" +
    ".b{display:flex;align-items:center;gap:7px;padding:9px 14px;border-radius:30px;color:#fff;text-decoration:none;white-space:nowrap}" +
    "a.b:hover{background:#ffffff1f}a.b:focus-visible{outline:3px solid #ff7a1a;outline-offset:1px}" +
    ".b.off{opacity:.35}" +
    ".niv{background:var(--c,#1b46dc)}a.niv:hover{background:var(--c,#1b46dc);filter:brightness(1.12)}" +
    ".sep{width:1px;height:22px;background:#ffffff2e;margin:0 3px}" +
    "@media (max-width:560px){.b .t{display:none}.b{padding:10px 13px}.niv .t{display:inline}}" +
    "@media (max-width:360px){.niv .t{display:none}}" +
    "@media print{nav{display:none}}" +
    "</style>" +
    '<nav aria-label="التّنقّل بين الأنشطة">' +
    bouton(accueil, ico.maison, "الرّئيسيّة", "الصّفحة الرّئيسيّة / Accueil") +
    '<span class="sep"></span>' +
    bouton(prec && prec.r.href, ico.prec, "السّابق", prec ? "السّابق: " + prec.r.ar : "") +
    bouton(lienNiveau, ico.porte, esc(nomNiveau), "العودة إلى " + nomNiveau + " / Retour au niveau", "niv") +
    bouton(suiv && suiv.r.href, ico.suiv, "التّالي", suiv ? "التّالي: " + suiv.r.ar : "") +
    "</nav>";
  if (niveau) hote.style.setProperty("--c", niveau.couleur.replace(/^var\((--\w+)\)$/, function (m, v) { return { "--bleu": "#1b46dc", "--vert": "#04765a", "--ocre": "#a15600" }[v] || "#1b46dc"; }));

  // Espace en bas de page pour que la barre ne cache pas la fin du contenu
  var cale = document.createElement("div");
  cale.className = "lv-cale";
  cale.setAttribute("aria-hidden", "true");
  cale.style.cssText = "height:76px";
  document.body.appendChild(cale);
  document.body.appendChild(hote);
})();

/* Logo en haut de chaque fiche et signature dans l'en-tête de chaque page des PDF (bouton « حفظ PDF »).
   Pour changer la signature : modifier la ligne SIGNATURE. */
(function () {
  var SIGNATURE = "M. Fatnassi, enseignant de la langue arabe 2D";
  var LOGO = "logo-isc-aefe.png";
  if (!document.querySelector(".btn-print")) return; // les jeux n'ont pas de PDF
  var page = document.querySelector(".container,.wrap");
  if (!page) return;

  var css = document.createElement("style");
  css.textContent =
    ".lv-logo{box-sizing:border-box;max-width:" + getComputedStyle(page).maxWidth + ";margin:0 auto 14px;padding:10px 18px;background:#fff;border-radius:12px;text-align:center}" +
    ".lv-logo img{display:inline-block;width:260px;max-width:100%;height:auto;vertical-align:middle}" +
    ".lv-signature{display:none}" +
    "@media print{#nav-lv-arabe,.lv-cale{display:none!important}html,body{padding:0!important;margin:0!important;min-height:0!important}.lv-logo{padding:0;margin-bottom:12px}" +
    ".container,.wrap{margin-bottom:0!important;padding-bottom:0!important}.container>.tab-content:last-of-type{padding-bottom:0!important}.container>.tab-content:last-of-type>:last-child{margin-bottom:0!important}" +
    // body devient un tableau à l'impression : son en-tête se répète en haut de chaque page
    "body{display:table!important;table-layout:fixed;width:100%!important}" +
    ".lv-signature{display:table-header-group;break-inside:avoid}" +
    ".lv-signature span{display:block;direction:ltr;text-align:left;margin:0 0 14px;padding:0 4px 6px;border-bottom:1px solid #999;color:#000;font:600 13px/1.4 'Noto Serif',Georgia,serif}" +
    // le dernier onglet ne doit pas ajouter une page vide
    ".container>.tab-content:last-of-type{page-break-after:auto!important;break-after:auto!important}}";
  document.head.appendChild(css);

  var logo = document.createElement("div");
  logo.className = "lv-logo";
  logo.innerHTML = '<img src="' + LOGO + '" width="359" height="90" alt="ISC, établissement partenaire de l\'AEFE">';
  page.parentNode.insertBefore(logo, page);

  var sign = document.createElement("div");
  sign.className = "lv-signature"; sign.lang = "fr"; sign.innerHTML = "<span>" + SIGNATURE + "</span>";
  document.body.insertBefore(sign, document.body.firstChild);
})();
