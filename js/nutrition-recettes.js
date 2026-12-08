'use strict';

function Rc(id, nom, emoji, moment, temps, ingredients, etapes, astuce, tags) {
  return {
    id, nom, emoji, moment, temps, categorie: moment,
    ingredients: ingredients.map(([ref, qte]) => ({ ref, qte })),
    etapes, astuce: astuce || '', tags: tags || []
  };
}

const RECETTES_DB = [

  // ── PETIT-DÉJEUNER ──
  Rc('omelette_epinards','Omelette épinards & feta','🍳','matin',10,
    [['oeuf',180],['epinards',80],['feta',30],['huile_olive',5]],
    ['Décongèle les épinards 1 min au micro-ondes et presse-les pour retirer l\'eau.',
     'Bats les 3 œufs avec une pincée de sel et de poivre.',
     'Chauffe l\'huile dans une poêle, ajoute les épinards 2 min.',
     'Verse les œufs, émiette la feta, cuis 3 min et plie l\'omelette.'],
    'Pour plus de glucides, ajoute une tranche de pain complet.'),

  Rc('porridge_banane','Porridge banane & amandes','🥣','matin',8,
    [['avoine',60],['lait',250],['banane',100],['amandes',15]],
    ['Mets l\'avoine et le lait dans une casserole.',
     'Chauffe à feu moyen 4 à 5 min en remuant, jusqu\'à épaississement.',
     'Verse dans un bol, ajoute la banane en rondelles et les amandes concassées.'],
    'Prépare-le la veille à froid (overnight oats) : mélange et mets au frigo.'),

  Rc('skyr_fruits','Skyr, fruits rouges & avoine','🫐','matin',3,
    [['skyr',200],['fruits_rouges',100],['avoine',30],['amandes',15]],
    ['Sors les fruits rouges du congélateur 10 min avant, ou passe-les 30 s au micro-ondes.',
     'Verse le skyr dans un bol.',
     'Ajoute les fruits, l\'avoine et les amandes.'],
    'Très riche en protéines pour peu de calories.'),

  Rc('tartines_avocat_oeuf','Tartines avocat & œufs','🥑','matin',10,
    [['pain_complet',80],['avocat',70],['oeuf',120],['tomate',50]],
    ['Fais cuire les 2 œufs 9 min dans l\'eau bouillante (durs), puis refroidis-les.',
     'Grille le pain.',
     'Écrase l\'avocat à la fourchette avec sel, poivre et citron si tu en as.',
     'Étale sur le pain, ajoute la tomate et les œufs en tranches.'],
    ''),

  // ── DÉJEUNER ──
  Rc('riz_poulet_brocoli','Riz, poulet & brocoli','🍱','dejeuner',25,
    [['poulet',180],['riz',80],['brocoli',150],['huile_olive',8],['sauce_soja',10]],
    ['Fais cuire le riz 10 à 12 min dans l\'eau bouillante salée, puis égoutte.',
     'Coupe le poulet en cubes et fais-le dorer 6 à 8 min dans l\'huile.',
     'Ajoute le brocoli en petits bouquets et 3 cuillères d\'eau, couvre 5 min.',
     'Ajoute la sauce soja, mélange avec le riz et sers.'],
    'Cuis en double : le plat se garde 3 jours au frigo.'),

  Rc('pates_bolognaise','Pâtes bolognaise légère','🍝','dejeuner',25,
    [['pates',90],['boeuf_hache',130],['tomates_conc',200],['oignon',50],['carotte',50],['huile_olive',5]],
    ['Émince l\'oignon et râpe la carotte.',
     'Fais revenir l\'oignon dans l\'huile 3 min, ajoute le steak haché et émiette-le 5 min.',
     'Ajoute la carotte et les tomates, sel, poivre, laisse mijoter 15 min.',
     'Pendant ce temps, cuis les pâtes selon le paquet, puis mélange.'],
    'La carotte adoucit l\'acidité de la tomate.'),

  Rc('bowl_thon_quinoa','Bowl thon & quinoa','🥗','dejeuner',15,
    [['quinoa',70],['thon_boite',100],['tomate',100],['concombre',80],['avocat',50],['huile_olive',5]],
    ['Rince le quinoa, cuis-le 12 min dans 2 fois son volume d\'eau, puis laisse tiédir.',
     'Coupe la tomate, le concombre et l\'avocat en dés.',
     'Mélange avec le thon égoutté et l\'huile, sel et poivre.'],
    'Se mange froid : pratique à emporter.'),

  Rc('wrap_poulet','Wrap poulet croquant','🌯','dejeuner',15,
    [['tortilla',60],['poulet',130],['salade',40],['tomate',60],['yaourt_nature',40]],
    ['Coupe le poulet en lanières et fais-le cuire 6 min à la poêle, sel et poivre.',
     'Réchauffe la tortilla 20 s.',
     'Étale le yaourt, ajoute salade, tomate et poulet.',
     'Roule serré et coupe en deux.'],
    ''),

  // ── DÎNER ──
  Rc('saumon_patate_douce','Saumon & patate douce','🐟','diner',30,
    [['saumon',150],['patate_douce',250],['haricots_verts',150],['huile_olive',5]],
    ['Préchauffe le four à 200 °C. Coupe la patate douce en cubes.',
     'Enfourne les cubes avec un peu d\'huile, sel et poivre, 25 min.',
     'Ajoute le saumon sur la plaque pour les 12 dernières minutes.',
     'Fais cuire les haricots verts 8 min à l\'eau bouillante et sers.'],
    ''),

  Rc('dinde_poivrons_riz','Dinde, poivrons & riz','🦃','diner',25,
    [['dinde',170],['poivron',120],['courgette',100],['riz',70],['huile_olive',5]],
    ['Lance la cuisson du riz (10 à 12 min).',
     'Coupe la dinde en lanières, le poivron et la courgette en dés.',
     'Fais dorer la dinde 5 min dans l\'huile, ajoute les légumes 8 min.',
     'Assaisonne (paprika si tu en as) et sers avec le riz.'],
    ''),

  Rc('cabillaud_legumes','Cabillaud & légumes rôtis','🐠','diner',30,
    [['cabillaud',180],['pomme_terre',200],['courgette',150],['tomate',80],['huile_olive',8]],
    ['Préchauffe le four à 200 °C. Coupe pommes de terre, courgette et tomate en morceaux.',
     'Enfourne avec l\'huile, sel et poivre, 20 min.',
     'Pose le cabillaud sur les légumes et cuis encore 10 à 12 min.'],
    'Plat léger, idéal le soir.'),

  Rc('steak_pdt_haricots','Steak haché, pommes de terre & haricots verts','🥩','diner',25,
    [['boeuf_hache',150],['pomme_terre',250],['haricots_verts',150],['huile_olive',5]],
    ['Coupe les pommes de terre en dés et cuis-les 15 min à l\'eau bouillante, puis égoutte.',
     'Fais cuire les haricots verts 8 min.',
     'Cuis le steak 3 à 4 min par face à la poêle.',
     'Fais dorer les pommes de terre dans l\'huile 5 min et sers.'],
    ''),

  Rc('curry_pois_chiches','Curry de pois chiches','🍛','diner',25,
    [['pois_chiches',200],['tomates_conc',200],['epinards',80],['riz',60],['oignon',50],['huile_olive',8]],
    ['Émince l\'oignon et fais-le revenir 4 min dans l\'huile.',
     'Ajoute les pois chiches égouttés, les tomates et 1 c. à café de curry.',
     'Mijote 12 min, ajoute les épinards les 3 dernières minutes.',
     'Sers avec le riz cuit à part.'],
    'Plat végétarien complet.'),

  Rc('soupe_lentilles','Soupe de lentilles corail','🍲','diner',25,
    [['lentilles',80],['carotte',100],['oignon',50],['tomates_conc',100],['huile_olive',5]],
    ['Émince l\'oignon, coupe la carotte en rondelles et fais revenir 4 min dans l\'huile.',
     'Ajoute les lentilles rincées, les tomates et 500 ml d\'eau.',
     'Cuis 15 min, puis mixe grossièrement. Sel, poivre.'],
    'Les lentilles corail ne demandent pas de trempage.'),

  // ── APRÈS SPORT ──
  Rc('shake_banane','Shake banane & beurre de cacahuète','🥤','post_seance',3,
    [['lait',300],['banane',120],['avoine',40],['fromage_blanc',150],['beurre_cacahuete',20]],
    ['Mets tous les ingrédients dans un blender.',
     'Mixe 30 secondes jusqu\'à obtenir une texture lisse.',
     'Bois dans les 30 min après l\'entraînement.'],
    'Sans blender : écrase la banane et mélange au fouet.'),

  Rc('riz_jambon_oeufs','Riz, jambon & œufs','🍚','post_seance',15,
    [['riz',80],['oeuf',120],['jambon',50],['epinards',60]],
    ['Cuis le riz 10 à 12 min, puis égoutte.',
     'Fais revenir le jambon en dés et les épinards 3 min.',
     'Ajoute les œufs battus et remue 2 min.',
     'Mélange avec le riz et sers chaud.'],
    ''),

  // ── COLLATIONS ──
  Rc('fromage_blanc_miel','Fromage blanc, miel & amandes','🍯','collation',2,
    [['fromage_blanc',200],['miel',10],['amandes',15]],
    ['Verse le fromage blanc dans un bol.',
     'Ajoute le miel et les amandes concassées.'],
    ''),

  Rc('pomme_cacahuete','Pomme & beurre de cacahuète','🍎','collation',2,
    [['pomme',180],['beurre_cacahuete',20]],
    ['Coupe la pomme en quartiers.',
     'Trempe chaque quartier dans le beurre de cacahuète.'],
    'Snack facile à emporter.')
];


