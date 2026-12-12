const ProgrammeMasse = {
  CLE_PROG: 'ft_pm_programme',
  CLE_LOG:  'ft_pm_log',
  _jour: 1,
  _sem:  1,

  getProg() { return Utils.storage.get(this.CLE_PROG, null); },
  getLog()  { return Utils.storage.get(this.CLE_LOG, {}); },
  _esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  },

  render(c) {
    if (!c) c = document.getElementById('page-programme-masse');
    if (!c) return;
    const p = this.getProg();
    if (!p) {
      c.innerHTML = `
        <div class="card" style="text-align:center">
          <div style="font-size:2.2rem">📋</div>
          <div class="section-title" style="border:none;padding:0">Aucun programme</div>
          <p style="color:var(--text-muted);font-size:.9rem;margin:8px 0 14px">
            Importe ton programme au format JSON.
            Les données restent sur cet appareil.</p>
          <button class="btn-primary btn-full" onclick="ProgrammeMasse.importer()">
            📥 Importer le programme</button>
        </div>`;
      return;
    }

    const jour = p.jours.find(j => j.id === this._jour) || p.jours[0];
    const nbSem = p.semaines || 8;
    const log = this.getLog();
    const exos = jour.exos || [];
    const faits = exos.filter(e => (log[e.id]?.['s' + this._sem]?.reps)).length;
    const pct = exos.length ? Math.round(faits / exos.length * 100) : 0;
    const totalSeries = exos.reduce((a, e) => a + (e.series || 0), 0);

    c.innerHTML = `
      <div class="card mb-md">
        <div class="card-label">${this._esc(p.nom)}</div>
        <div class="flex justify-between items-center">
          <div style="font-weight:800;font-size:1.05rem">
            ${this._esc(jour.titre)}</div>
          <select class="input" style="width:auto;padding:6px 10px"
                  onchange="ProgrammeMasse._setSem(this.value)">
            ${Array.from({length: nbSem}, (_, i) => `
              <option value="${i + 1}" ${i + 1 === this._sem ? 'selected' : ''}>
                Semaine ${i + 1}</option>`).join('')}
          </select>
        </div>
        <div style="margin:10px 0 6px" class="progress-bar">
          <div class="progress-fill" style="width:${pct}%"></div></div>
        <div style="font-size:.8rem;color:var(--text-muted)">
          ${faits}/${exos.length} exercices saisis · ${totalSeries} séries</div>
      </div>

      <div class="tabs-container">
        ${p.jours.map(j => `
          <button class="tab-btn ${j.id === this._jour ? 'active' : ''}"
                  onclick="ProgrammeMasse._setJour(${j.id})">J${j.id}</button>`).join('')}
      </div>

      ${exos.length ? exos.map((e, i) => this._carte(e, i + 1, log)).join('') : `
        <div class="card" style="text-align:center">
          😴 Repos complet. Mobilité douce et sommeil.</div>`}

      <div class="flex gap-sm mt-md">
        <button class="btn-secondary flex-1" onclick="ProgrammeMasse.importer()">📥 Importer</button>
        <button class="btn-secondary flex-1" onclick="ProgrammeMasse.exporter()">📤 Exporter le carnet</button>
      </div>`;
  },

  _carte(e, n, log) {
    const d = (log[e.id] || {})['s' + this._sem] || {};
    const max = Array.isArray(e.reps) ? e.reps[1] : null;
    const pret = max && d.reps >= max && d.charge;
    const gene = d.confort && d.confort <= 4;
    const repsTxt = Array.isArray(e.reps) ? e.reps.join(' – ') : (e.reps || '—');
    return `
      <div class="card mb-md">
        <div class="flex justify-between items-center mb-sm">
          <span class="chip chip-indigo">#${n}</span>
          <span style="font-size:.8rem;color:var(--text-muted)">
            ⏱ ${this._esc(e.repos || '—')} · ${this._esc(e.rir || '')}</span>
        </div>
        <div style="font-weight:700;font-size:1rem;line-height:1.3">
          ${this._esc(e.nom)}</div>
        <div style="color:var(--cb1);font-weight:700;margin:4px 0 8px">
          ${e.series} × ${repsTxt}</div>

        ${e.note ? `
          <details style="margin-bottom:10px">
            <summary style="font-size:.85rem;color:var(--text-muted);cursor:pointer">
              Consignes techniques</summary>
            <div style="font-size:.85rem;color:var(--text-secondary);
                        padding:8px 0 0 10px;border-left:2px solid var(--cb1)">
              ${this._esc(e.note)}</div>
          </details>` : ''}

        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
          ${this._champ(e.id, 'charge', 'Charge (kg)', d.charge, '0.5')}
          ${this._champ(e.id, 'reps', 'Reps', d.reps, '1')}
          ${this._champ(e.id, 'confort', 'Confort /10', d.confort, '1', 1, 10)}
        </div>

        ${pret ? `<div class="chip chip-mint" style="margin-top:10px">
          ✅ Haut de fourchette atteint : essaie +2,5 kg la semaine suivante</div>` : ''}
        ${gene ? `<div class="chip chip-coral" style="margin-top:10px">
          ⚠️ Confort faible : réduis la charge ou parles-en à ton kiné</div>` : ''}
      </div>`;
  },

  _champ(id, champ, label, val, step, min = 0, max = 999) {
    return `
      <label>
        <div class="input-label">${label}</div>
        <input class="input" type="number" inputmode="decimal"
               min="${min}" max="${max}" step="${step}"
               value="${val ?? ''}" style="font-size:16px"
               onchange="ProgrammeMasse._save('${id}','${champ}',this.value)">
      </label>`;
  },

  _save(id, champ, v) {
    const log = this.getLog();
    const k = 's' + this._sem;
    log[id] = log[id] || {};
    log[id][k] = log[id][k] || {};
    if (v === '') delete log[id][k][champ];
    else log[id][k][champ] = parseFloat(v);
    Utils.storage.set(this.CLE_LOG, log);
    this.render();
  },

  _setJour(j) { this._jour = j; this.render(); },
  _setSem(s)  { this._sem = parseInt(s, 10); this.render(); },

  importer() {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = '.json';
    input.onchange = async ev => {
      try {
        const txt = await ev.target.files[0].text();
        const p = JSON.parse(txt);
        if (!p.jours || !Array.isArray(p.jours)) throw new Error('format');
        Utils.storage.set(this.CLE_PROG, p);
        Utils.toast('✅ Programme importé', 'success', 2000);
        this.render();
      } catch (e) { Utils.toast('❌ Fichier invalide', 'error'); }
    };
    input.click();
  },

  exporter() {
    const blob = new Blob([JSON.stringify(this.getLog(), null, 2)],
      { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'carnet-suivi.json';
    a.click();
    URL.revokeObjectURL(a.href);
  }
};
window.ProgrammeMasse = ProgrammeMasse;
