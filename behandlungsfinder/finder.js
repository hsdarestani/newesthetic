import { activeCategories, activeTreatments, campaignEntry, treatments } from './catalog.js';

const available = activeCategories();
const state = { ...campaignEntry(new URLSearchParams(location.search), available), view: 'frau', treatment: null };
const images = {
  'face-frau': 'Frontalporträt einer Frau zur Auswahl der Gesichtsbereiche',
  'face-mann': 'Frontalporträt eines Mannes zur Auswahl der Gesichtsbereiche',
  body: 'Vorderansicht des Körpers in heller Sportkleidung',
  wellness: 'Illustrative Aufnahme eines Behandlungsraums mit Infusionsständer',
};
const figure = document.querySelector('#figure');
const portrait = document.querySelector('#portrait');
const nav = document.querySelector('#categories');
const pins = document.querySelector('#pins');
const flow = document.querySelector('#flow');
const modal = document.querySelector('#modal');
const modalContent = document.querySelector('#modal-content');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const miniature = matchMedia('(max-width: 760px)');
const consentKey = 'aesthetic-finder-statistics';
const regionEvent = 'region_selection';
const treatmentEvent = 'treatment_view';
let statsAllowed = false;
let visitCounted = false;
let booking = null;
let opener = null;

try { statsAllowed = localStorage.getItem(consentKey) === 'yes'; } catch { /* Optional preference */ }

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const command = (action, id, label, extra = '') => `<button type="button" data-action="${action}" data-id="${escape(id)}" ${extra}>${escape(label)}</button>`;
const picker = (action, item, note) => `<li><button type="button" class="choice" data-action="${action}" data-id="${escape(item.id)}"><span>${escape(item.name)}${note ? `<small>${escape(note)}</small>` : ''}</span></button></li>`;

function getSelection() {
  const category = available.find(item => item.id === state.category) || available[0];
  const region = category.regions.find(item => item.id === state.region);
  const concern = region?.concerns.find(item => item.id === state.concern);
  const ids = concern ? activeTreatments(concern.treatments) : [];
  const chosen = ids.includes(state.treatment) ? state.treatment : ids[0];
  return { category, region, concern, ids, chosen };
}

function analytics(event) {
  if (!statsAllowed || (event === 'finder_visit' && visitCounted)) return;
  if (event === 'finder_visit') visitCounted = true;
  fetch('./events', { method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
    body: event, keepalive: true, headers: { 'Content-Type': 'text/plain' },
  }).catch(() => {});
}

function renderNavigation(category) {
  if (!nav.children.length) {
    nav.innerHTML = available.map(item => command('category', item.id, item.name, 'aria-pressed="false"')).join('');
  }
  for (const button of nav.children) button.setAttribute('aria-pressed', String(button.dataset.id === category.id));
}

function renderMap({ category, region, chosen }) {
  const treatment = treatments[chosen];
  const art = treatment?.art || region?.art || category.art;
  const imageId = art === 'face' ? `face-${state.view}` : art;
  const imageURL = treatment?.image || region?.image || category.image || `./assets/${imageId}.webp`;
  const key = `${category.id}:${region?.id || ''}:${imageId}`;
  if (portrait.getAttribute('src') !== imageURL) {
    portrait.classList.remove('swap');
    portrait.src = imageURL;
    portrait.addEventListener('load', () => portrait.classList.add('swap'), { once: true });
  }
  portrait.alt = treatment?.imageAlt || region?.imageAlt || category.imageAlt || images[imageId];
  document.querySelector('#views').hidden = art !== 'face';
  for (const button of document.querySelector('#views').children) button.setAttribute('aria-pressed', String(button.dataset.id === state.view));
  document.querySelector('#figure-category').textContent = category.name;
  const position = region?.pin;
  figure.style.setProperty('--origin-x', `${position?.[0] ?? 50}%`);
  figure.style.setProperty('--origin-y', `${position?.[1] ?? 50}%`);
  figure.dataset.selected = String(Boolean(position));
  if (pins.dataset.key !== key) {
    const matching = category.regions.filter(item => item.pin && (item.art || category.art) === art);
    pins.innerHTML = matching.map(item => {
      const [x, y] = item.pin;
      return `<button type="button" class="pin" style="--x:${x}%;--y:${y}%" data-action="region" data-id="${escape(item.id)}" data-side="${x > 53 ? 'right' : 'left'}" aria-label="${escape(item.name)} im Bild auswählen" aria-pressed="${item === region}"><span class="pin-name" aria-hidden="true">${escape(item.name)}</span></button>`;
    }).join('');
    pins.dataset.key = key;
  }
  document.querySelector('#visual-caption').textContent = region?.name || (pins.children.length ? 'Wählen Sie direkt im Bild.' : 'Wählen Sie ein Thema.');
}

