'use strict';
const RAYONS = {
  FL:'Fruits & légumes',
  VP:'Boucherie & poissonnerie',
  CR:'Crèmerie & œufs',
  EP:'Épicerie',
  BO:'Boulangerie',
  SU:'Surgelés'
};
const ORDRE_RAYONS = [RAYONS.FL, RAYONS.VP, RAYONS.CR,
                      RAYONS.EP, RAYONS.BO, RAYONS.SU];

// A(nom, emoji, rayon, kcal, prot, gluc, lip, portion défaut, g/pièce, unité)
function A(nom, emoji, rayon, cal, prot, gluc, lip, portion, pc, unite) {
  return { nom, emoji, rayon, categorie: rayon,
           cal, prot, gluc, lip,
           portion, pc: pc || 0, unite: unite || 'g' };
}

const ALIMENTS_DB = {
  // Viandes & poissons
  poulet:        A('Blanc de poulet','🍗',RAYONS.VP,110,23,0,1.5,150),
  dinde:         A('Escalope de dinde','🦃',RAYONS.VP,105,23,0,1.2,150),
  boeuf_hache:   A('Steak haché 5%','🥩',RAYONS.VP,125,21,0,5,125),
  saumon:        A('Pavé de saumon','🐟',RAYONS.VP,200,20,0,13,130),
  cabillaud:     A('Filet de cabillaud','🐟',RAYONS.VP,80,18,0,0.7,150),
  jambon:        A('Jambon blanc','🥓',RAYONS.VP,107,18,1,3,50),
  // Crèmerie & œufs
  oeuf:          A('Œuf','🥚',RAYONS.CR,145,12.5,0.7,10,120,60),
  fromage_blanc: A('Fromage blanc 0%','🥛',RAYONS.CR,46,8,4,0.2,150),
  skyr:          A('Skyr nature','🥛',RAYONS.CR,63,11,4,0.2,150),
  yaourt_nature: A('Yaourt nature','🥛',RAYONS.CR,60,4,5,3,125),
  lait:          A('Lait demi-écrémé','🥛',RAYONS.CR,46,3.3,4.8,1.6,250,0,'ml'),
  feta:          A('Feta','🧀',RAYONS.CR,265,14,4,21,30),
  emmental:      A('Emmental râpé','🧀',RAYONS.CR,380,28,1,30,30),
  // Épicerie
  thon_boite:    A('Thon au naturel (boîte)','🐟',RAYONS.EP,115,26,0,1,100),
  riz:           A('Riz basmati (cru)','🍚',RAYONS.EP,350,8,77,0.8,80),
  pates:         A('Pâtes complètes (crues)','🍝',RAYONS.EP,350,13,64,2.5,90),
  avoine:        A('Flocons d\'avoine','🌾',RAYONS.EP,370,13,60,7,50),
  quinoa:        A('Quinoa (cru)','🌾',RAYONS.EP,368,14,64,6,70),
  lentilles:     A('Lentilles corail (crues)','🫘',RAYONS.EP,350,24,60,1.5,80),
  pois_chiches:  A('Pois chiches (boîte)','🫘',RAYONS.EP,120,7,17,2.5,200),
  haricots_rouges:A('Haricots rouges (boîte)','🫘',RAYONS.EP,100,7,15,0.5,150),
  tortilla:      A('Tortillas de blé','🌯',RAYONS.EP,310,8,52,7,60,60),
  tomates_conc:  A('Tomates concassées (boîte)','🥫',RAYONS.EP,25,1.2,4,0.2,200),
  amandes:       A('Amandes','🌰',RAYONS.EP,600,21,7,52,20),
  beurre_cacahuete:A('Beurre de cacahuète','🥜',RAYONS.EP,600,25,12,50,20),
  huile_olive:   A('Huile d\'olive','🫒',RAYONS.EP,900,0,0,100,10,0,'ml'),
  sauce_soja:    A('Sauce soja','🫙',RAYONS.EP,60,6,6,0,10,0,'ml'),
  miel:          A('Miel','🍯',RAYONS.EP,300,0.3,80,0,10),
  chocolat_noir: A('Chocolat noir 70%','🍫',RAYONS.EP,560,8,35,42,20),
  whey:          A('Whey protéine','💪',RAYONS.EP,400,80,8,6,30),
  // Boulangerie
  pain_complet:  A('Pain complet','🍞',RAYONS.BO,250,9,45,3,60),
  // Fruits & légumes
  pomme_terre:   A('Pommes de terre','🥔',RAYONS.FL,77,2,17,0.1,250),
  patate_douce:  A('Patate douce','🍠',RAYONS.FL,86,1.6,20,0.1,250),
  brocoli:       A('Brocoli','🥦',RAYONS.FL,34,3,4,0.4,150),
  courgette:     A('Courgette','🥒',RAYONS.FL,17,1.2,2.5,0.3,150,250),
  tomate:        A('Tomate','🍅',RAYONS.FL,18,0.9,3,0.2,100,120),
  poivron:       A('Poivron','🫑',RAYONS.FL,30,1,6,0.3,120,150),
  carotte:       A('Carotte','🥕',RAYONS.FL,41,0.9,9,0.2,100,80),
  oignon:        A('Oignon','🧅',RAYONS.FL,40,1,9,0.1,50,100),
  concombre:     A('Concombre','🥒',RAYONS.FL,15,0.7,3,0.1,100,300),
  salade:        A('Salade verte','🥬',RAYONS.FL,15,1.4,2,0.2,50),
  haricots_verts:A('Haricots verts','🌿',RAYONS.FL,31,1.8,5,0.1,150),
  avocat:        A('Avocat','🥑',RAYONS.FL,160,2,3,15,70,150),
  banane:        A('Banane','🍌',RAYONS.FL,90,1,20,0.3,100,120),
  pomme:         A('Pomme','🍎',RAYONS.FL,52,0.3,12,0.2,150,180),
  orange:        A('Orange','🍊',RAYONS.FL,47,0.9,10,0.1,150,200),
  // Surgelés
  epinards:      A('Épinards (surgelés)','🌿',RAYONS.SU,25,3,1,0.5,100),
  fruits_rouges: A('Fruits rouges (surgelés)','🫐',RAYONS.SU,45,1,8,0.3,100)
};

