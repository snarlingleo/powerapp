/* ============================================================
   PowerApp — Nutrition.js v7.0 (simple + courses Leclerc)
   ============================================================ */
'use strict';

// ════════════════════════════════════════════════════════════
// MODULE NUTRITION v7.0
// ════════════════════════════════════════════════════════════
const Nutrition = {

  CLE_JOURNAL:   'ft_nutrition_journal',
  CLE_OBJECTIFS: 'ft_nutrition_objectifs',
  CLE_EAU:       'ft_nutrition_eau',
  CLE_RECENTS:   'ft_nutrition_recents',
  CLE_SEMAINE:   'ft_nutrition_semaine',
  CLE_COCHES:    'ft_nutrition_courses_coches',
  CLE_STOCK:    'ft_nutrition_stock',
  CLE_PRIX:     'ft_nutrition_prix',  

  _modeSemaine: null,
   _onglet:            'aujourdhui',
  _filtreRecette:     'tous',
  _filtreTag:         'tous',
   _filtreInit:       false, 
  _alimentChoisi:     null,
  _objectifsCache:    null,
  _objectifsCacheKey: null,

  // ── Helpers ─────────────────────────────────────────────
  _esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[c]));
  },
  _heure() {
    return new Date().toLocaleTimeString('fr-FR',
      { hour:'2-digit', minute:'2-digit' });
  },
  _momentAuto() {
    const h = new Date().getHours();
    return h < 10 ? 'matin' : h < 15 ? 'dejeuner'
         : h < 18 ? 'collation' : 'diner';
  },
  _labelMoment(id) {
    const m = MOMENTS.find(x => x.id === id);
    return m ? `${m.emoji} ${m.label}` : id;
  },
  _page() { return document.getElementById('page-nutrition'); },
  _refresh() { const p = this._page(); if (p) this.render(p); },
  _contenu() { return document.getElementById('nutrition-content'); },
  _fermerModal() {
    document.getElementById('modal-info')?.classList.add('hidden');
  },
  _ouvrirModal(html) {
    const modal   = document.getElementById('modal-info');
    const content = document.getElementById('modal-info-content');
    if (!modal || !content) return null;
    content.innerHTML = `<div class="nu-pad">${html}</div>`;
    modal.classList.remove('hidden');
    const closeBtn = document.getElementById('modal-info-close');
    if (closeBtn) closeBtn.onclick = () => modal.classList.add('hidden');
    return content;
  },

  _injecterCSS() {
    if (document.getElementById('nu-css')) return;
    const s = document.createElement('style');
    s.id = 'nu-css';
    s.textContent = `
      .nu-pad{padding:16px}
      .nu-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:14px}
      .nu-tab{padding:10px 4px;font-size:.68rem;font-weight:700;text-align:center;
        cursor:pointer;border-radius:12px;color:var(--text-muted);
        background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08)}
      .nu-tab.on{background:var(--fd-indigo);border-color:var(--fd-indigo);color:#fff}
      .nu-tab span{display:block;font-size:1rem;margin-bottom:2px}
      .nu-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
        border-radius:16px;padding:16px;margin-bottom:12px}
      .nu-title{font-size:.68rem;font-weight:700;text-transform:uppercase;
        letter-spacing:.08em;color:var(--text-muted);margin-bottom:10px}
      .nu-big{font-size:2.2rem;font-weight:800;line-height:1}
      .nu-sub{font-size:.75rem;color:var(--text-muted);margin-top:4px}
      .nu-bar{height:7px;background:rgba(255,255,255,.07);border-radius:99px;overflow:hidden}
      .nu-bar i{display:block;height:100%;border-radius:99px;transition:width .6s}
      .nu-macros{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}
      .nu-macro b{display:block;font-size:.9rem}
      .nu-macro small{font-size:.62rem;color:var(--text-muted)}
      .nu-macro .nu-bar{height:4px;margin-top:5px}
      .nu-row{display:flex;align-items:center;gap:10px;padding:10px 0;
        border-bottom:1px solid var(--border-color)}
      .nu-row:last-child{border-bottom:none}
      .nu-row .ic{font-size:1.4rem;flex-shrink:0}
      .nu-row .tx{flex:1;min-width:0}
      .nu-row .tx b{display:block;font-size:.85rem;font-weight:700}
      .nu-row .tx small{font-size:.68rem;color:var(--text-muted)}
      .nu-row .rt{font-size:.8rem;font-weight:700;color:var(--fd-lemon);flex-shrink:0}
      .nu-btn{width:100%;padding:14px;border:none;border-radius:12px;cursor:pointer;
        background:var(--fd-indigo);color:#fff;font-weight:700;font-size:.9rem}
      .nu-btn2{width:100%;padding:12px;border-radius:12px;cursor:pointer;
        background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);
        color:var(--text-primary);font-weight:600;font-size:.82rem}
      .nu-x{width:28px;height:28px;border-radius:50%;cursor:pointer;flex-shrink:0;
        background:rgba(255,141,150,.1);border:1px solid rgba(255,141,150,.25);
        color:var(--fd-coral);font-size:.75rem}
      .nu-chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:12px}
      .nu-chip{padding:7px 12px;white-space:nowrap;font-size:.72rem;font-weight:600;
        cursor:pointer;border-radius:99px;color:var(--text-muted);
        background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}
      .nu-chip.on{background:rgba(75,75,249,.25);border-color:var(--fd-indigo);color:#fff}
      .nu-in{width:100%;padding:12px;font-size:.9rem;border-radius:12px;outline:none;
        background:var(--bg-input);border:1px solid var(--border-color);
        color:var(--text-primary);box-sizing:border-box}
      .nu-eau{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:12px}
      .nu-eau button{padding:10px;border-radius:12px;cursor:pointer;font-weight:700;
        font-size:.8rem;color:var(--fd-indigo);
        background:rgba(75,75,249,.12);border:1px solid rgba(75,75,249,.25)}
      .nu-step{display:flex;gap:10px;margin-bottom:10px;font-size:.85rem;line-height:1.5}
      .nu-step i{flex-shrink:0;width:24px;height:24px;border-radius:50%;
        background:var(--fd-indigo);color:#fff;font-style:normal;font-size:.72rem;
        font-weight:800;display:flex;align-items:center;justify-content:center}
      .nu-rayon{font-size:.72rem;font-weight:800;color:var(--fd-indigo);
        text-transform:uppercase;letter-spacing:.06em;margin:14px 0 4px}
      .nu-check{width:24px;height:24px;border-radius:7px;flex-shrink:0;cursor:pointer;
        display:flex;align-items:center;justify-content:center;font-size:.8rem;
        border:2px solid rgba(255,255,255,.25);color:#fff}
      .nu-check.on{background:var(--fd-mint);border-color:var(--fd-mint);color:#09092d}
      .nu-pm{width:30px;height:30px;border-radius:50%;cursor:pointer;font-weight:800;
        background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);
        color:var(--text-primary)}
      .nu-link{background:none;border:none;color:var(--fd-indigo);font-size:.78rem;
        font-weight:600;cursor:pointer;padding:8px 0}
      .nu-empty{text-align:center;padding:28px 12px;color:var(--text-muted);font-size:.85rem}
      .nu-ring{position:relative;width:150px;height:150px;margin:0 auto 6px}
.nu-ring svg{transform:rotate(-90deg)}
.nu-ring .c{position:absolute;inset:0;display:flex;flex-direction:column;
  align-items:center;justify-content:center}
.nu-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.nu-rc{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);
  border-radius:16px;padding:14px 10px;text-align:center;cursor:pointer}
.nu-rc .e{font-size:2.2rem;margin-bottom:6px}
.nu-rc b{display:block;font-size:.8rem;line-height:1.25;min-height:2.5em}
.nu-rc small{display:block;font-size:.66rem;color:var(--text-muted);margin-top:4px}
.nu-badge{display:inline-block;font-size:.58rem;font-weight:700;padding:2px 7px;
  border-radius:99px;margin:6px 2px 0;background:rgba(75,75,249,.15);color:var(--fd-lavender)}
.nu-moment{display:flex;justify-content:space-between;font-size:.72rem;
  font-weight:700;color:var(--text-muted);margin:12px 0 2px}
  .nu-gen{background:linear-gradient(135deg,rgba(75,75,249,.18),rgba(75,75,249,.05));
  border:1px solid rgba(75,75,249,.35);border-radius:16px;padding:16px;margin-bottom:12px}
.nu-home{width:28px;height:28px;border-radius:8px;cursor:pointer;flex-shrink:0;
  background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);font-size:.8rem}
  .nu-coef{display:flex;align-items:center;justify-content:space-between;gap:8px;
  padding:10px 12px;border-radius:12px;margin-bottom:14px;font-size:.78rem;
  background:rgba(139,240,187,.08);border:1px solid rgba(139,240,187,.25)}
  .nu-prix{width:62px;padding:6px 4px;font-size:.78rem;text-align:center;border-radius:8px;
  background:var(--bg-input);border:1px solid var(--border-color);
  color:var(--text-primary);flex-shrink:0;box-sizing:border-box}
.nu-budget{display:flex;justify-content:space-between;align-items:center;
  padding:12px 14px;border-radius:12px;margin:12px 0 4px;
  background:rgba(249,239,119,.07);border:1px solid rgba(249,239,119,.25)}
  .nu-search{width:100%;padding:10px 12px;margin-bottom:10px;border-radius:12px;font-size:.85rem;
  background:var(--bg-input);border:1px solid var(--border-color);
  color:var(--text-primary);box-sizing:border-box}
.nu-sel{padding:6px 10px;border-radius:10px;font-size:.78rem;
  background:var(--bg-input);border:1px solid var(--border-color);color:var(--text-primary)}
      `;
    document.head.appendChild(s);
  },

  // ════════════════════════════════════════════════════════
  // PROFIL & OBJECTIFS
  // ════════════════════════════════════════════════════════
  _getProfil() {
    try {
      const ob = Utils.storage.get('ft_profil_onboarding', null);
      const tr = Tracker.getProfil();
      return {
        genre:    ob?.genre || tr?.genre || 'homme',
        objectif: ob?.objectif || tr?.objectif || 'forme',
        muscles:  ob?.muscles_cibles || [],
        poids:    tr?.poids  || ob?.poids  || 80,
        taille:   tr?.taille || ob?.taille || 175,
        age:      ob?.age    || tr?.age    || 25,
        niveau:   ob?.niveau || 'intermediaire'
      };
    } catch(e) {
      return { genre:'homme', objectif:'forme', muscles:[],
               poids:80, taille:175, age:25, niveau:'intermediaire' };
    }
  },

  _calculerObjectifsAuto(profil) {
    const poids  = profil.poids  || 80;
    const taille = profil.taille || 175;
    const age    = profil.age    || 25;
    const femme  = (profil.genre || 'homme') === 'femme';
    const obj    = profil.objectif || 'forme';

    const bmr = 10 * poids + 6.25 * taille - 5 * age + (femme ? -161 : 5);
    const facteur = { debutant:1.375, intermediaire:1.55, avance:1.725 }
      [profil.niveau || 'intermediaire'] || 1.55;
    const tdee = Math.round(bmr * facteur);

    const ajust = {
      prise_masse: femme ? 250 : 400,   seche:  femme ? -300 : -450,
      force:       femme ? 150 : 250,   endurance: femme ? -50 : -100,
      perte_poids: femme ? -350 : -500, forme: 0
    }[obj] || 0;

    const calories = Math.max(femme ? 1200 : 1500, tdee + ajust);

    const gKg = {
      prise_masse: femme ? 1.8 : 2.2, seche: femme ? 2.0 : 2.5,
      force:       femme ? 1.8 : 2.2, endurance: femme ? 1.4 : 1.6,
      perte_poids: femme ? 1.8 : 2.0, forme: femme ? 1.6 : 1.8
    }[obj] || 1.8;

    const pctLip = {
      prise_masse: femme ? .28 : .25, seche: femme ? .32 : .28,
      force:       femme ? .30 : .28, endurance: femme ? .28 : .25,
      perte_poids: femme ? .32 : .28, forme: femme ? .30 : .25
    }[obj] || .28;

    const proteines = Math.round(poids * gKg);
    const lipides   = Math.round(calories * pctLip / 9);
    const glucides  = Math.max(0,
      Math.round((calories - proteines * 4 - lipides * 9) / 4));

    return {
      tdee, calories: Math.round(calories),
      proteines, glucides, lipides,
      eau: parseFloat((poids * (femme ? .032 : .035)).toFixed(1))
    };
  },

  getObjectifs() {
    const p   = this._getProfil();
    const key = `${Utils.aujourd_hui()}_${p.genre}_${p.objectif}_${p.poids}_${p.niveau}`;
    if (this._objectifsCache && this._objectifsCacheKey === key)
      return this._objectifsCache;
    const res = Utils.storage.get(this.CLE_OBJECTIFS, null)
             || this._calculerObjectifsAuto(p);
    this._objectifsCache = res;
    this._objectifsCacheKey = key;
    return res;
  },
  _invaliderCache() {
    this._objectifsCache = null;
    this._objectifsCacheKey = null;
  },

  // ════════════════════════════════════════════════════════
  // JOURNAL & EAU
  // ════════════════════════════════════════════════════════
  _getJournal(date = null) {
    return Utils.storage.get(
      `${this.CLE_JOURNAL}_${date || Utils.aujourd_hui()}`, []);
  },

  _ajouterEntreeJournal(entree) {
    const cle = `${this.CLE_JOURNAL}_${Utils.aujourd_hui()}`;
    const j   = this._getJournal();
    j.push(entree);
    Utils.storage.set(cle, j);
    if (ALIMENTS_DB[entree.ref]) {
      const rec = Utils.storage.get(this.CLE_RECENTS, [])
        .filter(r => r !== entree.ref);
      rec.unshift(entree.ref);
      Utils.storage.set(this.CLE_RECENTS, rec.slice(0, 8));
    }
  },

  _supprimerEntree(id) {
    const cle = `${this.CLE_JOURNAL}_${Utils.aujourd_hui()}`;
    Utils.storage.set(cle, this._getJournal().filter(e => e.id !== id));
    this._refresh();
  },

  getTotauxJournal(date = null) {
    return this._getJournal(date).reduce((t, e) => ({
      cal:  t.cal  + (e.cal  || 0), prot: t.prot + (e.prot || 0),
      gluc: t.gluc + (e.gluc || 0), lip:  t.lip  + (e.lip  || 0)
    }), { cal:0, prot:0, gluc:0, lip:0 });
  },

  getEau(date = null) {
    return Utils.storage.get(
      `${this.CLE_EAU}_${date || Utils.aujourd_hui()}`, 0);
  },

  _ajouterEau(ml) {
    const obj    = this.getObjectifs();
    const actuel = this.getEau();
    const max    = obj.eau * 1000 * 1.5;
    const nouveau = Math.min(actuel + ml, max);
    Utils.storage.set(`${this.CLE_EAU}_${Utils.aujourd_hui()}`, nouveau);
    Utils.toast(`💧 ${(nouveau/1000).toFixed(2)} L`, 'success', 1200);
    Utils.vibrerSuccess();
    if (nouveau >= obj.eau * 1000 && actuel < obj.eau * 1000) {
      setTimeout(() => {
        Utils.toast('🎉 Objectif eau atteint !', 'success', 2500);
        try { Gamification.ajouterXP(20, 'hydratation'); } catch(e) {}
      }, 400);
    }
    if (this._onglet === 'aujourdhui') this._refresh();
  },
  _ajouterEauRapide(ml) { this._ajouterEau(ml); },

  // ── Stats utilisées par d'autres modules ──
  getTotauxSemaine() {
    const debut = Utils.debutSemaine(Utils.aujourd_hui());
    const t = { cal:0, prot:0, gluc:0, lip:0, eau:0 };
    for (let i = 0; i < 7; i++) {
      const d = Utils.ajouterJours(debut, i);
      if (d > Utils.aujourd_hui()) break;
      const j = this.getTotauxJournal(d);
      t.cal += j.cal; t.prot += j.prot; t.gluc += j.gluc; t.lip += j.lip;
      t.eau += this.getEau(d);
    }
    return t;
  },
  getStreakNutrition() {
    let s = 0;
    for (let i = 0; i < 60; i++) {
      const d = Utils.ajouterJours(Utils.aujourd_hui(), -i);
      if (this._getJournal(d).length > 0) s++;
      else if (i > 0) break;
    }
    return s;
  },
  getJoursHydratation(n = 30) {
    const obj = this.getObjectifs(); let c = 0;
    for (let i = 0; i < n; i++)
      if (this.getEau(Utils.ajouterJours(Utils.aujourd_hui(), -i))
          >= obj.eau * 1000) c++;
    return c;
  },
  getJoursProteines(n = 30) {
    const obj = this.getObjectifs(); let c = 0;
    for (let i = 0; i < n; i++)
      if (this.getTotauxJournal(Utils.ajouterJours(Utils.aujourd_hui(), -i)).prot
          >= obj.proteines * 0.9) c++;
    return c;
  },
  _calculerScore(totaux, obj, eau) {
    if (!totaux.cal) return { score:0, emoji:'', message:'' };
    const pc = totaux.cal / Math.max(obj.calories, 1) * 100;
    const pp = totaux.prot / Math.max(obj.proteines, 1) * 100;
    const pe = eau / Math.max(obj.eau * 1000, 1) * 100;
    let s = (pc >= 85 && pc <= 115) ? 40 : (pc >= 70 && pc <= 130) ? 25 : 10;
    s += pp >= 90 ? 35 : pp >= 70 ? 20 : 5;
    s += pe >= 90 ? 25 : pe >= 60 ? 15 : 5;
    return { score: Math.min(100, s), emoji:'', message:'' };
  },
  _getHistorique(jours = 7) {
    const obj = this.getObjectifs(); const h = [];
    for (let i = jours - 1; i >= 0; i--) {
      const date = Utils.ajouterJours(Utils.aujourd_hui(), -i);
      const t = this.getTotauxJournal(date); const eau = this.getEau(date);
      h.push({ date, label: Utils.formatDateCourt
        ? Utils.formatDateCourt(date) : date.slice(5),
        ...t, eau, score: this._calculerScore(t, obj, eau).score });
    }
    return h;
  },
  getRecettesAdaptees(limite = 6) {
    const m = this._momentAuto();
    return [...RECETTES_DB]
      .sort((a, b) => (b.moment === m) - (a.moment === m))
      .slice(0, limite);
  },
  getSuggestionPostSeance() {
    return RECETTES_DB.find(r => r.moment === 'post_seance') || null;
  },

  // ════════════════════════════════════════════════════════
  // RECETTES — calculs
  // ════════════════════════════════════════════════════════
  _macrosRecette(r, portions = 1) {
    const t = r.ingredients.reduce((a, ing) => {
      const ali = ALIMENTS_DB[ing.ref];
      if (!ali) return a;
      const k = ing.qte / 100;
      return { cal: a.cal + ali.cal * k, prot: a.prot + ali.prot * k,
               gluc: a.gluc + ali.gluc * k, lip: a.lip + ali.lip * k };
    }, { cal:0, prot:0, gluc:0, lip:0 });
    return { cal: Math.round(t.cal * portions), prot: Math.round(t.prot * portions),
             gluc: Math.round(t.gluc * portions), lip: Math.round(t.lip * portions) };
  },
  _calculerMacrosRecette(r) { return this._macrosRecette(r, 1); },
  // ── Ajustement à l'objectif calorique ──
  _partRepas(moment) {
    return { matin:.25, dejeuner:.35, diner:.30,
             collation:.10, post_seance:.15, pre_seance:.10 }[moment] || .30;
  },

  _coefRecette(r) {
    const base = this._macrosRecette(r).cal;
    if (!base) return 1;
    const cible = this.getObjectifs().calories * this._partRepas(r.moment);
    const c = Math.max(0.7, Math.min(1.6, cible / base));
    return Math.round(c * 20) / 20;
  },

  // Quantité ajustée : les légumes, fruits et condiments gardent leur quantité
  _qteAjustee(ing, coef) {
    const a = ALIMENTS_DB[ing.ref];
    const fixe = a && (a.rayon === RAYONS.FL && a.cal < 60);
    if (!a || fixe || ['sauce_soja','huile_olive'].includes(ing.ref)) return ing.qte;
    return Math.round(ing.qte * coef / 5) * 5;
  },

  _recetteAjustee(r) {
    const coef = this._coefRecette(r);
    return {
      ...r, coef,
      ingredients: r.ingredients.map(i => ({ ...i, qte: this._qteAjustee(i, coef) }))
    };
  },
  // ── Style conseillé selon l'objectif du profil ──
  _styleConseille() {
    const o = this._getProfil().objectif;
    return ['prise_masse', 'force'].includes(o) ? 'masse' : 'equilibre';
  },

  // Applique le préfiltre une seule fois à l'ouverture de l'onglet
  _initFiltres() {
    if (this._filtreInit) return;
    this._filtreInit = true;
    const s = this._styleConseille();
    if (s === 'masse') this._filtreTag = 'masse';
  },

  // Recettes légères (pour sèche et perte de poids) : kcal par portion
  _estLegere(r) {
    return this._macrosRecette(r).cal <= 450;
  },

  // ════════════════════════════════════════════════════════
  // MA SEMAINE & COURSES
  // ════════════════════════════════════════════════════════
  _getSemaine()  { return Utils.storage.get(this.CLE_SEMAINE, []); },
  _setSemaine(l) { Utils.storage.set(this.CLE_SEMAINE, l); },
  _getCoches()   { return Utils.storage.get(this.CLE_COCHES, []); },

  _ajouterSemaine(id, portions = 2) {
    const l = this._getSemaine();
    const it = l.find(x => x.id === id);
    if (it) it.portions += portions; else l.push({ id, portions });
    this._setSemaine(l);
    const r = RECETTES_DB.find(x => x.id === id);
    Utils.toast(`🛒 ${r ? r.nom : 'Recette'} ajoutée aux courses`, 'success', 1800);
    Utils.vibrerSuccess();
  },
  _changerPortions(id, delta) {
    const l = this._getSemaine();
    const it = l.find(x => x.id === id);
    if (!it) return;
    it.portions = Math.max(1, Math.min(20, it.portions + delta));
    this._setSemaine(l);
    this._rendreOnglet();
  },
  _retirerSemaine(id) {
    this._setSemaine(this._getSemaine().filter(x => x.id !== id));
    this._rendreOnglet();
  },
  async _viderSemaine() {
    const ok = await Utils.confirmer('Vider ma semaine ?',
      'Les recettes et les cases cochées seront supprimées.');
    if (!ok) return;
    this._setSemaine([]);
    Utils.storage.set(this.CLE_COCHES, []);
    this._rendreOnglet();
  },
  _toggleCoche(ref) {
    let c = this._getCoches();
    c = c.includes(ref) ? c.filter(x => x !== ref) : [...c, ref];
    Utils.storage.set(this.CLE_COCHES, c);
    this._rendreOnglet();
  },

  genererListeCourses(tout = false) {
    const tot = {};
    this._getSemaine().forEach(({ id, portions }) => {
      const r = RECETTES_DB.find(x => x.id === id);
      if (!r) return;
      const adj = this._recetteAjustee(r);
      adj.ingredients.forEach(ing => {
        tot[ing.ref] = (tot[ing.ref] || 0) + ing.qte * portions;
      });
    });
    const stock = this._getStock();
    return Object.entries(tot)
      .filter(([ref]) => tout || !stock.includes(ref))
      .map(([ref, qte]) => {
        const a = ALIMENTS_DB[ref];
        return { ref, nom: a.nom, emoji: a.emoji, rayon: a.rayon,
                 unite: a.unite, qte, label: this._fmtQte(a, qte) };
      }).sort((x, y) => x.nom.localeCompare(y.nom));
  },

  // ── « Déjà chez moi » ──
  _getStock() { return Utils.storage.get(this.CLE_STOCK, []); },
  _toggleStock(ref) {
    let s = this._getStock();
    s = s.includes(ref) ? s.filter(x => x !== ref) : [...s, ref];
    Utils.storage.set(this.CLE_STOCK, s);
    this._rendreOnglet();
  },
     // ── Prix & budget ──
  _getPrix() { return Utils.storage.get(this.CLE_PRIX, {}); },

  _setPrix(ref, val) {
    const p = this._getPrix();
    const v = parseFloat(String(val).replace(',', '.'));
    if (isNaN(v) || v <= 0) delete p[ref]; else p[ref] = v;
    Utils.storage.set(this.CLE_PRIX, p);
    this._rendreOnglet();
  },

  // Coût d'un article de la liste (prix à la pièce ou au kg/L)
  _coutArticle(item, prix) {
    const pu = prix[item.ref];
    if (!pu) return null;
    const a = ALIMENTS_DB[item.ref];
    if (a.pc) {
      const n = Math.max(1, Math.ceil(item.qte / a.pc - 0.15));
      return n * pu;
    }
    return (item.qte / 1000) * pu;
  },

  _unitePrix(ref) {
    const a = ALIMENTS_DB[ref];
    if (a.pc) return '€/pièce';
    return a.unite === 'ml' ? '€/L' : '€/kg';
  },

  _fmtEuro(n) {
    return n.toFixed(2).replace('.', ',') + ' €';
  },
  // ── Générateur de semaine ──
  _setModeSemaine(m) { this._modeSemaine = m; this._rendreOnglet(); },

  async _genererSemaine() {
    const mode = this._modeSemaine
      || (['prise_masse','force'].includes(this._getProfil().objectif)
          ? 'masse' : 'equilibre');

    if (this._getSemaine().length) {
      const ok = await Utils.confirmer('Remplacer ta semaine ?',
        'Les recettes actuelles et les cases cochées seront remplacées.');
      if (!ok) return;
    }

    const melange = arr => {
      const b = [...arr];
      for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [b[i], b[j]] = [b[j], b[i]];
      }
      return b;
    };
    const leger = ['seche', 'perte_poids'].includes(this._getProfil().objectif);
    const aime = r => (mode === 'equilibre' || (r.tags || []).includes(mode))
      && (!leger || this._estLegere(r));
    const used = new Set();

    const choisir = (moments, parts) => {
      const dispo = RECETTES_DB.filter(r =>
        moments.includes(r.moment) && !used.has(r.id)
        && !(typeof this.recetteExclue === 'function' && this.recetteExclue(r)));
      const fav = dispo.filter(r => this.estFavori(r.id));
      const ordre = [
        ...melange(fav),
        ...melange(dispo.filter(r => !this.estFavori(r.id) && aime(r))),
        ...melange(dispo.filter(r => !this.estFavori(r.id) && !aime(r)))
      ];
      return parts.map((p, i) => {
        const r = ordre[i];
        if (!r) return null;
        used.add(r.id);
        return { id: r.id, portions: p };
      }).filter(Boolean);
    };

    const semaine = [
      ...choisir(['matin'],               [4, 3]),
      ...choisir(['dejeuner','diner'],    [3, 2, 2]),
      ...choisir(['diner','dejeuner'],    [3, 2, 2]),
      ...choisir(['collation'],           [7]),
      ...(mode === 'masse' ? choisir(['post_seance'], [4]) : [])
    ];

    this._setSemaine(semaine);
    Utils.storage.set(this.CLE_COCHES, []);
    Utils.toast('✨ Semaine prête !', 'success', 2000);
    Utils.vibrerSuccess();
    this._rendreOnglet();
  },

  _fmtQte(a, qte) {
    if (a.pc) {
      const n = Math.max(1, Math.ceil(qte / a.pc - 0.15));
      return `${n} pièce${n > 1 ? 's' : ''}`;
    }
    const arrondi = Math.ceil(qte / 5) * 5;
    if (arrondi >= 1000) {
      const v = (arrondi / 1000).toFixed(2).replace(/\.?0+$/, '');
      return `${v} ${a.unite === 'ml' ? 'L' : 'kg'}`;
    }
    return `${arrondi} ${a.unite}`;
  },

  _texteCourses() {
    const liste = this.genererListeCourses();
      const prix = this._getPrix(); 
    const lignes = ['🛒 Courses Leclerc', ''];
    ORDRE_RAYONS.forEach(ray => {
      const items = liste.filter(i => i.rayon === ray);
      if (!items.length) return;
      lignes.push(`— ${ray} —`);
      items.forEach(i => {
        const c = this._coutArticle(i, prix);
        lignes.push(`• ${i.nom} : ${i.label}${c !== null ? ` (~${this._fmtEuro(c)})` : ''}`);
      });
      lignes.push('');
    });
         const tot = liste.reduce((a, i) => a + (this._coutArticle(i, prix) || 0), 0);
    if (tot > 0) lignes.push(`Total estimé : ${this._fmtEuro(tot)}`);
    return lignes.join('\n').trim();
  },

  async _copierCourses() {
    const txt = this._texteCourses();
    try {
      await navigator.clipboard.writeText(txt);
    } catch(e) {
      const ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta);
      ta.select(); document.execCommand('copy'); ta.remove();
    }
    Utils.toast('📋 Liste copiée !', 'success', 1800);
  },

  _ouvrirLeclerc() {
    window.open('https://www.e.leclerc/', '_blank', 'noopener');
  },

  // ════════════════════════════════════════════════════════
  // RENDER PRINCIPAL
  // ════════════════════════════════════════════════════════
  render(container) {
    if (!container) return;
    this._injecterCSS();
    const tabs = [
      { id:'aujourdhui', emoji:'🏠', label:'Aujourd\'hui' },
      { id:'recettes',   emoji:'🍽️', label:'Recettes'     },
      { id:'courses',    emoji:'🛒', label:'Courses'      },
      { id:'objectifs',  emoji:'🎯', label:'Objectifs'    }
    ];
    container.innerHTML = `
      <div class="nu-tabs">
        ${tabs.map(t => `
          <button type="button" class="nu-tab ${this._onglet === t.id ? 'on' : ''}"
                  onclick="Nutrition._changerOnglet('${t.id}')">
            <span>${t.emoji}</span>${t.label}
          </button>`).join('')}
      </div>
      <div id="nutrition-content"></div>`;
    this._rendreOnglet();
  },

  _changerOnglet(id) { this._onglet = id; this._refresh(); },

  _rendreOnglet() {
    const c = this._contenu();
    if (!c) return;
    ({ aujourdhui: () => this._vueAujourdhui(c),
       recettes:   () => this._vueRecettes(c),
       courses:    () => this._vueCourses(c),
       objectifs:  () => this._vueObjectifs(c) }[this._onglet] || (() => {}))();
  },
  // ── Widget accueil (anneau) ──
  renderWidget() {
    this._injecterCSS();
    const t   = this.getTotauxJournal();
    const obj = this.getObjectifs();
    const eau = this.getEau();
    const reste = Math.round(obj.calories - t.cal);
    const pct   = Math.min(100, Math.round(t.cal / Math.max(obj.calories, 1) * 100));
    const pEau  = Math.min(100, Math.round(eau / Math.max(obj.eau * 1000, 1) * 100));
    const R = 34, C = 2 * Math.PI * R;
    const couleur = reste < 0 ? 'var(--fd-coral)' : 'var(--fd-indigo)';
    const pProt = Math.min(100, Math.round(t.prot / Math.max(obj.proteines, 1) * 100));

    return `
      <div class="nu-card" style="margin-bottom:14px;cursor:pointer"
           onclick="naviguer('nutrition')">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
          <div class="nu-title" style="margin:0">🍽️ Nutrition du jour</div>
          <button type="button" class="nu-link" style="padding:0"
                  <span class="nu-sub" style="margin:0;color:var(--fd-indigo)">Voir →</span>
        </div>

        <div style="display:flex;align-items:center;gap:16px">
          <div style="position:relative;width:84px;height:84px;flex-shrink:0">
            <svg width="84" height="84" viewBox="0 0 84 84" style="transform:rotate(-90deg)">
              <circle cx="42" cy="42" r="${R}" fill="none"
                      stroke="rgba(255,255,255,.07)" stroke-width="8"/>
              <circle cx="42" cy="42" r="${R}" fill="none" stroke="${couleur}"
                      stroke-width="8" stroke-linecap="round"
                      stroke-dasharray="${(C * pct / 100).toFixed(1)} ${C.toFixed(1)}"/>
            </svg>
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;
                        align-items:center;justify-content:center">
              <b style="font-size:1rem;color:${couleur}">${Math.abs(reste)}</b>
              <span style="font-size:.5rem;color:var(--text-muted)">
                ${reste >= 0 ? 'restantes' : 'en trop'}</span>
            </div>
          </div>

          <div style="flex:1;min-width:0">
            <div class="nu-sub" style="margin:0 0 4px">
              💪 Protéines <b style="color:var(--fd-coral)">${Math.round(t.prot)}</b> / ${obj.proteines} g</div>
            <div class="nu-bar" style="height:5px;margin-bottom:10px">
              <i style="width:${pProt}%;background:var(--fd-coral)"></i></div>
            <div class="nu-sub" style="margin:0 0 4px">
              💧 Eau <b style="color:var(--fd-indigo)">${(eau / 1000).toFixed(2)}</b> / ${obj.eau} L</div>
            <div class="nu-bar" style="height:5px">
              <i style="width:${pEau}%;background:var(--fd-indigo)"></i></div>
          </div>
        </div>

        <div class="nu-eau" style="margin-top:12px">
<button type="button" onclick="event.stopPropagation();Nutrition._ajouterEauWidget(150)">+150</button>
<button type="button" onclick="event.stopPropagation();Nutrition._ajouterEauWidget(250)">+250</button>
<button type="button" onclick="event.stopPropagation();Nutrition._ajouterEauWidget(500)">+500</button>
        </div>
      </div>`;
  },

  // Ajout d'eau depuis l'accueil : met à jour le widget sans quitter la page
  _ajouterEauWidget(ml) {
    this._ajouterEau(ml);
    const zone = document.getElementById('widget-nutrition');
    if (zone) zone.innerHTML = this.renderWidget();
  },
  // ════════════════════════════════════════════════════════
  // VUE : AUJOURD'HUI
  // ════════════════════════════════════════════════════════
  _vueAujourdhui(c) {
    const t   = this.getTotauxJournal();
    const obj = this.getObjectifs();
    const eau = this.getEau();
    const reste = Math.round(obj.calories - t.cal);
    const pct   = Math.min(100, Math.round(t.cal / Math.max(obj.calories, 1) * 100));
    const pEau  = Math.min(100, Math.round(eau / Math.max(obj.eau * 1000, 1) * 100));
    const journal = this._getJournal();
    const idee = RECETTES_DB.find(r => r.moment === this._momentAuto());
    const R = 62, C = 2 * Math.PI * R;
    const couleur = reste < 0 ? 'var(--fd-coral)' : 'var(--fd-indigo)';

    const macro = (label, val, cible, color) => {
      const p = Math.min(100, Math.round(val / Math.max(cible, 1) * 100));
      return `
        <div class="nu-macro"><small>${label}</small>
          <b style="color:${color}">${Math.round(val)} g</b>
          <small>/ ${cible} g</small>
          <div class="nu-bar"><i style="width:${p}%;background:${color}"></i></div></div>`;
    };

    const parRepas = MOMENTS.map(m => {
      const items = journal.filter(e => e.moment === m.id);
      if (!items.length) return '';
      const kcal = Math.round(items.reduce((a, e) => a + (e.cal || 0), 0));
      return `
        <div class="nu-moment"><span>${m.emoji} ${m.label}</span><span>${kcal} kcal</span></div>
        ${items.map(e => `
          <div class="nu-row">
            <span class="ic">${ALIMENTS_DB[e.ref]?.emoji || e.emoji || '🍽️'}</span>
            <div class="tx"><b>${this._esc(e.nom || ALIMENTS_DB[e.ref]?.nom || e.ref)}</b>
              <small>${e.unite === 'portion' ? '1 portion' : `${e.qte} ${e.unite || 'g'}`}</small></div>
            <span class="rt">${Math.round(e.cal || 0)}</span>
            <button type="button" class="nu-x" aria-label="Supprimer"
                    onclick="Nutrition._supprimerEntree('${e.id}')">✕</button>
          </div>`).join('')}`;
    }).join('');

    c.innerHTML = `
      <div class="nu-card" style="text-align:center">
        <div class="nu-ring">
          <svg width="150" height="150" viewBox="0 0 150 150">
            <circle cx="75" cy="75" r="${R}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="12"/>
            <circle cx="75" cy="75" r="${R}" fill="none" stroke="${couleur}" stroke-width="12"
                    stroke-linecap="round" stroke-dasharray="${(C*pct/100).toFixed(1)} ${C.toFixed(1)}"
                    style="transition:stroke-dasharray .8s"/>
          </svg>
          <div class="c">
            <div class="nu-big" style="color:${couleur}">${Math.abs(reste)}</div>
            <div class="nu-sub">kcal ${reste >= 0 ? 'restantes' : 'en trop'}</div>
          </div>
        </div>
        <div class="nu-sub">${Math.round(t.cal)} mangées sur ${obj.calories}</div>
        <div class="nu-macros">
          ${macro('Protéines', t.prot, obj.proteines, 'var(--fd-coral)')}
          ${macro('Glucides',  t.gluc, obj.glucides,  'var(--fd-lemon)')}
          ${macro('Lipides',   t.lip,  obj.lipides,   'var(--fd-lavender)')}
        </div>
      </div>

      <button type="button" class="nu-btn" style="margin-bottom:12px"
              onclick="Nutrition._ouvrirAjout()">➕ Ajouter un aliment</button>

      <div class="nu-card">
        <div class="nu-title" style="margin:0">Mes repas</div>
        ${journal.length ? parRepas : '<div class="nu-empty">Rien d\'ajouté pour l\'instant</div>'}
      </div>

      <div class="nu-card">
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <div class="nu-title" style="margin:0">💧 Eau</div>
          <b style="color:var(--fd-indigo)">${(eau/1000).toFixed(2)} / ${obj.eau} L</b>
        </div>
        <div class="nu-bar" style="margin-top:8px">
          <i style="width:${pEau}%;background:var(--fd-indigo)"></i></div>
        <div class="nu-eau">
          <button type="button" onclick="Nutrition._ajouterEau(150)">+150 ml</button>
          <button type="button" onclick="Nutrition._ajouterEau(250)">+250 ml</button>
          <button type="button" onclick="Nutrition._ajouterEau(500)">+500 ml</button>
        </div>
      </div>

      ${idee ? `
        <div class="nu-card" style="cursor:pointer" onclick="Nutrition._voirRecette('${idee.id}')">
          <div class="nu-title">💡 Idée pour ce moment</div>
          <div class="nu-row" style="border:none;padding:0">
            <span class="ic">${idee.emoji}</span>
            <div class="tx"><b>${this._esc(idee.nom)}</b>
              <small>⏱ ${idee.temps} min · ${this._macrosRecette(this._recetteAjustee(idee)).cal} kcal</small></div>
            <span style="color:var(--fd-indigo)">›</span>
          </div>
        </div>` : ''}`;
  },

  // ════════════════════════════════════════════════════════
  // AJOUT D'ALIMENT
  // ════════════════════════════════════════════════════════
  _ouvrirAjout() {
    window._momentSelectionne = this._momentAuto();
    this._ouvrirModal(`
      <div style="font-weight:800;margin-bottom:12px">➕ Ajouter un aliment</div>
      <div id="nu-ajout">
        <input id="nu-search" class="nu-in" type="text" autocomplete="off"
               placeholder="🔍 Rechercher (poulet, riz, banane…)"
               oninput="Nutrition._filtrerAliments(this.value)"/>
        <div id="nu-liste" style="max-height:300px;overflow-y:auto;margin-top:8px"></div>
        <button type="button" class="nu-link" onclick="Nutrition._formManuel()">
          ✏️ Aliment absent ? Saisir à la main</button>
      </div>`);
    this._filtrerAliments('');
  },

  _filtrerAliments(q) {
    const liste = document.getElementById('nu-liste');
    if (!liste) return;
    q = (q || '').toLowerCase().trim();
    let refs;
    if (q) {
      refs = Object.keys(ALIMENTS_DB)
        .filter(r => ALIMENTS_DB[r].nom.toLowerCase().includes(q));
    } else {
      const rec = Utils.storage.get(this.CLE_RECENTS, [])
        .filter(r => ALIMENTS_DB[r]);
      refs = [...new Set([...rec, ...Object.keys(ALIMENTS_DB)])];
    }
    liste.innerHTML = refs.length ? refs.slice(0, 40).map(ref => {
      const a = ALIMENTS_DB[ref];
      return `
        <div class="nu-row" style="cursor:pointer"
             onclick="Nutrition._choisirAliment('${ref}')">
          <span class="ic">${a.emoji}</span>
          <div class="tx"><b>${this._esc(a.nom)}</b>
            <small>${a.cal} kcal · ${a.prot} g prot pour 100 ${a.unite}</small></div>
          <span style="color:var(--text-muted)">›</span>
        </div>`;
    }).join('') : '<div class="nu-empty">Aucun résultat</div>';
  },

  _choisirAliment(ref) {
    const a = ALIMENTS_DB[ref];
    const zone = document.getElementById('nu-ajout');
    if (!a || !zone) return;
    this._alimentChoisi = ref;
    const pas = a.portion >= 100 ? 25 : 5;
    zone.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
        <span style="font-size:2rem">${a.emoji}</span>
        <b>${this._esc(a.nom)}</b>
      </div>
      <div class="nu-title">Quantité (${a.unite})</div>
      <div style="display:flex;gap:8px;align-items:center;margin-bottom:12px">
        <button type="button" class="nu-pm" onclick="Nutrition._ajusterQte(-${pas})">−</button>
        <input id="nu-qte" class="nu-in" type="number" min="1" value="${a.portion}"
               style="text-align:center;font-weight:800"
               oninput="Nutrition._majApercu()"/>
        <button type="button" class="nu-pm" onclick="Nutrition._ajusterQte(${pas})">+</button>
      </div>
      <div class="nu-title">Repas</div>
      <select id="nu-moment" class="nu-in" style="margin-bottom:12px">
        ${MOMENTS.map(m => `
          <option value="${m.id}" ${m.id === window._momentSelectionne ? 'selected' : ''}>
            ${m.emoji} ${m.label}</option>`).join('')}
      </select>
      <div id="nu-apercu" class="nu-card" style="text-align:center"></div>
      <button type="button" class="nu-btn" onclick="Nutrition._confirmerAjout()">
        ✅ Ajouter</button>
      <button type="button" class="nu-link" onclick="Nutrition._ouvrirAjout()">← Retour</button>`;
    this._majApercu();
  },

  _ajusterQte(d) {
    const i = document.getElementById('nu-qte');
    if (!i) return;
    i.value = Math.max(1, (parseFloat(i.value) || 0) + d);
    this._majApercu();
  },

  _majApercu() {
    const a = ALIMENTS_DB[this._alimentChoisi];
    const el = document.getElementById('nu-apercu');
    if (!a || !el) return;
    const k = (parseFloat(document.getElementById('nu-qte')?.value) || 0) / 100;
    el.innerHTML = `
      <b style="font-size:1.3rem;color:var(--fd-lemon)">${Math.round(a.cal * k)} kcal</b>
      <div class="nu-sub">
        P ${(a.prot*k).toFixed(1)} g · G ${(a.gluc*k).toFixed(1)} g ·
        L ${(a.lip*k).toFixed(1)} g</div>`;
  },

  _confirmerAjout() {
    const a = ALIMENTS_DB[this._alimentChoisi];
    if (!a) return;
    const qte = parseFloat(document.getElementById('nu-qte')?.value) || a.portion;
    const moment = document.getElementById('nu-moment')?.value || 'dejeuner';
    const k = qte / 100;
    const r1 = v => Math.round(v * 10) / 10;
    this._ajouterEntreeJournal({
      id: Date.now().toString(), ref: this._alimentChoisi,
      nom: a.nom, emoji: a.emoji, unite: a.unite, qte, moment,
      cal: r1(a.cal * k), prot: r1(a.prot * k),
      gluc: r1(a.gluc * k), lip: r1(a.lip * k),
      date: Utils.aujourd_hui(), heure: this._heure()
    });
    try { Gamification.ajouterXP(5, 'nutrition_log'); } catch(e) {}
    this._fermerModal();
    Utils.toast(`✅ ${a.nom} ajouté`, 'success', 1400);
    Utils.vibrerSuccess();
    this._refresh();
  },

  _formManuel() {
    const zone = document.getElementById('nu-ajout');
    if (!zone) return;
    zone.innerHTML = `
      <div class="nu-sub" style="margin-bottom:10px">
        Entre les valeurs <b>totales</b> de ce que tu manges.</div>
      <input id="mn-nom" class="nu-in" placeholder="Nom (ex : Kebab)" style="margin-bottom:8px"/>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
        <input id="mn-cal"  class="nu-in" type="number" min="0" placeholder="Calories"/>
        <input id="mn-prot" class="nu-in" type="number" min="0" placeholder="Protéines g"/>
        <input id="mn-gluc" class="nu-in" type="number" min="0" placeholder="Glucides g"/>
        <input id="mn-lip"  class="nu-in" type="number" min="0" placeholder="Lipides g"/>
      </div>
      <button type="button" class="nu-btn" onclick="Nutrition._ajouterManuel()">
        ✅ Ajouter</button>
      <button type="button" class="nu-link" onclick="Nutrition._ouvrirAjout()">← Retour</button>`;
  },

  _ajouterManuel() {
    const v = id => parseFloat(document.getElementById(id)?.value) || 0;
    const nom = document.getElementById('mn-nom')?.value?.trim();
    if (!nom)      { Utils.toast('Entre un nom', 'error'); return; }
    if (!v('mn-cal')) { Utils.toast('Entre les calories', 'error'); return; }
    this._ajouterEntreeJournal({
      id: Date.now().toString(), ref: 'custom_' + Date.now(),
      nom, emoji: '🍽️', unite: 'portion', qte: 1,
      moment: window._momentSelectionne || this._momentAuto(),
      cal: v('mn-cal'), prot: v('mn-prot'), gluc: v('mn-gluc'), lip: v('mn-lip'),
      date: Utils.aujourd_hui(), heure: this._heure()
    });
    this._fermerModal();
    Utils.toast(`✅ ${nom} ajouté`, 'success', 1400);
    this._refresh();
  },

  // ════════════════════════════════════════════════════════
  // VUE : RECETTES
  // ════════════════════════════════════════════════════════
  _vueRecettes(c) {
    this._initFiltres();
    const obj   = this._getProfil().objectif;
    const leger = ['seche', 'perte_poids'].includes(obj);
    const tags = [
      { id:'tous',      label:'Toutes' },
      { id:'masse',     label:'💪 Masse' },
      { id:'equilibre', label:'⚖️ Équilibré' },
      { id:'veggie',    label:'🌱 Végé' },
      { id:'budget',    label:'💶 Petit budget' },
      { id:'favoris', label:'⭐ Favoris' } 
    ];
    const moments = [{ id:'tous', label:'Tous les repas' },
      ...MOMENTS.filter(m => RECETTES_DB.some(r => r.moment === m.id))
                .map(m => ({ id:m.id, label:`${m.emoji} ${m.label}` }))];
    const excl    = this.getExclusions ? this.getExclusions() : [];
    const defExcl = this.EXCLUSIONS || {};
    const tm = this._tempsMax || 0;

    c.innerHTML = `
      <input class="nu-search" type="search" placeholder="🔍 Rechercher une recette ou un ingrédient"
             value="${this._esc(this._rechercheRc || '')}"
             oninput="Nutrition._setRecherche(this.value)"/>

      <div class="nu-chips">
        ${tags.map(f => `<button type="button"
          class="nu-chip ${this._filtreTag === f.id ? 'on' : ''}"
          onclick="Nutrition._filtrerTag('${f.id}')">${f.label}</button>`).join('')}
      </div>
      <div class="nu-chips">
        ${moments.map(f => `<button type="button"
          class="nu-chip ${this._filtreRecette === f.id ? 'on' : ''}"
          onclick="Nutrition._filtrerRecettes('${f.id}')">${f.label}</button>`).join('')}
      </div>
      <div class="nu-chips">
        ${[[0,'⏱ Tous'],[15,'≤ 15 min'],[30,'≤ 30 min']].map(([v,l]) => `<button type="button"
          class="nu-chip ${tm === v ? 'on' : ''}"
          onclick="Nutrition._setTemps(${v})">${l}</button>`).join('')}
        <button type="button" class="nu-chip ${this._protMin ? 'on' : ''}"
          onclick="Nutrition._toggleProt()">💪 Riche en protéines</button>
      </div>

      <div style="display:flex;gap:8px;align-items:center;margin:8px 0">
        <span class="nu-sub" style="margin:0">Trier :</span>
        <select class="nu-sel" onchange="Nutrition._setTri(this.value)">
          ${[['defaut','Pertinence'],['prot','Protéines ↓'],['cal','Calories ↓'],['temps','Temps ↑']]
            .map(([v,l]) => `<option value="${v}" ${(this._tri||'defaut')===v?'selected':''}>${l}</option>`).join('')}
        </select>
      </div>

      ${this.EXCLUSIONS ? `
      <details class="nu-card" style="padding:10px 14px;margin-bottom:10px"
               ${this._exclOuvert ? 'open' : ''}
               ontoggle="Nutrition._exclOuvert=this.open">
        <summary style="cursor:pointer;font-weight:700;font-size:.8rem">
          🚫 Exclusions ${excl.length ? `(${excl.length})` : ''}</summary>
        <div class="nu-chips" style="margin-top:8px">
          ${Object.keys(defExcl).map(k => `<button type="button"
            class="nu-chip ${excl.includes(k) ? 'on' : ''}"
            onclick="Nutrition.toggleExclusion('${k}')">${defExcl[k].label}</button>`).join('')}
        </div>
      </details>` : ''}

      <div id="nu-rc-zone">${this._htmlGrilleRecettes(leger)}</div>`;
  },

  // ── Grille de recettes (filtrée, triée) ──
  _htmlGrilleRecettes(leger) {
    const norm = s => String(s || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const q  = norm(this._rechercheRc || '').trim();
    const tm = this._tempsMax || 0;
    const exclFn = r => (typeof this.recetteExclue === 'function') && this.recetteExclue(r);
    const nomTag = { veggie:'🌱 Végé', masse:'💪 Masse', equilibre:'⚖️ Équilibré', budget:'💶 Budget' };

    let cache = 0;
    let liste = RECETTES_DB.filter(r => {
      if (exclFn(r)) { cache++; return false; }
      if (this._filtreTag === 'favoris') { if (!this.estFavori(r.id)) return false; }
      else if (this._filtreTag !== 'tous' && !(r.tags || []).includes(this._filtreTag)) return false;
      if (this._filtreRecette !== 'tous' && r.moment !== this._filtreRecette) return false;
      if (tm && r.temps > tm) return false;
      if (q) {
        const texte = norm(r.nom + ' ' + r.ingredients
          .map(i => (ALIMENTS_DB[i.ref] || {}).nom || i.ref).join(' '));
        if (!texte.includes(q)) return false;
      }
      return true;
    }).map(r => {
      const m = this._macrosRecette(this._recetteAjustee(r));
      return { r, m, prot: Math.round(m.prot ?? m.proteines ?? 0), cal: Math.round(m.cal || 0) };
    });

    if (this._protMin) liste = liste.filter(x => x.prot >= 30);

    const tri = this._tri || 'defaut';
    if (tri === 'prot')       liste.sort((a, b) => b.prot - a.prot);
    else if (tri === 'cal')   liste.sort((a, b) => b.cal - a.cal);
    else if (tri === 'temps') liste.sort((a, b) => a.r.temps - b.r.temps);
    else if (leger) liste.sort((a, b) => this._estLegere(b.r) - this._estLegere(a.r));

    return `
      <div class="nu-sub" style="margin-bottom:8px">
        <b>${liste.length}</b> recette${liste.length > 1 ? 's' : ''}
        ${cache ? ` · ${cache} masquée${cache > 1 ? 's' : ''} par tes exclusions` : ''}</div>
      ${leger ? `<div class="nu-sub" style="margin-bottom:10px">
        🎯 Les recettes légères sont affichées en premier.</div>` : ''}
      ${liste.length ? `
        <div class="nu-grid">
          ${liste.map(({ r, prot, cal }) => `
            <div class="nu-rc" onclick="Nutrition._voirRecette('${r.id}')">
              <div class="e">${r.emoji}</div>
              <b>${this.estFavori(r.id) ? '⭐ ' : ''}${this._esc(r.nom)}</b>
              <small>⏱ ${r.temps} min · ${cal} kcal · ${prot} g prot.</small>
              <div>${(r.tags || []).map(t =>
                `<span class="nu-badge">${nomTag[t] || t}</span>`).join('')}</div>
            </div>`).join('')}
        </div>` : '<div class="nu-card nu-empty">Aucune recette avec ces filtres</div>'}`;
  },

  _majGrille() {
    const z = document.getElementById('nu-rc-zone');
    const leger = ['seche', 'perte_poids'].includes(this._getProfil().objectif);
    if (z) z.innerHTML = this._htmlGrilleRecettes(leger);
  },
  _setRecherche(v) { this._rechercheRc = v; this._majGrille(); },
  _setTemps(v)     { this._tempsMax = v; this._rendreOnglet(); },
  _toggleProt()    { this._protMin = !this._protMin; this._rendreOnglet(); },
  _setTri(v)       { this._tri = v; this._rendreOnglet(); },

  _filtrerTag(id) { this._filtreTag = id; this._rendreOnglet(); },
  _filtrerRecettes(id) { this._filtreRecette = id; this._rendreOnglet(); },

  _voirRecette(id) {
    const r0 = RECETTES_DB.find(x => x.id === id);
    if (!r0) return;
    const r = this._recetteAjustee(r0);
    const m = this._macrosRecette(r);
    const ecart = Math.round((r.coef - 1) * 100);
    this._ouvrirModal(`
      <div style="text-align:center;margin-bottom:14px">
        <div style="font-size:2.8rem">${r.emoji}</div>
        <div style="font-size:1.1rem;font-weight:800;margin:4px 0">${this._esc(r.nom)}</div>
        <div class="nu-sub">⏱ ${r.temps} min · pour 1 portion</div>
      </div>

      <div class="nu-card" style="display:grid;grid-template-columns:repeat(4,1fr);
                                  text-align:center;gap:6px;padding:12px">
        <div><b style="color:var(--fd-lemon)">${m.cal}</b><div class="nu-sub">kcal</div></div>
        <div><b style="color:var(--fd-coral)">${m.prot} g</b><div class="nu-sub">prot.</div></div>
        <div><b style="color:var(--fd-indigo)">${m.gluc} g</b><div class="nu-sub">gluc.</div></div>
        <div><b style="color:var(--fd-lavender)">${m.lip} g</b><div class="nu-sub">lip.</div></div>
      </div>
            <div class="nu-coef">
        <span>🎯 Adaptée à ton objectif</span>
        <b>${ecart === 0 ? 'quantités standard' : (ecart > 0 ? '+' : '') + ecart + ' %'}</b>
      </div>
      <div class="nu-title">Ingrédients</div>
      <div style="margin-bottom:14px">
        ${r.ingredients.map(ing => {
          const a = ALIMENTS_DB[ing.ref];
          return a ? `
            <div class="nu-row" style="padding:7px 0">
              <span class="ic" style="font-size:1.1rem">${a.emoji}</span>
              <div class="tx"><b style="font-weight:600">${this._esc(a.nom)}</b></div>
              <span style="font-size:.8rem;font-weight:700;color:var(--fd-indigo)">
                ${ing.qte} ${a.unite}</span>
            </div>` : '';
        }).join('')}
      </div>

      <div class="nu-title">Préparation</div>
      ${r.etapes.map((e, i) => `
        <div class="nu-step"><i>${i + 1}</i><div>${this._esc(e)}</div></div>`).join('')}
      ${r.astuce ? `
        <div class="nu-sub" style="margin:6px 0 14px">💡 ${this._esc(r.astuce)}</div>` : ''}

      <div style="display:grid;gap:8px">
      <button type="button" class="nu-btn2" style="margin-bottom:8px;width:100%"
        onclick="Nutrition.toggleFavori('${r.id}')">
        ${this.estFavori(r.id) ? '⭐ Retirer des favoris' : '☆ Ajouter aux favoris'}</button>
        <button type="button" class="nu-btn" onclick="Nutrition._loggerRecette('${r.id}')">
          🍽️ Je l'ai mangé</button>
        <button type="button" class="nu-btn2" onclick="Nutrition._ajouterEtVoir('${r.id}')">
          🛒 Ajouter aux courses (2 portions)</button>
      </div>`);
  },

  _ajouterEtVoir(id) {
    this._ajouterSemaine(id, 2);
    this._fermerModal();
    if (this._onglet === 'courses') this._rendreOnglet();
  },

  _loggerRecette(id) {
    const r = RECETTES_DB.find(x => x.id === id);
    if (!r) return;
    this._ajouterEntreeJournal({
      id: Date.now().toString(), ref: r.id, nom: r.nom, emoji: r.emoji,
      unite: 'portion', qte: 1,
      moment: r.moment === 'matin' || r.moment === 'dejeuner'
        || r.moment === 'diner' || r.moment === 'collation'
        || r.moment === 'post_seance' ? r.moment : this._momentAuto(),
      ...this._macrosRecette(this._recetteAjustee(r)),
      date: Utils.aujourd_hui(), heure: this._heure()
    });
    try { Gamification.ajouterXP(10, 'recette_log'); } catch(e) {}
    this._fermerModal();
    Utils.toast(`✅ ${r.nom} ajouté`, 'success', 1600);
    Utils.vibrerSuccess();
    this._onglet = 'aujourdhui';
    this._refresh();
  },

  // ════════════════════════════════════════════════════════
  // VUE : COURSES (LECLERC)
  // ════════════════════════════════════════════════════════
  _vueCourses(c) {
    const mode = this._modeSemaine || this._styleConseille();
    const modes = [
      { id:'equilibre', label:'⚖️ Équilibré' },
      { id:'masse',     label:'💪 Masse'     },
      { id:'veggie',    label:'🌱 Végé'      },
      { id:'budget',    label:'💶 Budget'    }
    ];

    const semaine = this._getSemaine()
      .map(s => ({ ...s, r: RECETTES_DB.find(x => x.id === s.id) }))
      .filter(s => s.r);
    const exclues = semaine.filter(s =>
      typeof this.recetteExclue === 'function' && this.recetteExclue(s.r));
    const generateur = `
      <div class="nu-gen">
        <div class="nu-title">✨ Ma semaine en 1 clic</div>
        <div class="nu-chips" style="margin-bottom:12px">
          ${modes.map(m => `
            <button type="button" class="nu-chip ${mode === m.id ? 'on' : ''}"
                    onclick="Nutrition._setModeSemaine('${m.id}')">${m.label}</button>`).join('')}
        </div>
        <button type="button" class="nu-btn" onclick="Nutrition._genererSemaine()">
          ✨ Prépare ma semaine</button>
      </div>`;

    if (!semaine.length) {
      c.innerHTML = generateur + `
        <div class="nu-card nu-empty">
          <div style="font-size:2.2rem;margin-bottom:6px">🛒</div>
          Ou ajoute tes recettes une par une depuis l'onglet Recettes.
          <button type="button" class="nu-btn2" style="margin-top:14px"
                  onclick="Nutrition._changerOnglet('recettes')">
            🍽️ Voir les recettes</button>
        </div>`;
      return;
    }

    const tous    = this.genererListeCourses(true);
    const stock   = this._getStock();
    const liste   = tous.filter(i => !stock.includes(i.ref));
    const chezMoi = tous.filter(i =>  stock.includes(i.ref));
    const coches  = this._getCoches();
    const faits   = liste.filter(i => coches.includes(i.ref)).length;
    const obj     = this.getObjectifs();
    const kcalJour = Math.round(semaine.reduce(
      (a, s) => a + this._macrosRecette(this._recetteAjustee(s.r), s.portions).cal, 0) / 7);
    const ecart = kcalJour - obj.calories;
   const prix = this._getPrix();
    let total = 0, sansPrix = 0;
    liste.forEach(i => {
      const c = this._coutArticle(i, prix);
      if (c === null) sansPrix++; else total += c;
    }); 

    c.innerHTML = generateur + `
      <div class="nu-card">
        <div class="nu-title">Ma semaine</div>
        ${exclues.length ? `
          <div class="nu-sub" style="margin-bottom:10px;color:var(--fd-coral)">
            🚫 ${exclues.length} recette${exclues.length > 1 ? 's contiennent' : ' contient'}
            un ingrédient exclu.
            <button type="button" class="nu-link" style="padding:0;margin-left:6px"
                    onclick="Nutrition._remplacerToutesExclues()">Tout remplacer</button>
          </div>` : ''}
        ${semaine.map(s => `
          <div class="nu-row">
            <span class="ic">${s.r.emoji}</span>
            <div class="tx"><b style="cursor:pointer"
                 onclick="Nutrition._voirRecette('${s.id}')">${exclues.includes(s) ? '🚫 ' : ''}${this._esc(s.r.nom)}</b></div>
            ${exclues.includes(s) ? `<button type="button" class="nu-link" style="padding:0 6px"
                    onclick="Nutrition._remplacerUne('${s.id}')">Remplacer</button>` : ''}
            <button type="button" class="nu-pm" onclick="Nutrition._changerPortions('${s.id}',-1)">−</button>
            <b style="min-width:20px;text-align:center">${s.portions}</b>
            <button type="button" class="nu-pm" onclick="Nutrition._changerPortions('${s.id}',1)">+</button>
            <button type="button" class="nu-x" aria-label="Retirer"
                    onclick="Nutrition._retirerSemaine('${s.id}')">✕</button>
          </div>`).join('')}
        <div class="nu-sub" style="margin-top:8px">
          Le chiffre = nombre de portions.<br>
          ≈ <b>${kcalJour} kcal/jour</b> (objectif ${obj.calories} ·
          ${ecart >= 0 ? '+' : ''}${ecart})</div>
      </div>

      <div class="nu-card">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="nu-title" style="margin:0">🛒 À acheter chez Leclerc</div>
          <div class="nu-sub" style="margin:0">${faits}/${liste.length}</div>
        </div>
        <div class="nu-bar" style="margin-top:8px">
          <i style="width:${liste.length ? Math.round(faits / liste.length * 100) : 100}%;background:var(--fd-mint)"></i></div>
                  <div class="nu-budget">
          <div>
            <div class="nu-sub" style="margin:0">Budget de la semaine</div>
            <b style="font-size:1.2rem;color:var(--fd-lemon)">${this._fmtEuro(total)}</b>
          </div>
          <div style="text-align:right">
            <div class="nu-sub" style="margin:0">≈ ${this._fmtEuro(total / 7)} / jour</div>
            ${sansPrix ? `<div class="nu-sub" style="margin:0;color:var(--fd-coral)">
              ${sansPrix} article${sansPrix > 1 ? 's' : ''} sans prix</div>` : ''}
          </div>
        </div>

        ${ORDRE_RAYONS.map(ray => {
          const items = liste.filter(i => i.rayon === ray);
          if (!items.length) return '';
          return `
            <div class="nu-rayon">${ray}</div>
            ${items.map(i => {
              const on = coches.includes(i.ref);
              return `
                <div class="nu-row" style="cursor:pointer;padding:9px 0"
                     onclick="Nutrition._toggleCoche('${i.ref}')">
                  <div class="nu-check ${on ? 'on' : ''}">${on ? '✓' : ''}</div>
                  <div class="tx" style="${on ? 'opacity:.4;text-decoration:line-through' : ''}">
                    <b style="font-weight:600">${i.emoji} ${this._esc(i.nom)}</b></div>
                  <span style="font-size:.78rem;font-weight:700;color:var(--fd-indigo);
                               ${on ? 'opacity:.4' : ''}">${i.label}</span>
                  <input class="nu-prix" type="number" inputmode="decimal" min="0" step="0.01"
                         placeholder="${this._unitePrix(i.ref)}"
                         value="${prix[i.ref] ?? ''}"
                         onclick="event.stopPropagation()"
                         onchange="Nutrition._setPrix('${i.ref}', this.value)"/>
                  <button type="button" class="nu-home" title="Je l'ai déjà"
                          aria-label="Déjà chez moi"
                          onclick="event.stopPropagation();Nutrition._toggleStock('${i.ref}')">🏠</button>
                </div>`;
            }).join('')}`;
        }).join('')}

        ${!liste.length ? '<div class="nu-empty">Tout est déjà chez toi 🎉</div>' : ''}
        <div class="nu-sub" style="margin-top:12px">
          🏠 = je l'ai déjà (huile, riz, sauce soja…). L'article quitte la liste.</div>
      </div>

      ${chezMoi.length ? `
        <div class="nu-card">
          <div class="nu-title">🏠 Déjà chez moi (${chezMoi.length})</div>
          ${chezMoi.map(i => `
            <div class="nu-row" style="padding:8px 0">
              <span class="ic" style="font-size:1.1rem">${i.emoji}</span>
              <div class="tx"><b style="font-weight:600">${this._esc(i.nom)}</b></div>
              <button type="button" class="nu-link" style="padding:0"
                      onclick="Nutrition._toggleStock('${i.ref}')">Remettre</button>
            </div>`).join('')}
        </div>` : ''}

      <div style="display:grid;gap:8px">
        <button type="button" class="nu-btn" onclick="Nutrition._copierCourses()">
          📋 Copier la liste</button>
        <button type="button" class="nu-btn2" onclick="Nutrition._ouvrirLeclerc()">
          🔗 Ouvrir Leclerc</button>
        <button type="button" class="nu-btn2" style="color:var(--fd-coral)"
                onclick="Nutrition._viderSemaine()">🗑️ Tout vider</button>
      </div>`;
  },

  // ════════════════════════════════════════════════════════
  // VUE : OBJECTIFS
  // ════════════════════════════════════════════════════════
  _vueObjectifs(c) {
    const obj   = this.getObjectifs();
    const p     = this._getProfil();
    const auto  = this._calculerObjectifsAuto(p);
    const perso = !!Utils.storage.get(this.CLE_OBJECTIFS, null);
    const champs = [
      { id:'calories',  label:'🔥 Calories (kcal)', val: obj.calories  },
      { id:'proteines', label:'💪 Protéines (g)',   val: obj.proteines },
      { id:'glucides',  label:'⚡ Glucides (g)',    val: obj.glucides  },
      { id:'lipides',   label:'🥑 Lipides (g)',     val: obj.lipides   },
      { id:'eau',       label:'💧 Eau (L)',         val: obj.eau       }
    ];
    c.innerHTML = `
      <div class="nu-card">
        <div class="nu-title">Tes objectifs ·
          ${perso ? 'personnalisés' : 'automatiques'}</div>
        ${champs.map(f => `
          <div class="nu-row">
            <label for="obj-${f.id}" class="tx"><b>${f.label}</b></label>
            <input id="obj-${f.id}" class="nu-in" type="number" min="0"
                   step="${f.id === 'eau' ? '0.1' : '1'}" value="${f.val}"
                   style="width:100px;text-align:center"/>
          </div>`).join('')}
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px">
          <button type="button" class="nu-btn2" onclick="Nutrition._resetObjectifs()">
            🔄 Auto</button>
          <button type="button" class="nu-btn" style="padding:12px"
                  onclick="Nutrition._sauvegarderObjectifs()">💾 Sauvegarder</button>
        </div>
      </div>
      <div class="nu-sub" style="padding:0 4px">
        Calcul automatique : ${p.poids} kg · ${p.taille} cm · ${p.age} ans ·
        objectif ${this._esc(p.objectif)} (formule Mifflin-St Jeor,
        dépense estimée ${auto.tdee} kcal).</div>`;
  },

  _sauvegarderObjectifs() {
    const auto = this._calculerObjectifsAuto(this._getProfil());
    const num = (id, def, f) => {
      const raw = document.getElementById(id)?.value;
      const v = f ? parseFloat(raw) : parseInt(raw);
      return isNaN(v) || v <= 0 ? def : v;
    };
    Utils.storage.set(this.CLE_OBJECTIFS, {
      calories:  num('obj-calories',  auto.calories),
      proteines: num('obj-proteines', auto.proteines),
      glucides:  num('obj-glucides',  auto.glucides),
      lipides:   num('obj-lipides',   auto.lipides),
      eau:       num('obj-eau',       auto.eau, true)
    });
    this._invaliderCache();
    Utils.toast('✅ Objectifs sauvegardés', 'success');
    Utils.vibrerSuccess();
    this._rendreOnglet();
  },

  _resetObjectifs() {
    Utils.storage.remove(this.CLE_OBJECTIFS);
    this._invaliderCache();
    Utils.toast('🔄 Objectifs automatiques', 'success');
    this._rendreOnglet();
  }
};

// ════════════════════════════════════════════════════════════
// EXPOSITION GLOBALE
// ════════════════════════════════════════════════════════════
window.Nutrition   = Nutrition;

console.log(`✅ Nutrition v7.0 — ${Object.keys(ALIMENTS_DB).length} aliments · ${RECETTES_DB.length} recettes`);