function journey(step) {
  return `<ol class="journey" aria-label="Fortschritt">${['Bereich', 'Anliegen', 'Behandlung'].map((name, index) => {
    if (index < step) return `<li>${command('journey', index, name)}</li>`;
    return `<li${index === step ? ' aria-current="step"' : ''}>${name}</li>`;
  }).join('')}</ol>`;
}

function treatmentMarkup(id) {
  const item = treatments[id];
  return `<article class="treatment">
    <p class="eyebrow">${escape(item.family)}</p>
    <h3 id="treatment-title" tabindex="-1">${escape(item.name)}</h3>
    <p>${escape(item.intro)}</p>
    ${item.price || item.duration ? `<div class="treatment-meta">${item.price ? `<strong>${escape(item.price)}</strong>` : ''}${item.duration ? `<span>${escape(item.duration)}</span>` : ''}</div>` : ''}
    <details><summary>Beratung, Ablauf und Grenzen</summary><p>${escape(item.limits)}</p><p>${escape(item.consultation)}</p>${item.price ? '<p>Preise dienen der Orientierung. Ärztliche Leistungen werden nach der GOÄ abgerechnet.</p>' : ''}</details>
    <div class="treatment-actions">${command('booking', id, 'Termin buchen', 'class="primary"')} <a class="inline-link" href="${escape(item.source)}" rel="noreferrer" target="_blank">Praxisinformationen<span class="visually-hidden"> in neuem Tab öffnen</span></a></div>
  </article>`;
}

function renderFlow({ category, region, concern, ids, chosen }) {
  let content;
  if (concern) {
    const alternatives = ids.filter(id => id !== chosen);
    content = `${journey(2)}<h2 id="flow-title" tabindex="-1">${ids.length > 1 ? 'Ihre Möglichkeiten' : 'Eine mögliche Option'}</h2>
      <p class="flow-intro">${escape(region.name)} · ${escape(concern.name)}</p>${treatmentMarkup(chosen)}
      ${alternatives.length ? `<div class="more"><h3>Weitere Möglichkeit</h3><ul class="option-list">${alternatives.map(id => picker('treatment', { id, name: treatments[id].name })).join('')}</ul></div>` : ''}`;
  } else if (region) {
    content = `${journey(1)}<h2 id="flow-title" tabindex="-1">${escape(region.name)}</h2><p class="flow-intro">Was möchten Sie besprechen?</p><ul class="concern-list">${region.concerns.map(item => picker('concern', item, item.note)).join('')}</ul>`;
  } else {
    const wellness = category.id === 'wohlbefinden';
    content = `${journey(0)}<h2 id="flow-title" tabindex="-1">${wellness ? 'Thema wählen' : 'Bereich wählen'}</h2><ul class="region-list">${category.regions.map(item => picker('region', item)).join('')}</ul><p class="flow-note">Zur Orientierung vor Ihrer persönlichen Beratung.</p>`;
  }
  flow.innerHTML = `<div class="flow-content">${content}</div>`;
}

function render(focus = null) {
  const selection = getSelection();
  renderNavigation(selection.category);
  renderMap(selection);
  if (focus === 'map') return;
  renderFlow(selection);
  if (focus) {
    const heading = document.querySelector(focus === 'treatment' ? '#treatment-title' : '#flow-title');
    heading.focus({ preventScroll: true });
    const box = heading.getBoundingClientRect();
    if (miniature.matches || box.top < 10 || box.bottom > innerHeight - 40) {
      heading.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    }
  }
}

function showDialog(content, trigger) {
  modalContent.innerHTML = `<button type="button" class="close" data-action="close" aria-label="Fenster schließen">×</button>${content}`;
  if (!modal.open) {
    opener = trigger;
    modal.showModal();
  }
  document.querySelector('#modal-title').focus({ preventScroll: true });
}

