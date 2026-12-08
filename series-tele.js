// Carte "Series" du tableau Tablette (maquette A : les affiches) - donnees Trakt
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const quand = d => {
  const j = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(new Date().setHours(0,0,0,0))) / 864e5);
  if (j === 0) return "Aujourd'hui";
  if (j === 1) return 'Demain';
  return d.toLocaleDateString('fr-FR', {weekday:'long', day:'numeric', month:'long'});
};
class SeriesTele extends HTMLElement {
  setConfig(c) { this._entity = c.entity || 'sensor.trakt_upcoming_shows'; this._retour = c.retour || '/lovelace'; }
  getCardSize() { return 8; }
  set hass(h) {
    const s = h.states[this._entity];
    const cle = JSON.stringify([s && s.attributes.data, !!s, new Date().toDateString()]);
    if (cle === this._cle) return;
    this._cle = cle;
    if (!this.shadowRoot) this.attachShadow({mode:'open'});
    const liste = ((s && s.attributes.data) || []).filter(e => e.airdate)
      .map(e => ({...e, d: new Date(e.airdate)}));
    const jour = liste.filter(e => quand(e.d) === "Aujourd'hui");
    const vide = !s ? 'Trakt ne répond pas encore.' : 'Aucun épisode prévu dans les 30 prochains jours.';
    this.shadowRoot.innerHTML = `<style>
      :host{display:block;min-height:100vh;box-sizing:border-box;padding:24px;background:#08131f;color:#f2f7fa;font-family:var(--primary-font-family,sans-serif)}
      header{display:flex;align-items:center;gap:16px;margin-bottom:20px}h1{margin:0;font-size:28px}
      button{background:rgba(20,36,53,.84);color:inherit;border:1px solid rgba(177,211,228,.11);border-radius:14px;padding:10px 18px;font:inherit}
      .soir{background:#78d9bd;color:#08131f;border-radius:16px;padding:14px 18px;margin-bottom:20px;font-size:18px}
      .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px}
      .c{background:rgba(20,36,53,.84);border:1px solid rgba(177,211,228,.11);border-radius:22px;overflow:hidden}
      img,.x{width:100%;aspect-ratio:2/3;object-fit:cover;display:block;background:#112033}
      .t{padding:10px 14px 14px}.t b{display:block;font-size:17px}.t span{color:#91a7b8;font-size:14px}.t em{display:block;color:#78d9bd;font-style:normal;margin-top:4px}
    </style>
    <header><button>← Accueil</button><h1>Nos séries</h1></header>
    ${jour.length ? `<div class="soir">Nouvel épisode aujourd'hui : ${jour.map(e => esc(e.title)).join(', ')}</div>` : ''}
    ${liste.length ? `<div class="g">${liste.map(e => `<div class="c">${e.poster ? `<img src="${esc(e.poster)}" alt="">` : '<div class="x"></div>'}<div class="t"><b>${esc(e.title)}</b><span>${esc(e.number)}</span><em>${esc(quand(e.d))}</em></div></div>`).join('')}</div>` : `<p>${vide}</p>`}`;
    this.shadowRoot.querySelector('button').onclick = () => {
      history.pushState(null, '', this._retour);
      window.dispatchEvent(new CustomEvent('location-changed'));
    };
  }
}
if (!customElements.get('series-tele')) customElements.define('series-tele', SeriesTele);