Object.assign(ALIMENTS_DB, {
  tofu:          A('Tofu nature','🧈',RAYONS.CR,120,13,2,7,150),
  champignons:   A('Champignons de Paris','🍄',RAYONS.FL,22,3,2,0.3,150),
  chou_fleur:    A('Chou-fleur','🥦',RAYONS.FL,25,2,3,0.3,150),
  mais:          A('Maïs (boîte)','🌽',RAYONS.EP,90,3,17,1.3,80),
  sardines:      A('Sardines à l\'huile (boîte)','🐟',RAYONS.EP,200,24,0,11,100),
  cuisse_poulet: A('Hauts de cuisse de poulet (avec os)','🍗',RAYONS.VP,140,17,0,8,250),
  lentilles_vertes:A('Lentilles vertes (crues)','🫘',RAYONS.EP,350,25,50,1.5,80),
  lait_entier:   A('Lait entier','🥛',RAYONS.CR,64,3.3,4.8,3.6,250,0,'ml'),
  houmous:       A('Houmous','🫘',RAYONS.CR,230,8,12,17,50),
  cacahuetes:    A('Cacahuètes nature','🥜',RAYONS.EP,590,26,10,49,30)
});

const MOMENTS = [
  { id:'matin',       label:'Petit-déj',   emoji:'🌅' },
  { id:'dejeuner',    label:'Déjeuner',    emoji:'☀️' },
  { id:'collation',   label:'Collation',   emoji:'🍎' },
  { id:'diner',       label:'Dîner',       emoji:'🌙' },
  { id:'post_seance', label:'Après sport', emoji:'⚡' },
  { id:'pre_seance',  label:'Avant sport', emoji:'🎯' }
];

window.RAYONS = RAYONS;
window.ORDRE_RAYONS = ORDRE_RAYONS;
window.ALIMENTS_DB = ALIMENTS_DB;
window.MOMENTS = MOMENTS;
