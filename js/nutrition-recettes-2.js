'use strict';
// ════════════════════════════════════════════════════
//  Recettes — lot 2 (prise de masse) + exclusions
//  Quantités en grammes (ml pour les liquides), par portion.
//  Féculents et légumineuses en poids SEC (cru).
// ════════════════════════════════════════════════════
(function () {
  const M = 'masse', E = 'equilibre';
  const L = [
    // ── PETIT-DÉJEUNER ──
    Rc('g2_porridge_banane','Porridge banane & whey','🥣','matin',8,
      [['avoine',100],['lait_entier',250],['banane',120],['whey',30],['beurre_cacahuete',20]],
      ['Chauffe l\'avoine avec le lait 4 min.','Hors du feu, ajoute la whey en mélangeant.','Garnis de banane et de beurre de cacahuète.'],
      'Ajoute la whey hors du feu pour éviter les grumeaux.',[M]),
    Rc('g2_omelette_4','Omelette 4 œufs fromage-épinards','🍳','matin',12,
      [['oeuf',240],['emmental',40],['epinards',60],['huile_olive',10],['pain_complet',80]],
      ['Fais tomber les épinards à la poêle avec l\'huile.','Verse les œufs battus, ajoute l\'emmental.','Plie et sers avec le pain.'],
      'Cuisson douce pour une omelette moelleuse.',[M]),
    Rc('g2_bowl_skyr','Bowl skyr, avoine & fruits rouges','🍓','matin',5,
      [['skyr',300],['avoine',60],['miel',15],['fruits_rouges',100],['amandes',30]],
      ['Verse le skyr dans un bol.','Ajoute l\'avoine, les fruits rouges et les amandes.','Termine avec le miel.'],
      'Prépare-le la veille : l\'avoine devient plus tendre.',[M,E]),
    Rc('g2_pancakes','Pancakes avoine-banane','🥞','matin',15,
      [['avoine',100],['oeuf',120],['banane',120],['lait',100],['beurre_cacahuete',20]],
      ['Mixe avoine, œufs, banane et lait.','Cuis 2 min par face dans une poêle chaude.','Nappe de beurre de cacahuète.'],
      'Une poêle antiadhésive évite d\'ajouter de la matière grasse.',[M]),
    Rc('g2_tartine_avocat','Tartines avocat-œufs','🥑','matin',10,
      [['pain_complet',100],['avocat',100],['oeuf',120],['tomate',80]],
      ['Toaste le pain et écrase l\'avocat dessus.','Cuis les œufs au plat ou pochés.','Ajoute la tomate en tranches.'],
      'Un filet de jus d\'orange évite que l\'avocat noircisse.',[M,E]),
    Rc('g2_fb_cacahuetes','Fromage blanc, avoine & cacahuètes','🥜','matin',4,
      [['fromage_blanc',300],['avoine',60],['cacahuetes',30],['miel',15],['pomme',100]],
      ['Mélange fromage blanc et avoine.','Ajoute la pomme en dés et les cacahuètes.','Termine avec le miel.'],
      'Choisis des cacahuètes non salées.',[M]),
    Rc('g2_wrap_oeufs','Wrap œufs brouillés & dinde','🌯','matin',12,
      [['tortilla',80],['oeuf',180],['dinde',80],['emmental',30],['poivron',60]],
      ['Brouille les œufs avec le poivron en dés.','Ajoute la dinde et l\'emmental.','Garnis la tortilla, roule et réchauffe 1 min.'],
      'Se prépare à l\'avance et se réchauffe au micro-ondes.',[M]),
    Rc('g2_overnight','Overnight oats whey','🫙','matin',5,
      [['avoine',90],['lait_entier',250],['whey',30],['fruits_rouges',100],['amandes',20]],
      ['Mélange avoine, lait et whey dans un bocal.','Laisse reposer une nuit au frais.','Ajoute fruits rouges et amandes au réveil.'],
      'Prépare 3 bocaux d\'un coup pour la semaine.',[M]),

    // ── DÉJEUNER ──
    Rc('g2_poulet_riz_brocoli','Poulet, riz & brocoli sauce soja','🍗','dejeuner',25,
      [['poulet',200],['riz',100],['brocoli',150],['huile_olive',10],['sauce_soja',15]],
      ['Cuis le riz.','Saisis le poulet en dés à l\'huile 8 min.','Ajoute le brocoli vapeur et la sauce soja.'],
      'La base idéale pour le meal prep.',[M,E]),
    Rc('g2_pates_bolo','Pâtes bolognaise au bœuf','🍝','dejeuner',25,
      [['pates',120],['boeuf_hache',150],['tomates_conc',30],['oignon',60],['huile_olive',10],['emmental',20]],
      ['Fais revenir l\'oignon, puis le bœuf haché.','Ajoute le concentré de tomate et un peu d\'eau, mijote 10 min.','Sers sur les pâtes avec l\'emmental.'],
      'Choisis un bœuf haché à 5 % de matière grasse pour alléger.',[M]),
    Rc('g2_bowl_saumon','Bowl saumon, quinoa & avocat','🥗','dejeuner',20,
      [['saumon',150],['quinoa',90],['avocat',80],['concombre',80],['sauce_soja',10]],
      ['Cuis le quinoa.','Poêle le saumon 4 min par face.','Dresse avec avocat, concombre et sauce soja.'],
      'Riche en oméga-3, bon pour la récupération.',[M,E]),
    Rc('g2_cuisses_patate','Cuisses de poulet & patate douce','🍠','dejeuner',40,
      [['cuisse_poulet',300],['patate_douce',250],['haricots_verts',120],['huile_olive',10]],
      ['Enfourne cuisses et patate douce en cubes à 200 °C, 35 min.','Cuis les haricots verts à la vapeur.','Sers ensemble.'],
      'Retire la peau pour réduire les graisses.',[M]),
    Rc('g2_chili','Chili con carne','🌶️','dejeuner',30,
      [['boeuf_hache',150],['haricots_rouges',150],['riz',80],['tomates_conc',30],['poivron',80],['oignon',50],['mais',50]],
      ['Fais revenir oignon, poivron et bœuf.','Ajoute concentré, haricots, maïs et un peu d\'eau, mijote 15 min.','Sers avec le riz.'],
      'Encore meilleur réchauffé le lendemain.',[M]),
    Rc('g2_fajitas','Fajitas de dinde','🌮','dejeuner',20,
      [['tortilla',120],['dinde',180],['poivron',100],['oignon',50],['emmental',30],['huile_olive',10]],
      ['Saisis la dinde en lanières.','Ajoute poivron et oignon, cuis 6 min.','Garnis les tortillas avec l\'emmental.'],
      'Ajoute des épices douces pour plus de goût.',[M]),
    Rc('g2_thon_pates','Salade de pâtes au thon','🐟','dejeuner',15,
      [['thon_boite',140],['pates',120],['mais',60],['tomate',100],['huile_olive',15],['concombre',60]],
      ['Cuis et refroidis les pâtes.','Mélange avec thon, maïs, tomate et concombre.','Assaisonne à l\'huile d\'olive.'],
      'Se transporte facilement au travail.',[M,E]),
    Rc('g2_curry_poulet','Curry poulet & pois chiches','🍛','dejeuner',30,
      [['poulet',150],['pois_chiches',150],['riz',90],['lait_entier',100],['tomates_conc',20],['oignon',60]],
      ['Fais revenir oignon et poulet en dés.','Ajoute pois chiches, concentré et lait, mijote 12 min.','Sers avec le riz.'],
      'Un peu de curry en poudre suffit à relever le plat.',[M]),
    Rc('g2_boeuf_saute','Bœuf sauté & riz','🥢','dejeuner',20,
      [['boeuf_hache',170],['riz',100],['carotte',100],['courgette',100],['sauce_soja',20],['huile_olive',10]],
      ['Cuis le riz.','Saisis le bœuf, ajoute carotte et courgette en dés.','Déglace à la sauce soja.'],
      'Coupe les légumes finement pour une cuisson rapide.',[M]),
    Rc('g2_salade_lentilles','Salade lentilles, poulet & feta','🥬','dejeuner',25,
      [['poulet',150],['lentilles_vertes',90],['feta',50],['tomate',100],['salade',50],['huile_olive',15]],
      ['Cuis les lentilles 20 min.','Grille le poulet et coupe-le en dés.','Mélange avec feta, tomate, salade et huile.'],
      'Les lentilles cuites se conservent 4 jours au frais.',[M,E]),
    Rc('g2_cabillaud_patate','Cabillaud & purée','🐠','dejeuner',30,
      [['cabillaud',200],['pomme_terre',250],['haricots_verts',120],['huile_olive',10],['lait',50]],
      ['Cuis les pommes de terre et écrase-les avec le lait.','Cuis le cabillaud à la vapeur 10 min.','Sers avec les haricots verts et un filet d\'huile.'],
      'Poisson maigre, idéal le soir ou en phase légère.',[E]),
    Rc('g2_riz_cantonais','Riz cantonais thon-œufs','🍚','dejeuner',20,
      [['riz',100],['oeuf',120],['thon_boite',100],['carotte',60],['mais',50],['sauce_soja',15]],
      ['Cuis le riz et laisse-le refroidir.','Brouille les œufs, ajoute carotte et maïs.','Ajoute riz, thon et sauce soja, saute 4 min.'],
      'Un riz de la veille donne un meilleur résultat.',[M]),

    // ── DÎNER ──
    Rc('g2_gratin_boeuf','Gratin pommes de terre & bœuf','🧀','diner',45,
      [['pomme_terre',300],['boeuf_hache',150],['emmental',40],['oignon',50],['lait',100]],
      ['Fais revenir oignon et bœuf.','Dispose en couches avec les pommes de terre en rondelles.','Verse le lait, couvre d\'emmental, cuis 30 min à 200 °C.'],
      'Précuis les pommes de terre pour gagner du temps.',[M]),
    Rc('g2_saumon_riz','Saumon, riz & épinards','🍣','diner',25,
      [['saumon',170],['riz',90],['epinards',100],['huile_olive',10]],
      ['Cuis le riz.','Poêle le saumon 4 min par face.','Fais tomber les épinards à l\'huile.'],
      'Compte 2 portions de poisson gras par semaine.',[M,E]),
    Rc('g2_poulet_quinoa','Poulet, quinoa & légumes rôtis','🍗','diner',30,
      [['poulet',200],['quinoa',90],['courgette',100],['poivron',100],['huile_olive',12]],
      ['Rôtis courgette et poivron 20 min à 200 °C.','Cuis le quinoa.','Poêle le poulet et assemble.'],
      'Rince le quinoa pour éviter l\'amertume.',[M,E]),
    Rc('g2_dahl','Dahl lentilles & patate douce','🍲','diner',35,
      [['lentilles',100],['patate_douce',200],['lait_entier',100],['oignon',60],['tomates_conc',20],['riz',60]],
      ['Fais revenir l\'oignon.','Ajoute lentilles, patate douce en dés, concentré et eau, cuis 25 min.','Termine avec le lait et sers avec le riz.'],
      'Option végétarienne riche en fibres.',[M]),
    Rc('g2_tofu_riz','Tofu sauté, riz & brocoli','🌱','diner',25,
      [['tofu',200],['riz',100],['brocoli',120],['sauce_soja',20],['cacahuetes',20],['huile_olive',10]],
      ['Fais dorer le tofu en cubes.','Ajoute le brocoli et la sauce soja.','Sers sur le riz avec les cacahuètes.'],
      'Presse le tofu 10 min pour qu\'il dore mieux.',[M,E]),
    Rc('g2_omelette_pdt','Omelette champignons & pommes de terre','🍄','diner',25,
      [['oeuf',240],['champignons',120],['pomme_terre',200],['emmental',30],['huile_olive',10]],
      ['Fais dorer les pommes de terre en dés.','Ajoute les champignons.','Verse les œufs, ajoute l\'emmental, cuis à couvert.'],
      'Un repas complet en une seule poêle.',[M]),
    Rc('g2_sardines_pates','Pâtes aux sardines & tomate','🐟','diner',15,
      [['sardines',120],['pates',110],['tomates_conc',30],['tomate',100],['huile_olive',10]],
      ['Cuis les pâtes.','Chauffe tomate, concentré et sardines émiettées.','Mélange avec les pâtes.'],
      'Économique et riche en oméga-3.',[M,E]),
    Rc('g2_poulet_chou_fleur','Poulet & chou-fleur gratiné','🥦','diner',35,
      [['poulet',200],['chou_fleur',200],['emmental',50],['lait',100],['pain_complet',60]],
      ['Cuis le chou-fleur 10 min.','Dispose avec le poulet cuit, verse le lait et l\'emmental.','Gratine 15 min et sers avec le pain.'],
      'Alternative moins lourde au gratin de pâtes.',[M]),
    Rc('g2_dinde_courgette','Dinde, courgette & purée','🦃','diner',30,
      [['dinde',200],['courgette',150],['pomme_terre',250],['oignon',40],['huile_olive',10]],
      ['Cuis et écrase les pommes de terre.','Poêle la dinde avec l\'oignon.','Ajoute la courgette en rondelles, 8 min.'],
      'Ajoute un peu de lait pour une purée plus onctueuse.',[M,E]),
    Rc('g2_burrito_bowl','Burrito bowl bœuf-haricots','🥙','diner',25,
      [['haricots_rouges',120],['riz',90],['boeuf_hache',120],['mais',50],['avocat',70],['tomate',80]],
      ['Cuis le riz.','Saisis le bœuf avec les haricots.','Dresse avec maïs, avocat et tomate.'],
      'Prépare les éléments séparément pour varier.',[M]),
    Rc('g2_cabillaud_quinoa','Cabillaud, quinoa & sauce yaourt','🐟','diner',25,
      [['cabillaud',200],['quinoa',90],['yaourt_nature',100],['concombre',80],['huile_olive',10]],
      ['Cuis le quinoa.','Cuis le cabillaud à la poêle ou au four.','Mélange yaourt et concombre en sauce.'],
      'Un citron frais relève la sauce.',[E]),
    Rc('g2_wrap_houmous','Wrap poulet & houmous','🌯','diner',10,
      [['tortilla',100],['poulet',150],['houmous',60],['salade',40],['tomate',60],['concombre',50]],
      ['Étale le houmous sur la tortilla.','Ajoute poulet cuit, salade, tomate et concombre.','Roule serré.'],
      'Parfait pour un dîner rapide.',[M,E]),

    // ── COLLATIONS ──
    Rc('g2_skyr_pb','Skyr, banane & beurre de cacahuète','🍌','collation',3,
      [['skyr',250],['banane',100],['beurre_cacahuete',25]],
      ['Verse le skyr dans un bol.','Ajoute la banane en rondelles.','Termine avec le beurre de cacahuète.'],
      'Une collation riche en protéines.',[M]),
    Rc('g2_mix_noix','Mix amandes, cacahuètes & chocolat','🌰','collation',2,
      [['amandes',40],['cacahuetes',30],['chocolat_noir',20],['pomme',100]],
      ['Mélange amandes, cacahuètes et chocolat en morceaux.','Accompagne de la pomme.'],
      'Pèse la portion : ces aliments sont très caloriques.',[M]),
    Rc('g2_toast_pb','Toasts beurre de cacahuète & banane','🍞','collation',4,
      [['pain_complet',80],['beurre_cacahuete',30],['banane',100]],
      ['Toaste le pain.','Étale le beurre de cacahuète.','Ajoute la banane en rondelles.'],
      'Choisis un beurre de cacahuète sans sucre ajouté.',[M]),
    Rc('g2_fb_fruits','Fromage blanc, fruits rouges & amandes','🍒','collation',3,
      [['fromage_blanc',250],['fruits_rouges',100],['amandes',25],['miel',10]],
      ['Verse le fromage blanc dans un bol.','Ajoute fruits rouges et amandes.','Termine avec le miel.'],
      'Les fruits rouges surgelés conviennent très bien.',[M,E]),
    Rc('g2_houmous_crudites','Houmous, crudités & pain','🥕','collation',5,
      [['houmous',80],['carotte',100],['concombre',80],['pain_complet',60]],
      ['Coupe carotte et concombre en bâtonnets.','Trempe dans le houmous, avec le pain.'],
      'Parfait pour l\'après-midi.',[E]),
    Rc('g2_oeufs_thon','Œufs durs & thon sur pain','🥚','collation',12,
      [['oeuf',180],['thon_boite',80],['pain_complet',50]],
      ['Cuis les œufs 10 min et écale-les.','Émiette le thon sur le pain.','Sers avec les œufs.'],
      'Prépare les œufs durs pour 3 jours.',[M]),

    // ── PRÉ / POST-SÉANCE ──
    Rc('g2_shake_masse','Shake de prise de masse maison','🥤','post_seance',5,
      [['lait_entier',400],['whey',40],['banane',120],['avoine',60],['beurre_cacahuete',20]],
      ['Mixe tous les ingrédients 40 secondes.','Bois dans les 60 minutes après l\'effort.'],
      'Le moyen le plus simple d\'atteindre ton surplus calorique.',[M]),
    Rc('g2_post_poulet_riz','Poulet & riz de récupération','🍚','post_seance',20,
      [['poulet',180],['riz',110],['brocoli',80],['miel',10]],
      ['Cuis le riz et le poulet.','Ajoute le brocoli vapeur.','Un filet de miel pour recharger le glycogène.'],
      'Glucides et protéines après l\'entraînement.',[M]),
    Rc('g2_post_pates_thon','Pâtes thon & fromage','🍝','post_seance',15,
      [['pates',120],['thon_boite',120],['emmental',30],['tomates_conc',20]],
      ['Cuis les pâtes.','Mélange avec thon, concentré et emmental.'],
      'Rapide, à préparer en 15 minutes.',[M]),
    Rc('g2_post_bowl_skyr','Bol skyr, whey & avoine','🥣','post_seance',4,
      [['skyr',250],['whey',25],['avoine',50],['banane',100],['miel',15]],
      ['Mélange skyr et whey.','Ajoute avoine, banane et miel.'],
      'Sans cuisson, idéal quand tu manques de temps.',[M]),
    Rc('g2_pre_avoine','Avoine-banane avant séance','⚡','pre_seance',6,
      [['avoine',70],['banane',120],['miel',15],['lait',200]],
      ['Chauffe l\'avoine avec le lait 3 min.','Ajoute la banane et le miel.'],
      'À prendre 60 à 90 minutes avant la séance.',[M]),
    // ══ LOT 3 : 20 recettes supplémentaires ══

    // ── PETIT-DÉJEUNER ──
    Rc('g3_yaourt_granola','Yaourt, avoine toastée & miel','🍯','matin',8,
      [['yaourt_nature',250],['avoine',70],['amandes',25],['miel',15],['banane',100]],
      ['Fais dorer l\'avoine à sec 3 min à la poêle.','Verse le yaourt dans un bol.','Ajoute avoine, amandes, banane et miel.'],
      'Toaste l\'avoine en grande quantité et garde-la dans un bocal.',[M,E]),
    Rc('g3_oeufs_patate','Œufs brouillés & patate douce','🍠','matin',15,
      [['oeuf',180],['patate_douce',200],['epinards',50],['huile_olive',10]],
      ['Cuis la patate douce en dés à la poêle 10 min.','Ajoute les épinards.','Verse les œufs battus et brouille.'],
      'Cuis la patate douce la veille pour gagner du temps.',[M]),
    Rc('g3_smoothie_bowl','Smoothie bowl banane-whey','🍌','matin',6,
      [['banane',150],['whey',30],['lait_entier',200],['avoine',40],['fruits_rouges',80]],
      ['Mixe banane, whey, lait et avoine.','Verse dans un bol.','Ajoute les fruits rouges.'],
      'Utilise des fruits surgelés pour une texture plus épaisse.',[M]),
    Rc('g3_tartine_thon','Tartines thon-avocat','🥑','matin',8,
      [['pain_complet',100],['thon_boite',80],['avocat',80],['tomate',60]],
      ['Toaste le pain.','Écrase l\'avocat dessus.','Ajoute thon émietté et tomate.'],
      'Un petit-déjeuner salé, riche en protéines.',[M,E]),

    // ── DÉJEUNER ──
    Rc('g3_poulet_pates_epinards','Pâtes poulet & épinards crémeux','🍝','dejeuner',25,
      [['pates',120],['poulet',170],['epinards',100],['lait',100],['emmental',30]],
      ['Cuis les pâtes.','Saisis le poulet en dés.','Ajoute épinards, lait et emmental, mélange avec les pâtes.'],
      'Le lait remplace la crème pour alléger.',[M]),
    Rc('g3_riz_haricots','Riz, haricots rouges & œuf','🍳','dejeuner',20,
      [['riz',100],['haricots_rouges',130],['oeuf',120],['tomate',80],['oignon',40],['huile_olive',10]],
      ['Cuis le riz.','Fais revenir oignon et tomate, ajoute les haricots.','Sers avec les œufs au plat.'],
      'Associer riz et légumineuses apporte des protéines complètes.',[M]),
    Rc('g3_dinde_quinoa','Dinde, quinoa & carottes rôties','🦃','dejeuner',30,
      [['dinde',190],['quinoa',90],['carotte',150],['huile_olive',12],['feta',30]],
      ['Rôtis les carottes 20 min à 200 °C.','Cuis le quinoa.','Poêle la dinde, assemble avec la feta.'],
      'Rince le quinoa avant cuisson.',[M,E]),
    Rc('g3_saumon_patate','Saumon, patate douce & brocoli','🐟','dejeuner',30,
      [['saumon',160],['patate_douce',220],['brocoli',130],['huile_olive',10]],
      ['Enfourne la patate douce en cubes 25 min à 200 °C.','Poêle le saumon 4 min par face.','Cuis le brocoli à la vapeur.'],
      'Un repas complet sans féculent supplémentaire.',[M]),
    Rc('g3_pois_chiches_poulet','Poulet & pois chiches tomatés','🍅','dejeuner',25,
      [['poulet',170],['pois_chiches',150],['tomates_conc',25],['poivron',80],['riz',80],['oignon',40]],
      ['Fais revenir oignon, poivron et poulet.','Ajoute pois chiches, concentré et un peu d\'eau, mijote 10 min.','Sers avec le riz.'],
      'Se réchauffe très bien pour le meal prep.',[M]),

    // ── DÎNER ──
    Rc('g3_lentilles_oeufs','Lentilles, œufs & légumes','🥚','diner',30,
      [['lentilles_vertes',100],['oeuf',120],['carotte',80],['oignon',40],['huile_olive',10]],
      ['Cuis les lentilles 20 min avec carotte et oignon.','Cuis les œufs durs.','Sers ensemble avec un filet d\'huile.'],
      'Option économique et rassasiante.',[M,E]),
    Rc('g3_boeuf_pdt_haricots','Bœuf haché, pommes de terre & haricots verts','🥩','diner',30,
      [['boeuf_hache',160],['pomme_terre',250],['haricots_verts',120],['oignon',40],['huile_olive',8]],
      ['Cuis les pommes de terre en dés à la poêle.','Saisis le bœuf avec l\'oignon.','Ajoute les haricots verts vapeur.'],
      'Un repas simple et riche en calories propres.',[M]),
    Rc('g3_poulet_courgette_pates','Pâtes courgette, thon & citron','🍋','diner',20,
      [['pates',110],['thon_boite',110],['courgette',150],['huile_olive',10],['feta',30]],
      ['Cuis les pâtes.','Fais sauter la courgette en rondelles.','Mélange avec thon et feta.'],
      'Rapide à préparer, 20 minutes maximum.',[M,E]),
    Rc('g3_tofu_curry','Curry de tofu & lentilles','🍛','diner',30,
      [['tofu',180],['lentilles',70],['lait_entier',120],['riz',70],['oignon',50],['tomates_conc',20]],
      ['Fais dorer le tofu en cubes.','Ajoute oignon, lentilles, concentré, lait et eau, cuis 20 min.','Sers avec le riz.'],
      'Option végétarienne riche en protéines.',[M]),
    Rc('g3_cuisse_riz','Cuisses de poulet, riz & poivrons','🍗','diner',40,
      [['cuisse_poulet',300],['riz',90],['poivron',120],['oignon',50],['huile_olive',8]],
      ['Enfourne cuisses, poivrons et oignon 35 min à 200 °C.','Cuis le riz.','Sers avec le jus de cuisson.'],
      'Retire la peau pour réduire les graisses.',[M]),

    // ── COLLATIONS ──
    Rc('g3_yaourt_noix','Yaourt, cacahuètes & miel','🥜','collation',3,
      [['yaourt_nature',250],['cacahuetes',30],['miel',15]],
      ['Verse le yaourt dans un bol.','Ajoute les cacahuètes et le miel.'],
      'Prêt en 3 minutes.',[M]),
    Rc('g3_sandwich_poulet','Sandwich poulet-avocat','🥪','collation',8,
      [['pain_complet',100],['poulet',100],['avocat',60],['salade',30]],
      ['Coupe le poulet cuit en tranches.','Garnis le pain d\'avocat, de poulet et de salade.'],
      'Utilise les restes de poulet de la veille.',[M,E]),
    Rc('g3_banane_chocolat','Banane, chocolat noir & amandes','🍫','collation',3,
      [['banane',120],['chocolat_noir',25],['amandes',25]],
      ['Coupe la banane en rondelles.','Ajoute chocolat en morceaux et amandes.'],
      'Choisis un chocolat à 70 % de cacao ou plus.',[M]),

    // ── PRÉ / POST-SÉANCE ──
    Rc('g3_post_omelette_riz','Omelette & riz après séance','🍳','post_seance',15,
      [['oeuf',180],['riz',100],['thon_boite',60],['brocoli',80]],
      ['Cuis le riz.','Prépare une omelette au thon.','Sers avec le brocoli vapeur.'],
      'Mange dans l\'heure qui suit l\'entraînement.',[M]),
    Rc('g3_post_shake_orange','Shake whey, orange & avoine','🍊','post_seance',4,
      [['whey',35],['lait',300],['orange',150],['avoine',50],['miel',10]],
      ['Mixe tous les ingrédients 30 secondes.'],
      'Pratique à emporter dans ton sac de sport.',[M]),
    Rc('g3_pre_toast','Toasts miel-banane avant séance','🍞','pre_seance',5,
      [['pain_complet',80],['banane',120],['miel',15],['beurre_cacahuete',15]],
      ['Toaste le pain.','Étale le beurre de cacahuète.','Ajoute la banane et le miel.'],
      'À prendre 60 à 90 minutes avant la séance.',[M]),
  ];

  // ── Contrôle : toute recette avec une référence inconnue est écartée ──
  const valides = L.filter(r => {
    const inconnus = r.ingredients.filter(i => !ALIMENTS_DB[i.ref]);
    if (inconnus.length) console.warn('[Recettes-2] ignorée :', r.id, inconnus.map(i => i.ref));
    return !inconnus.length;
  });
  const ids = new Set(RECETTES_DB.map(r => r.id));
  valides.forEach(r => { if (!ids.has(r.id)) RECETTES_DB.push(r); });

  // ── Exclusions alimentaires (allergies / régime) ──
  const EXCLUSIONS = {
    porc:        { label: '🐖 Porc',            refs: ['jambon'] },
    poisson:     { label: '🐟 Poisson',         refs: ['saumon','cabillaud','thon_boite','sardines'] },
    oeufs:       { label: '🥚 Œufs',            refs: ['oeuf'] },
    lactose:     { label: '🥛 Produits laitiers', refs: ['lait','lait_entier','fromage_blanc','skyr','yaourt_nature','feta','emmental','whey'] },
    gluten:      { label: '🌾 Gluten',          refs: ['pates','pain_complet','tortilla','avoine'] },
    arachides:   { label: '🥜 Arachides',       refs: ['cacahuetes','beurre_cacahuete'] },
    fruits_coque:{ label: '🌰 Fruits à coque',  refs: ['amandes'] },
    soja:        { label: '🌱 Soja',            refs: ['tofu','sauce_soja'] },
  };
  const CLE_EXCL = 'ft_nutrition_exclusions';

  Object.assign(window.Nutrition, {
    EXCLUSIONS,
    CLE_EXCL,
    // Porc exclu par défaut tant que l'utilisateur n'a rien choisi
    getExclusions() { return Utils.storage.get(CLE_EXCL, ['porc']); },
    toggleExclusion(cle) {
      const l = this.getExclusions();
      const i = l.indexOf(cle);
      if (i >= 0) l.splice(i, 1); else l.push(cle);
      Utils.storage.set(CLE_EXCL, l);
      if (typeof this._rendreOnglet === 'function') this._rendreOnglet();
    },
    // true si la recette contient un ingrédient exclu
    recetteExclue(r) {
      const bannis = new Set(this.getExclusions().flatMap(k => (EXCLUSIONS[k] || {}).refs || []));
      return r.ingredients.some(i => bannis.has(i.ref));
    },
    CLE_FAVORIS: 'ft_nutrition_favoris',
    getFavoris() { return Utils.storage.get('ft_nutrition_favoris', []); },
    estFavori(id) { return this.getFavoris().includes(id); },
    toggleFavori(id) {
      const l = this.getFavoris();
      const i = l.indexOf(id);
      if (i >= 0) l.splice(i, 1); else l.push(id);
      Utils.storage.set('ft_nutrition_favoris', l);
      Utils.toast(i >= 0 ? 'Retiré des favoris' : '⭐ Ajouté aux favoris', 'success', 1500);
      this._fermerModal();
      this._rendreOnglet();
    },
  _remplacerExclue(id) {
    const ancienne = RECETTES_DB.find(r => r.id === id);
    const l = this._getSemaine();
    const it = l.find(x => x.id === id);
    if (!ancienne || !it) return false;
    const pris = new Set(l.map(x => x.id));
    const dispo = RECETTES_DB.filter(r =>
      r.moment === ancienne.moment && !pris.has(r.id) && !this.recetteExclue(r));
    if (!dispo.length) {
      Utils.toast('Aucune recette de remplacement disponible', 'info', 2000);
      return false;
    }
    const fav = dispo.filter(r => this.estFavori(r.id));
    const pool = fav.length ? fav : dispo;
    const choix = pool[Math.floor(Math.random() * pool.length)];
    it.id = choix.id;
    this._setSemaine(l);
    return true;
  },

  _remplacerUne(id) {
    if (this._remplacerExclue(id)) {
      Utils.toast('🔄 Recette remplacée', 'success', 1500);
      this._rendreOnglet();
    }
  },

  _remplacerToutesExclues() {
    const ids = this._getSemaine()
      .map(x => RECETTES_DB.find(r => r.id === x.id))
      .filter(r => r && this.recetteExclue(r))
      .map(r => r.id);
    let n = 0;
    ids.forEach(id => { if (this._remplacerExclue(id)) n++; });
    Utils.toast(`🔄 ${n} recette${n > 1 ? 's' : ''} remplacée${n > 1 ? 's' : ''}`, 'success', 1800);
    this._rendreOnglet();
  },
  });

  console.log(`[Recettes-2] +${valides.length} recettes → ${RECETTES_DB.length} au total`);
})();