function renderBooking(trigger) {
  const treatment = treatments[booking.id];
  const head = `<p class="eyebrow">Buchungsvorschau · Demo</p><h2 class="dialog-head" id="modal-title" tabindex="-1">${booking.complete ? 'Test abgeschlossen' : 'Ihr Termin bei A+ Esthetic'}</h2>`;
  const selected = `<div class="book-frame"><span>Vorausgewählt</span><strong>${escape(treatment.name)}</strong></div>`;
  if (booking.complete) {
    showDialog(`${head}${selected}<p class="dialog-text">Sie haben den Buchungsablauf ausprobiert. Es wurde kein Termin angelegt.</p><div class="dialog-actions">${command('close', '', 'Zum Behandlungsfinder', 'class="primary"')}</div>`, trigger);
    return;
  }
  showDialog(`${head}<p class="dialog-text">Dies ist eine Testbuchung. Sie sehen keine echten Termine und geben keine Kontaktdaten ein.</p>${selected}<p class="dialog-text" id="slot-label">Wählen Sie eine Beispielzeit.</p><div class="slot-group" role="group" aria-labelledby="slot-label">${['Vormittag', 'Nachmittag'].map(time => command('slot', time, time, `class="outline" aria-pressed="${booking.time === time}"`)).join('')}</div><div class="dialog-actions">${command('complete', '', 'Testbuchung abschließen', `class="primary"${booking.time ? '' : ' disabled'}`)}</div>`, trigger);
}

function renderPrivacy(trigger, update = '') {
  showDialog(`<p class="eyebrow">Behandlungsfinder</p><h2 class="dialog-head" id="modal-title" tabindex="-1">Datenschutz</h2><p class="dialog-text">Wenn Sie zustimmen, zählen wir Aufrufe, Bereichswahlen, Behandlungsansichten und Klicks auf die Buchung. Gespeichert werden nur Tag, Ereignisart und Anzahl.</p><p class="dialog-text">Es werden keine Angaben zu Ihrer Auswahl, keine Kontaktdaten und keine Kennungen für die Statistik gespeichert. Die Einstellung gilt für diesen Browser und lässt sich hier jederzeit ändern.</p><a class="inline-link" href="https://a-esthetic.de/datenschutz/" target="_blank" rel="noreferrer">Datenschutzhinweise der Praxis</a><div class="dialog-actions">${command('stats-on', '', 'Statistik erlauben', 'class="outline"')}${command('stats-off', '', 'Statistik ausschalten', 'class="outline"')}</div><p class="modal-status" role="status">${escape(update || (statsAllowed ? 'Statistik ist eingeschaltet.' : 'Statistik ist ausgeschaltet.'))}</p>`, trigger);
}

function setConsent(enabled, trigger) {
  statsAllowed = enabled;
  try { localStorage.setItem(consentKey, enabled ? 'yes' : 'no'); } catch { /* Optional preference */ }
  if (enabled) analytics('finder_visit');
  renderPrivacy(trigger, enabled ? 'Statistik ist jetzt eingeschaltet.' : 'Statistik ist jetzt ausgeschaltet.');
}

modal.addEventListener('close', () => {
  booking = null;
  opener?.focus({ preventScroll: true });
  opener = null;
});
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });

document.body.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  switch (action) {
    case 'category':
      if (state.category === id) return;
      Object.assign(state, { category: id, region: null, concern: null, treatment: null });
      render();
      break;
    case 'view':
      state.view = id;
      render('map');
      break;
    case 'region':
      if (state.region === id && !state.concern) {
        document.querySelector('#flow-title').focus({ preventScroll: true });
        if (miniature.matches) document.querySelector('#flow-title').scrollIntoView({ block: 'start' });
        return;
      }
      Object.assign(state, { region: id, concern: null, treatment: null });
      analytics(regionEvent);
      render('stage');
      break;
    case 'concern':
      Object.assign(state, { concern: id, treatment: null });
      analytics(treatmentEvent);
      render('stage');
      break;
    case 'treatment':
      state.treatment = id;
      analytics(treatmentEvent);
      render('treatment');
      break;
    case 'journey':
      if (id === '0') state.region = null;
      Object.assign(state, { concern: null, treatment: null });
      render('stage');
      break;
    case 'booking':
      if (!treatments[id]?.active) return;
      analytics('booking_click');
      booking = { id, time: null, complete: false };
      renderBooking(button);
      break;
    case 'slot':
      if (!booking || booking.complete) return;
      booking.time = id;
      for (const slot of modalContent.querySelectorAll('[data-action=slot]')) slot.setAttribute('aria-pressed', String(slot.dataset.id === id));
      modalContent.querySelector('[data-action=complete]').disabled = false;
      break;
    case 'complete':
      if (!booking?.time || booking.complete) return;
      booking.complete = true;
      renderBooking(button);
      break;
    case 'privacy': renderPrivacy(button); break;
    case 'stats-on': setConsent(true, button); break;
    case 'stats-off': setConsent(false, button); break;
    case 'close': modal.close(); break;
  }
});

render();
analytics('finder_visit');
if (state.region) analytics(regionEvent);
if (state.concern) analytics(treatmentEvent);
