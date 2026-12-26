/* =====================================================================
   PROGRESSION DE L'ANNÉE — c'est le seul fichier à modifier.
   Il sert à la page d'accueil ET à la barre de navigation des activités
   (boutons précédent / suivant : l'ordre suit celui de cette liste).
   Pour ajouter un cours : ajouter une ressource dans "res" de la bonne
   séquence. Une séquence sans ressource s'affiche « قريبًا » (à venir).
   Les séquences AVANT le cours actuel qui n'ont pas de ressource
   s'affichent « أُنجز في القسم » (fait en classe).
   type : "fiche" (ورقة عمل), "jeu" (لعبة), "eval" (تقييم), "methodo" (منهجيّة), "lien"
   outils (facultatif, par niveau) : fragment « أدوات منهجيّة » indépendant des axes
   intro:true : rubrique « مدخل إلى المحور » en tête d'axe, sans numéro de séquence
   acts : activités langagières de la fiche (affichées en étiquettes)
   ===================================================================== */
window.NIVEAUX = [
 { id:"3e", ar:"القسم الثّالث", fr:"Troisième", couleur:"var(--bleu)",
   outils:{ ar:"أدوات لغويّة", fr:"Outils de langue", res:[
     { type:"fiche", ar:"الضّمائر والأزمنة: تصريف الفعل", href:"3e-fiche-conjugaison.html",
          acts:["الضّمائر","الماضي","الحاضر","المستقبل"] } ]},
   axes:[
    { ar:"المدرسة والمجتمع", fr:"École et société", seqs:[
      { ar:"المدرسة الكلاسيكيّة (العتيقة)", fr:"L'école classique dans le monde arabe", res:[
        { type:"fiche", ar:"سحابة الكلمات: المدرسة", href:"3e-nuage-mots-ecole.html",
          acts:["المعجم"] },
        { type:"fiche", ar:"ورقة العمل: المدرسة الكلاسيكيّة، طه حسين", href:"3e-fiche-ecole-classique.html",
          acts:["نشاط تمهيديّ","فهم المسموع","فهم المكتوب","الإنتاج الكتابيّ"] },
        { type:"jeu", ar:"لعبة المعجم: المحارب، المدرسة العتيقة", href:"3e-jeu-guerrier.html", acts:["المعجم"] },
        { type:"fiche", ar:"إصلاح الإنتاج الكتابيّ: مدرسة طه حسين", href:"3e-production-ecrite-taha-hussein.html",
          acts:["الإنتاج الكتابيّ","إصلاح"] },
        { type:"fiche", ar:"المهمّة النّهائيّة: مدرسة الأمس ومدرسة اليوم", href:"3e-tache-finale-ecole.html",
          acts:["الإنتاج الشّفويّ","مهمّة نهائيّة"] } ]},
      { ar:"المدرسة الحديثة", fr:"L'école moderne", res:[
        { type:"fiche", ar:"ورقة العمل: المدرسة الحديثة، مدرستي", href:"3e-fiche-ecole-moderne.html",
          acts:["فهم المسموع","فهم المكتوب","الإنتاج الكتابيّ"] },
        { type:"fiche", ar:"بطاقة المعجم: معجمي لوصف مدرستي", href:"3e-fiche-lexique-ecole.html",
          acts:["المعجم","الإنتاج الكتابيّ"] } ]},
      { ar:"الأنشطة المدرسيّة صدى للحياة الاجتماعيّة", fr:"Les évènements organisés à l'école : l'écho de la vie sociale", res:[] },
      { ar:"اكتشاف عالم المهن (بطاقة التّربّص)", fr:"Découverte du monde des métiers (fiche du stage en 3e)", res:[] } ]},
    { ar:"اللّغات", fr:"Langages", seqs:[
      { intro:true, ar:"مدخل إلى المحور", fr:"Introduction à l'axe", res:[
        { type:"fiche", ar:"خريطة ذهنيّة: اللّغة، مفهومها ووظائفها", href:"3e-carte-mentale-langages.html",
          acts:["تواصل شفويّ"] },
        { type:"fiche", ar:"بطاقة المعجم: اللّغات، عربيّ - فرنسيّ بالصّور", href:"3e-fiche-lexique-langages.html",
          acts:["المعجم"] } ]},
      { ar:"الفنّ: مدرسة تونس في الرّسم", fr:"L'art : l'école de Tunis en peinture", res:[] },
      { ar:"الغرافيتي", fr:"Le graffiti", res:[
        { type:"fiche", ar:"ورقة العمل: الغرافيتي، فنّ التّعبير والتّمرّد", href:"3e-fiche-graffiti.html",
          acts:["فهم المكتوب","أتوسّع","الإنتاج الكتابيّ"] } ]},
      { ar:"الشّعر: الغزل", fr:"La poésie : discours amoureux", res:[] },
      { ar:"الموسيقى لغة كونيّة: الأناشيد الوطنيّة والأغنية العربيّة الكلاسيكيّة والمعاصرة", fr:"La musique : langage universel", res:[] },
      { ar:"الفنّ الملتزم: الموسيقى والمسرح والكاريكاتير", fr:"L'art engagé : musique, théâtre, caricature", res:[] } ]},
    { ar:"لقاءات مع ثقافات أخرى", fr:"Rencontres avec d'autres cultures", seqs:[
      { ar:"الإرث العربيّ في صقلّية: العمارة والطّبخ واللّغة والعادات", fr:"L'héritage arabe en Sicile", res:[] },
      { ar:"أعلام الحضارة العربيّة: ابن سينا، أبو بكر الرّازي، ابن الهيثم، ابن الجزّار", fr:"Figures emblématiques de la civilisation arabe", res:[] },
      { ar:"الحقب التّاريخيّة: العصر الجاهليّ، العصر الأمويّ، العصر العبّاسيّ", fr:"Les périodes historiques", res:[] } ]},
    { ar:"السّفر والهجرة", fr:"Voyages et migrations", seqs:[
      { ar:"الهجرة السّرّيّة", fr:"La migration clandestine", res:[] },
      { ar:"الهجرة المعكوسة: من إيطاليا إلى تونس", fr:"La migration inversée : de l'Italie à la Tunisie", res:[] },
      { ar:"هجرة الأدمغة", fr:"L'exode des cerveaux", res:[] } ]}
   ]},
 { id:"premiere", ar:"القسم الأوّل", fr:"Première", couleur:"var(--vert)",
   /* outils : fragment indépendant des axes (méthodologie, fiches-outils) */
   outils:{ ar:"أدوات منهجيّة", fr:"Méthodologie", res:[
     { type:"methodo", ar:"منهجيّة التّقرير (Compte rendu) وجدول أدوات الرّبط", href:"premiere-methodologie-compte-rendu.html",
       acts:["التّقديم","الجوهر","الخلاصة","أدوات الرّبط"] } ]},
   axes:[
    { ar:"هويّات وتبادلات", fr:"Identités et échanges", seqs:[
      { ar:"الإمارات العربيّة المتّحدة وتحدّيات التّعدّد الثّقافيّ", fr:"Les Émirats arabes unis et les défis du multiculturalisme", res:[
        { type:"fiche", ar:"ورقة العمل: الإمارات حاضنة لثقافات العالم", href:"premiere-fiche-emirats-ecoute.html",
          acts:["فهم المسموع"] },
        { type:"fiche", ar:"ورقة العمل: التّنوّع الثّقافيّ في الإمارات، قوّة اندماج وتعايش", href:"premiere-fiche-emirats.html",
          acts:["فهم المكتوب","المعجم"] },
        { type:"fiche", ar:"الإنتاج الشّفويّ: قراءة صور عن التّنوّع الثّقافيّ في الإمارات", href:"premiere-production-orale-emirats.html",
          acts:["الإنتاج الشّفويّ","قراءة صورة"] },
        { type:"fiche", ar:"الإنتاج الكتابيّ: أهمّيّة التّنوّع الثّقافيّ", href:"premiere-production-ecrite-diversite.html",
          acts:["الإنتاج الكتابيّ"] } ]},
      { ar:"المدن العربيّة ذات الهويّات المتعدّدة", fr:"Les villes arabes aux identités multiples", res:[
        { type:"fiche", ar:"ورقة العمل: الدار البيضاء، مدينة تجمع العالم", href:"villes-arabes-fiche.html",
          acts:["فهم المسموع","فهم المكتوب"] },
        { type:"jeu", ar:"لعبة المعجم: المحارب، الرباط", href:"rabat-jeu-guerrier.html", acts:["المعجم"] } ]} ]},
    { ar:"التّعدّديّة والإدماج", fr:"Diversité et inclusion", seqs:[
      { ar:"مطابخ العالم: سبيل إلى الإدماج والعيش المشترك في العالم العربيّ", fr:"Les cuisines du monde, vecteur d'inclusion et du vivre ensemble", res:[
        { type:"fiche", ar:"ورقة العمل: المائدة العربيّة، تنوّع الثّقافات وكرم الضّيافة", href:"premiere-fiche-mesa.html",
          acts:["فهم المسموع","فهم المكتوب","الإنتاج الكتابيّ"] } ]},
      { ar:"إعادة الاعتبار إلى الأحياء المهمّشة وسكّانها: أيّ مبادرات وأيّ فاعلين؟", fr:"Réhabiliter les quartiers marginalisés et leurs habitants", res:[] } ]},
    { ar:"الفنّ والسّلطة", fr:"Art et pouvoir", seqs:[
      { ar:"المسرح السّاخر في العالم العربيّ: بين الهزل والجدّ", fr:"Le théâtre satirique dans le monde arabe : entre le Hazl et le Jidd", res:[] },
      { ar:"مغنّون وشعراء وساسة: سلطة الصّوت", fr:"Chanteurs, poètes, hommes politiques : le pouvoir de la voix", res:[] } ]},
    { ar:"مسؤوليّتنا تجاه الابتكارات العلميّة", fr:"Innovations scientifiques et responsabilité", seqs:[
      { ar:"مدينة الغد في العالم العربيّ: بين الابتكار والمسؤوليّة", fr:"La ville de demain dans le monde arabe", res:[] },
      { ar:"كيف ننقل اكتشافات العصر الذّهبيّ للحضارة العربيّة الإسلاميّة إلى أجيال اليوم؟", fr:"Transmettre les découvertes scientifiques de l'Âge d'or", res:[] } ]},
    { ar:"الإنسان والطّبيعة", fr:"L'être humain et la nature", seqs:[
      { ar:"الحدائق في العالم العربيّ: تقليد مستمرّ؟", fr:"Les jardins dans le monde arabe : une tradition qui se perpétue ?", res:[] },
      { ar:"الزّيتون والأرغان: بين الرّمز والمصلحة الاقتصاديّة", fr:"L'olivier, l'arganier, entre symbole et intérêt économique", res:[] } ]},
    { ar:"ثلاثة بلدان مغاربيّة: تاريخ متقاطع بين معلم وشخصيّة رمزيّة", fr:"Focale sur trois pays du Maghreb", seqs:[
      { ar:"المغرب: قصر البديع بمرّاكش والسّلطان أحمد المنصور", fr:"Maroc : le Palais El Badi' et le Sultan Ahmed al-Mansour", res:[] },
      { ar:"جامعة القرويّين ودور فاطمة الفهريّة", fr:"L'Université Al Quaraouiyine et le rôle de Fatima al-Fihriya", res:[] } ]}
   ]},
 { id:"terminale", ar:"القسم النّهائيّ", fr:"Terminale", couleur:"var(--ocre)",
   outils:{ ar:"أدوات منهجيّة", fr:"Méthodologie", res:[
     { type:"methodo", ar:"منهجيّة التّقرير (Compte rendu) وجدول أدوات الرّبط", href:"terminale-methodologie-compte-rendu.html",
       acts:["التّقديم","الجوهر","الخلاصة","أدوات الرّبط"] } ]},
   axes:[
    { ar:"الفضاء العامّ والفضاء الخاصّ", fr:"Espace privé et espace public", seqs:[
      { ar:"العمل عن بُعد في العالم العربيّ: طريق إلى التّحرّر؟", fr:"Le travail à distance dans le monde arabe : une voie d'émancipation ?", res:[
        { type:"fiche", ar:"ورقة العمل: العمل عن بُعد في تونس", href:"terminale-fiche-teletravail-tunisie.html",
          acts:["فهم المكتوب","المعجم"] },
        { type:"fiche", ar:"ورقة العمل: ما الأفضل للعمل، المنزل أم المكتب؟", href:"terminale-fiche-bureau-domicile.html",
          acts:["فهم المسموع","المعجم","الإنتاج الكتابيّ"] },
        { type:"fiche", ar:"ورقة العمل: كاريكاتير «العمل عن بُعد»", href:"terminale-fiche-caricature-teletravail.html",
          acts:["قراءة صورة","المعجم","الإنتاج الكتابيّ"] },
        { type:"fiche", ar:"إصلاح الإنتاج الكتابيّ: العمل عن بُعد", href:"terminale-production-ecrite-teletravail.html",
          acts:["الإنتاج الكتابيّ","إصلاح"] },
        { type:"fiche", ar:"المهمّة النّهائيّة: من بيتي إلى العالم", href:"terminale-tache-finale-teletravail.html",
          acts:["الإنتاج الشّفويّ","مهمّة نهائيّة"] },
        { type:"fiche", ar:"العمل عن بُعد والعمل الهجين: تصنيف الأفكار وتقرير نموذجيّ", href:"terminale-fiche-teletravail.html",
          acts:["تصنيف الأفكار","التّقرير"] } ]},
      { ar:"مشاهير في عالمَي السّياسة والفنّ: بين الحياة الخاصّة والحياة العامّة", fr:"Célébrités politiques et artistiques entre vie privée et vie publique", res:[
        { type:"fiche", ar:"ورقة العمل: الفضاء العامّ والفضاء الخاصّ", href:"terminale-fiche-espace-public-prive.html",
          acts:["التّعبير الشّفويّ","فهم المسموع","فهم المكتوب","الإنتاج الكتابيّ"] },
        { type:"jeu", ar:"لعبة المعجم: المحارب، الفضاء العامّ والخاصّ", href:"terminale-jeu-guerrier.html", acts:["المعجم"] } ]} ]},
    { ar:"الفضاء والذّاكرة", fr:"Territoire et mémoire", seqs:[
      { ar:"تراث دُمّر ثمّ أُعيد بناؤه: هل نعيد بناءه كما كان؟", fr:"Patrimoine détruit et reconstruit", res:[
        { type:"fiche", ar:"ورقة العمل: جامع النوري في الموصل، التّراث المدمّر وإعادة بنائه", href:"terminale-fiche-jamaa-nouri.html",
          acts:["فهم المسموع","فهم المكتوب","التّواصل الشّفويّ","الإنتاج الكتابيّ"] } ]},
      { ar:"ماذا بقي من الأندلس في الذّاكرة الجماعيّة والفنون؟", fr:"Que reste-t-il d'Al-Andalus dans la mémoire collective et les arts ?", res:[] } ]},
    { ar:"الخيال والواقع", fr:"Fictions et réalités", seqs:[
      { ar:"المسلسلات مرآةً للواقع الاجتماعيّ في العالم العربيّ", fr:"Les séries, reflets des réalités sociales du monde arabe", res:[] },
      { ar:"صناعة الأبطال والبطلات في العالم العربيّ", fr:"La fabrique des héros et des héroïnes dans le monde arabe", res:[] } ]},
    { ar:"رهانات التّواصل وأشكاله", fr:"Enjeux et formes de la communication", seqs:[
      { ar:"انتقال ألفاظ الفلسفة العربيّة ومفاهيمها", fr:"La circulation des mots et des concepts de la philosophie arabe", res:[] },
      { ar:"الصّورة النّمطيّة والمعيار الاجتماعيّ في الإشهار العربيّ", fr:"Le stéréotype et la norme sociale dans les publicités arabes", res:[] } ]},
    { ar:"المواطنة والعوالم الافتراضيّة", fr:"Citoyenneté et mondes virtuels", seqs:[
      { ar:"حين تهزّ حركة #MeToo العالم العربيّ", fr:"Quand #Metoo secoue le monde arabe", res:[] },
      { ar:"المؤثّرون في العالم العربيّ", fr:"Influenceurs du monde arabe", res:[] } ]},
    { ar:"مصر ولبنان: إبداع أدبيّ وفنّيّ يواكب تقلّبات التّاريخ", fr:"Focale sur l'Égypte et le Liban", seqs:[
      { ar:"العمارة إطارًا روائيًّا لتصوير المجتمعات", fr:"L'immeuble, un cadre romanesque privilégié pour dépeindre les sociétés", res:[] },
      { ar:"المشهد الفنّيّ المعاصر في لبنان ومصر", fr:"La scène artistique contemporaine au Liban et en Égypte", res:[] } ]}
   ]}
];
/* ===================================================================== */