const TAGS_ANCIENNES = {
  omelette_epinards:['veggie'], porridge_banane:['veggie','budget'],
  skyr_fruits:['veggie'], tartines_avocat_oeuf:['veggie'],
  curry_pois_chiches:['veggie','budget'], soupe_lentilles:['veggie','budget'],
  fromage_blanc_miel:['veggie','budget'], pomme_cacahuete:['veggie','budget'],
  pates_bolognaise:['budget'], riz_jambon_oeufs:['masse','budget'],
  riz_poulet_brocoli:['masse'], shake_banane:['masse']
};

RECETTES_DB.forEach(r => { if (TAGS_ANCIENNES[r.id]) r.tags = TAGS_ANCIENNES[r.id]; });

RECETTES_DB.push(

  // ── VÉGÉTARIEN ──
  Rc('chili_sin_carne','Chili sin carne','🌶️','dejeuner',30,
    [['haricots_rouges',150],['mais',60],['tomates_conc',200],['riz',80],['oignon',50],['poivron',100],['huile_olive',5]],
    ['Cuis le riz 10 à 12 min, puis égoutte.',
     'Émince l\'oignon et le poivron, fais-les revenir 5 min dans l\'huile.',
     'Ajoute haricots rouges égouttés, maïs, tomates, sel, poivre et paprika.',
     'Laisse mijoter 15 min et sers sur le riz.'],
    'Meilleur le lendemain : cuisine-le en grande quantité.',['veggie','budget']),

  Rc('tofu_saute_riz','Tofu sauté, riz & légumes','🥢','diner',20,
    [['tofu',150],['riz',80],['brocoli',150],['carotte',80],['sauce_soja',15],['huile_olive',5]],
    ['Cuis le riz 10 à 12 min.',
     'Coupe le tofu en cubes et fais-le dorer 6 min dans l\'huile.',
     'Ajoute brocoli et carotte en petits morceaux, 6 min à feu moyen.',
     'Verse la sauce soja, mélange et sers avec le riz.'],
    'Presse le tofu dans un torchon 10 min pour qu\'il dore mieux.',['veggie']),

  Rc('pates_champignons_feta','Pâtes champignons, épinards & feta','🍝','dejeuner',20,
    [['pates',90],['champignons',150],['epinards',80],['feta',30],['huile_olive',5]],
    ['Cuis les pâtes selon le paquet.',
     'Fais dorer les champignons émincés 6 min dans l\'huile.',
     'Ajoute les épinards 3 min, puis les pâtes égouttées.',
     'Émiette la feta par-dessus.'],'',['veggie']),

  Rc('dahl_lentilles','Dahl de lentilles & riz','🍛','diner',25,
    [['lentilles',80],['tomates_conc',150],['oignon',50],['epinards',60],['riz',60],['huile_olive',5]],
    ['Émince l\'oignon et fais-le revenir 4 min avec 1 c. à café de curry.',
     'Ajoute les lentilles corail rincées, les tomates et 400 ml d\'eau.',
     'Cuis 15 min, ajoute les épinards les 3 dernières minutes.',
     'Sers avec le riz cuit à part.'],'',['veggie','budget']),

  Rc('salade_pois_chiches','Salade pois chiches & feta','🥗','dejeuner',10,
    [['pois_chiches',200],['concombre',100],['tomate',100],['feta',30],['huile_olive',8]],
    ['Égoutte et rince les pois chiches.',
     'Coupe concombre et tomate en dés.',
     'Mélange tout avec la feta émiettée, l\'huile, sel et poivre.'],
    'Ajoute du pain complet pour un repas plus complet.',['veggie','budget']),

  Rc('bowl_houmous_quinoa','Bowl quinoa & houmous','🥙','dejeuner',15,
    [['quinoa',70],['houmous',50],['carotte',80],['concombre',80],['pois_chiches',100],['huile_olive',5]],
    ['Cuis le quinoa 12 min dans 2 fois son volume d\'eau.',
     'Râpe la carotte et coupe le concombre en dés.',
     'Dispose le tout dans un bol avec le houmous et les pois chiches.'],'',['veggie']),

  // ── PRISE DE MASSE ──
  Rc('porridge_masse','Porridge prise de masse','🥣','matin',10,
    [['avoine',90],['lait_entier',300],['banane',120],['beurre_cacahuete',25],['miel',10]],
    ['Chauffe l\'avoine avec le lait 5 min en remuant.',
     'Verse dans un bol, ajoute la banane en rondelles.',
     'Termine avec le beurre de cacahuète et le miel.'],
    'Environ 800 kcal : idéal avant une grosse séance.',['masse','veggie']),

  Rc('omelette_geante','Omelette géante & pain','🍳','matin',12,
    [['oeuf',240],['pain_complet',120],['emmental',30],['jambon',50],['tomate',80]],
    ['Bats les 4 œufs, sel et poivre.',
     'Fais dorer le jambon en dés 2 min, verse les œufs.',
     'Ajoute l\'emmental et la tomate, plie après 3 min.',
     'Sers avec le pain grillé.'],'',['masse']),

  Rc('pates_poulet_champi','Pâtes poulet & champignons','🍝','dejeuner',25,
    [['pates',130],['poulet',180],['champignons',100],['emmental',30],['huile_olive',8]],
    ['Cuis les pâtes selon le paquet.',
     'Coupe le poulet en cubes, fais-le dorer 7 min dans l\'huile.',
     'Ajoute les champignons 5 min.',
     'Mélange avec les pâtes et l\'emmental râpé.'],'',['masse']),

  Rc('riz_boeuf_oeuf','Riz, bœuf haché & œuf','🍚','dejeuner',20,
    [['riz',120],['boeuf_hache',150],['oeuf',60],['poivron',100],['huile_olive',8],['sauce_soja',10]],
    ['Cuis le riz 10 à 12 min.',
     'Fais cuire le steak émietté 5 min avec le poivron en dés.',
     'Ajoute la sauce soja et mélange avec le riz.',
     'Termine avec un œuf au plat.'],'',['masse']),

  Rc('saumon_riz_avocat','Saumon, riz & avocat','🐟','diner',25,
    [['saumon',150],['riz',100],['avocat',70],['brocoli',100],['huile_olive',5]],
    ['Cuis le riz 10 à 12 min et le brocoli 5 min à la vapeur.',
     'Fais cuire le saumon 4 min par face à la poêle.',
     'Dispose le tout avec l\'avocat en tranches.'],'',['masse']),

  Rc('wrap_boeuf_fromage','Wraps bœuf & fromage','🌯','diner',15,
    [['tortilla',120],['boeuf_hache',150],['emmental',30],['salade',40],['tomate',80],['avocat',50]],
    ['Fais cuire le steak émietté 5 min, sel, poivre, paprika.',
     'Réchauffe les 2 tortillas 20 s.',
     'Garnis avec viande, fromage, salade, tomate et avocat.',
     'Roule serré.'],'',['masse']),

  Rc('shake_masse','Shake prise de masse','🥤','post_seance',3,
    [['lait_entier',350],['avoine',60],['banane',120],['whey',30],['beurre_cacahuete',25]],
    ['Mets tous les ingrédients dans un blender.',
     'Mixe 40 secondes.',
     'Bois dans les 30 min après l\'entraînement.'],
    'Environ 900 kcal : pour les petits mangeurs.',['masse','veggie']),

  // ── PETIT BUDGET ──
  Rc('riz_thon_mais','Riz, thon & maïs','🍚','dejeuner',15,
    [['riz',80],['thon_boite',100],['mais',80],['tomate',100],['huile_olive',5]],
    ['Cuis le riz 10 à 12 min, puis laisse tiédir.',
     'Mélange avec le thon égoutté, le maïs et la tomate en dés.',
     'Ajoute l\'huile, sel et poivre.'],'Se mange froid, parfait pour la gamelle.',['budget']),

  Rc('pates_thon_tomate','Pâtes thon & tomate','🍝','diner',15,
    [['pates',90],['thon_boite',100],['tomates_conc',150],['oignon',40]],
    ['Cuis les pâtes selon le paquet.',
     'Fais revenir l\'oignon émincé 3 min, ajoute les tomates 8 min.',
     'Ajoute le thon émietté, mélange avec les pâtes.'],'',['budget']),

  Rc('cuisses_poulet_pdt','Cuisses de poulet & pommes de terre','🍗','diner',45,
    [['cuisse_poulet',250],['pomme_terre',250],['carotte',100],['huile_olive',5]],
    ['Préchauffe le four à 200 °C.',
     'Coupe pommes de terre et carotte en morceaux, mets-les dans un plat avec l\'huile.',
     'Pose les cuisses par-dessus, sel, poivre, paprika.',
     'Cuis 40 min en retournant à mi-cuisson.'],
    'Le poids inclut l\'os : c\'est l\'une des viandes les moins chères.',['budget']),

  Rc('tortilla_pdt','Tortilla de pommes de terre','🥔','dejeuner',25,
    [['oeuf',180],['pomme_terre',200],['oignon',50],['huile_olive',8]],
    ['Coupe les pommes de terre en fines rondelles et l\'oignon en lamelles.',
     'Fais-les cuire 12 min à feu doux dans l\'huile.',
     'Bats les œufs, mélange avec les pommes de terre.',
     'Verse dans la poêle, cuis 4 min par face.'],'',['budget','veggie']),

  Rc('sardines_tartines','Tartines sardines & tomate','🥪','dejeuner',5,
    [['sardines',100],['pain_complet',100],['tomate',100]],
    ['Grille le pain.',
     'Écrase les sardines égouttées à la fourchette.',
     'Étale sur le pain et ajoute les tomates en tranches.'],
    'Les sardines apportent des oméga-3 pour peu cher.',['budget']),

  Rc('lentilles_riz','Lentilles vertes, riz & carottes','🍲','diner',30,
    [['lentilles_vertes',80],['riz',40],['carotte',80],['oignon',50],['huile_olive',5]],
    ['Émince l\'oignon, coupe la carotte en rondelles, fais revenir 4 min.',
     'Ajoute lentilles rincées et 300 ml d\'eau, cuis 20 min.',
     'Ajoute le riz et 100 ml d\'eau, cuis 10 min de plus.'],
    'Un des repas complets les moins chers.',['budget','veggie'])
);

window.RECETTES_DB = RECETTES_DB;
