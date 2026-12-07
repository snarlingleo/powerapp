/* PowerApp — MusclePicker : silhouettes SVG interactives (Face / Dos) */
'use strict';

const MusclePicker = (() => {

  const MUSCLES = [
    { n:'Abdominaux',      c:'#f9ef77' }, { n:'Pectoraux',  c:'#4b4bf9' },
    { n:'Deltoïdes',       c:'#bfa1ff' }, { n:'Biceps',     c:'#8bf0bb' },
    { n:'Avant-bras',      c:'#8bf0bb' }, { n:'Triceps',    c:'#ff8d96' },
    { n:'Grand Dorsal',    c:'#4b6bff' }, { n:'Trapèzes',   c:'#8bf0bb' },
    { n:'Quadriceps',      c:'#00cfff' }, { n:'Ischio-jambiers', c:'#ffa500' },
    { n:'Fessiers',        c:'#ff2d9b' }, { n:'Mollets',    c:'#00e5ff' },
    { n:'Lombaires',       c:'#7b00ff' }, { n:'Obliques',   c:'#e6dc5a' },
    { n:'Adducteurs',      c:'#0066ff' }
  ];
  const COLOR = Object.fromEntries(MUSCLES.map(m => [m.n, m.c]));

  const PRESETS = {
    'Push':      ['Pectoraux','Deltoïdes','Triceps'],
    'Pull':      ['Grand Dorsal','Trapèzes','Biceps','Avant-bras'],
    'Legs':      ['Quadriceps','Ischio-jambiers','Fessiers','Mollets'],
    'Full body': MUSCLES.map(m => m.n)
  };

  const BASE = 'M100 9 C87 9 82 17 82 30 L84 44 Q87 51 93 54 L107 54 Q113 51 116 44 L118 30 C118 17 113 9 100 9Z M92 52 L91 64 Q84 67 73 71 Q60 73 52 83 Q45 94 43 110 L38 139 Q31 151 28 167 L21 192 L17 206 Q14 210 13 217 L10 229 Q9 234 12 234 L17 222 L15 237 Q15 242 18 239 L22 225 L20 241 Q21 245 24 240 L27 227 L27 236 Q28 241 31 234 L35 217 L34 204 L43 181 Q50 170 52 152 L58 127 L65 111 Q65 137 70 156 L75 178 Q69 193 68 210 L65 237 Q62 258 66 278 L69 292 Q64 310 68 331 L73 358 L76 391 L73 408 Q66 413 65 422 Q65 427 76 429 L91 428 Q95 425 93 418 L89 403 L90 381 L94 352 L96 321 L93 295 L97 270 L100 236 L103 270 L107 295 L104 321 L106 352 L110 381 L111 403 L107 418 Q105 425 109 428 L124 429 Q135 427 135 422 Q134 413 127 408 L124 391 L127 358 L132 331 Q136 310 131 292 L134 278 Q138 258 135 237 L132 210 Q131 193 125 178 L130 156 Q135 137 135 111 L142 127 L148 152 Q150 170 157 181 L166 204 L165 217 L169 234 Q172 241 173 236 L173 227 L176 240 Q179 245 180 241 L178 225 L182 239 Q185 242 185 237 L183 222 L188 234 Q191 234 190 229 L187 217 Q186 210 183 206 L179 192 L172 167 Q169 151 162 139 L157 110 Q155 94 148 83 Q140 73 127 71 Q116 67 109 64 L108 52 Q100 57 92 52Z';

  const FRONT = {
    'Pectoraux':  'M97 77 Q85 72 71 79 L64 92 L67 108 Q80 119 97 112Z M103 77 Q115 72 129 79 L136 92 L133 108 Q120 119 103 112Z',
    'Deltoïdes':  'M67 78 Q54 79 49 96 L46 114 Q56 116 62 103 L66 91 L72 79Z M133 78 Q146 79 151 96 L154 114 Q144 116 138 103 L134 91 L128 79Z',
    'Biceps':     'M47 116 Q55 117 60 108 L56 130 Q53 146 45 152 L39 147 Q42 129 47 116Z M153 116 Q145 117 140 108 L144 130 Q147 146 155 152 L161 147 Q158 129 153 116Z',
    'Avant-bras': 'M38 151 Q43 156 50 153 Q48 174 40 187 L33 202 L23 200 L29 178Z M162 151 Q157 156 150 153 Q152 174 160 187 L167 202 L177 200 L171 178Z',
    'Abdominaux': 'M84 118 Q90 115 97 118 L97 134 L84 133Z M103 118 Q110 115 116 118 L116 133 L103 134Z M84 137 L97 138 L97 154 L85 153Z M103 138 L116 137 L115 153 L103 154Z M86 157 L97 158 L97 174 Q91 173 88 169Z M103 158 L114 157 L112 169 Q109 173 103 174Z',
    'Obliques':   'M69 117 L80 122 L81 150 L85 172 L78 168 L73 151Z M131 117 L120 122 L119 150 L115 172 L122 168 L127 151Z',
    'Quadriceps': 'M76 190 Q84 186 89 197 L85 227 L90 257 Q91 275 85 284 L75 283 Q67 269 68 248 L71 214Z M124 190 Q116 186 111 197 L115 227 L110 257 Q109 275 115 284 L125 283 Q133 269 132 248 L129 214Z',
    'Adducteurs': 'M89 186 L98 200 L97 229 L93 263 L88 233 L91 208Z M111 186 L102 200 L103 229 L107 263 L112 233 L109 208Z',
    'Mollets':    'M73 300 Q82 295 89 302 L90 322 L86 350 L84 385 L79 385 L75 351 Q69 320 73 300Z M127 300 Q118 295 111 302 L110 322 L114 350 L116 385 L121 385 L125 351 Q131 320 127 300Z'
  };

  const BACK = {
    'Trapèzes':        'M93 61 L97 63 L98 126 L87 109 L76 89 L67 79 L81 74 L91 68Z M107 61 L103 63 L102 126 L113 109 L124 89 L133 79 L119 74 L109 68Z',
    'Deltoïdes':       'M65 79 Q53 82 49 97 L46 114 Q56 113 63 104 L70 91 L73 84Z M135 79 Q147 82 151 97 L154 114 Q144 113 137 104 L130 91 L127 84Z',
    'Triceps':         'M47 116 Q55 114 61 108 L56 130 Q53 145 46 152 L39 147 Q41 129 47 116Z M153 116 Q145 114 139 108 L144 130 Q147 145 154 152 L161 147 Q159 129 153 116Z',
    'Grand Dorsal':    'M68 98 L84 108 L96 132 L94 158 L86 172 L76 162 L71 139Z M132 98 L116 108 L104 132 L106 158 L114 172 L124 162 L129 139Z',
    'Avant-bras':      FRONT['Avant-bras'],
    'Lombaires':       'M96 144 L97 174 L98 186 L81 183 L85 173 L92 158Z M104 144 L103 174 L102 186 L119 183 L115 173 L108 158Z',
    'Fessiers':        'M78 187 Q87 182 97 190 L97 212 Q96 226 85 229 Q74 230 70 220 L72 204Z M122 187 Q113 182 103 190 L103 212 Q104 226 115 229 Q126 230 130 220 L128 204Z',
    'Ischio-jambiers': 'M70 230 Q80 237 94 229 L92 256 L88 281 Q81 287 74 282 Q66 265 68 247Z M130 230 Q120 237 106 229 L108 256 L112 281 Q119 287 126 282 Q134 265 132 247Z',
    'Mollets':         'M73 298 Q80 294 88 300 L91 321 Q89 337 85 351 L81 371 L77 353 Q70 337 70 321Z M127 298 Q120 294 112 300 L109 321 Q111 337 115 351 L119 371 L123 353 Q130 337 130 321Z'
  };

  let _uid = 0;

  // ── CSS (injecté une seule fois, couleurs liées au thème) ──
  function _css() {
    if (document.getElementById('mp-css')) return;
    const s = document.createElement('style');
    s.id = 'mp-css';
    s.textContent = `
      .mp{text-align:center}
      .mp-switch{display:flex;width:188px;margin:0 auto 12px;padding:4px;
        border:1px solid rgba(0,100,255,.2);border-radius:10px;background:rgba(0,20,60,.4)}
      .mp-switch button{flex:1;min-height:38px;border:0;border-radius:6px;background:none;
        color:var(--text-muted);font-weight:700;font-size:.8rem}
      .mp-switch button[aria-pressed="true"]{background:var(--t1,#00cfff);color:#020610}
      .mp-figs{display:flex;justify-content:center;gap:8px}
      .mp-fig{width:100%;max-width:258px;margin:0}
      .mp-fig[hidden]{display:none}
      .mp-fig figcaption{display:none;font-family:'Orbitron',monospace;font-size:9px;
        letter-spacing:3px;color:var(--text-muted);margin-bottom:8px}
      .mp-svg{display:block;width:100%;height:auto;overflow:visible}
      .mp-base{fill:#0c1b2b;stroke:rgba(0,207,255,.25);stroke-width:.85;stroke-linejoin:round}
      .mp-m{cursor:pointer;outline:none}
      .mp-m path{fill:var(--mc);fill-opacity:.16;stroke:var(--mc);stroke-opacity:.35;
        stroke-width:.75;stroke-linejoin:round;transition:fill-opacity .2s,filter .2s}
      .mp-m[aria-pressed="true"] path{fill-opacity:.82;stroke-opacity:.95;
        filter:drop-shadow(0 0 2px var(--mc))}
      .mp-m:hover path{fill-opacity:.55}
      .mp-m:focus-visible path{stroke:#f9ef77;stroke-width:2.5;stroke-opacity:1}
      .mp-head{display:flex;justify-content:space-between;align-items:center;
        margin:14px 0 10px;padding-top:12px;border-top:1px solid rgba(0,100,255,.15)}
      .mp-count{font-size:.85rem;font-weight:700;color:var(--text-muted)}
      .mp-clear{background:none;border:0;color:var(--t1,#00cfff);font-size:.8rem;
        text-decoration:underline;min-height:36px}
      .mp-tags{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:30px}
      .mp-tag{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:5px 10px;
        border-radius:24px;border:1px solid var(--tc);background:rgba(0,20,60,.4);
        font-size:.75rem;font-weight:700;color:#fff}
      .mp-dot{width:7px;height:7px;border-radius:50%;background:var(--tc)}
      .mp-presets{display:flex;gap:6px;margin-top:14px}
      .mp-presets button{flex:1;min-height:40px;border-radius:24px;font-size:.78rem;font-weight:700;
        border:1px solid rgba(0,100,255,.2);background:rgba(0,20,60,.4);color:#fff}
      .mp-presets button[aria-pressed="true"]{border-color:var(--t1,#00cfff)}
      @media(min-width:700px){
        .mp-switch{display:none}
        .mp-fig[hidden]{display:block}
        .mp-fig{max-width:214px}
        .mp-fig figcaption{display:block}
      }
      @media(prefers-reduced-motion:reduce){.mp *{transition:none!important}}
    `;
    document.head.appendChild(s);
  }

  function _fig(id, label, view, data, uid) {
    const groups = Object.entries(data).map(([nom, d]) => `
      <g class="mp-m" data-m="${nom}" style="--mc:${COLOR[nom]}"
         role="button" tabindex="0" aria-label="${nom}" aria-pressed="false">
        <title>${nom}</title><path d="${d}"/>
      </g>`).join('');
    return `
      <figure class="mp-fig" id="${id}" ${view === 'back' ? 'hidden' : ''}>
        <figcaption>${label}</figcaption>
        <svg class="mp-svg" viewBox="0 0 200 440" role="group" aria-label="Muscles ${label.toLowerCase()}">
          <path class="mp-base" d="${BASE}"/>
          ${groups}
        </svg>
      </figure>`;
  }

  /**
   * MusclePicker.mount(container, { initial:[], onChange(names){} })
   * Retourne { getSelection(), setSelection(array), destroy() }
   */
  function mount(container, opts = {}) {
    if (!container) return null;
    _css();
    const uid = 'mp' + (++_uid);
    let selected = new Set((opts.initial || []).filter(n => COLOR[n]));
    let view = 'front';
    const wide = window.matchMedia('(min-width:700px)');

    container.innerHTML = `
      <div class="mp" id="${uid}">
        <div class="mp-switch" role="group" aria-label="Vue de la silhouette">
          <button type="button" data-view="front" aria-pressed="true">Face</button>
          <button type="button" data-view="back"  aria-pressed="false">Dos</button>
        </div>
        <div class="mp-figs">
          ${_fig(uid + '-f', 'FACE', 'front', FRONT, uid)}
          ${_fig(uid + '-b', 'DOS',  'back',  BACK,  uid)}
        </div>
        <div class="mp-head">
          <div class="mp-count" aria-live="polite"></div>
          <button type="button" class="mp-clear">Tout effacer</button>
        </div>
        <div class="mp-tags"></div>
        <div class="mp-presets" role="group" aria-label="Préréglages">
          ${Object.keys(PRESETS).map(p =>
            `<button type="button" data-preset="${p}" aria-pressed="false">${p}</button>`).join('')}
        </div>
      </div>`;

    const root   = container.querySelector('.mp');
    const tags   = root.querySelector('.mp-tags');
    const count  = root.querySelector('.mp-count');

    const names = () => MUSCLES.filter(m => selected.has(m.n)).map(m => m.n);

    function render() {
      root.querySelectorAll('.mp-m').forEach(g =>
        g.setAttribute('aria-pressed', String(selected.has(g.dataset.m))));
      const sel = names();
      count.textContent = sel.length + (sel.length > 1 ? ' muscles sélectionnés' : ' muscle sélectionné');
      tags.innerHTML = sel.length
        ? sel.map(n => `<button type="button" class="mp-tag" data-rm="${n}"
            style="--tc:${COLOR[n]}" aria-label="Retirer ${n}">
            <span class="mp-dot"></span>${n} ✕</button>`).join('')
        : `<span style="font-size:.78rem;color:var(--text-muted)">Aucun muscle · corps complet</span>`;
      root.querySelectorAll('[data-preset]').forEach(b => {
        const p = PRESETS[b.dataset.preset];
        b.setAttribute('aria-pressed',
          String(p.length === selected.size && p.every(n => selected.has(n))));
      });
      if (typeof opts.onChange === 'function') opts.onChange(sel);
    }

    function renderViews() {
      ['front', 'back'].forEach(v => {
        const f = root.querySelector('#' + uid + (v === 'front' ? '-f' : '-b'));
        f.hidden = !wide.matches && v !== view;
      });
      root.querySelectorAll('[data-view]').forEach(b =>
        b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    }

    const toggle = n => { selected.has(n) ? selected.delete(n) : selected.add(n); render(); };

    root.addEventListener('click', e => {
      const g = e.target.closest('.mp-m');
      if (g) return toggle(g.dataset.m);
      const rm = e.target.closest('[data-rm]');
      if (rm) { selected.delete(rm.dataset.rm); return render(); }
      const pr = e.target.closest('[data-preset]');
      if (pr) { selected = new Set(PRESETS[pr.dataset.preset]); return render(); }
      const vw = e.target.closest('[data-view]');
      if (vw) { view = vw.dataset.view; return renderViews(); }
      if (e.target.closest('.mp-clear')) { selected.clear(); render(); }
    });

    root.addEventListener('keydown', e => {
      const g = e.target.closest('.mp-m');
      if (g && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        toggle(g.dataset.m);
      }
    });

    wide.addEventListener('change', renderViews);
    render();
    renderViews();

    return {
      getSelection: names,
      setSelection(arr) { selected = new Set((arr || []).filter(n => COLOR[n])); render(); },
      destroy() { wide.removeEventListener('change', renderViews); container.innerHTML = ''; }
    };
  }

  return { mount, MUSCLES, PRESETS };
})();

window.MusclePicker = MusclePicker;
