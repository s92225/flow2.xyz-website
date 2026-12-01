import './storefront.css';
import './atelier.css';
import { createRingViewer } from './ring-viewer.js';
import { surfacePreferenceKey, resolveSurface } from './viewing-surface.js';

const $ = (id) => document.getElementById(id);
const ringStyles = {
  solitaire: { name: 'The Solé', cut: 'oval', metal: 'yellow-gold' },
  trilogy: { name: 'The Three', cut: 'emerald', metal: 'platinum' },
  pave: { name: 'The Lumière', cut: 'round', metal: 'rose-gold' },
};
const cutNames = { round: 'Round brilliant', oval: 'Oval', emerald: 'Emerald-cut', pear: 'Pear-shaped' };
const cutNotes = { round: 'Round / A circular outline with brilliant-cut facets.', oval: 'Oval / An elongated silhouette with softly rounded ends.', emerald: 'Emerald / Long step-cut facets with clipped corners.', pear: 'Pear / A rounded base tapering to a single point.' };
const metalNames = { platinum: 'Platinum', 'yellow-gold': '18k yellow gold', 'rose-gold': '18k rose gold' };
const designKeys = ['setting', 'cut', 'metal', 'carats'];
let viewer;
let lastTrigger;
let savedSurface;
try { savedSurface = localStorage.getItem(surfacePreferenceKey); } catch {}
let surface = resolveSurface(new URLSearchParams(location.search).get('surface'), savedSurface);
const surfaceOptions = $('viewing-surface');
function reflectSurface() {
  for (const radio of surfaceOptions.querySelectorAll('input')) radio.checked = radio.value === surface;
  document.querySelector('.ring-stage').dataset.surface = surface;
}
reflectSurface();
surfaceOptions.addEventListener('change', event => {
  surface = resolveSurface(event.target.value, surface);
  reflectSurface();
  viewer?.setSurface(surface);
  try { localStorage.setItem(surfacePreferenceKey, surface); } catch {}
});

function describeDesign(design) {
  return `${ringStyles[design.setting].name} · ${cutNames[design.cut]} · ${Number(design.carats).toFixed(2)} ct · ${metalNames[design.metal]}`;
}

function reflectDesign(design) {
  if (!design || !ringStyles[design.setting]) return;
  for (const key of ['setting', 'cut', 'metal']) {
    document.querySelectorAll(`[data-${key}]`).forEach((button) => button.setAttribute('aria-pressed', String(button.dataset[key] === design[key])));
  }
  $('current-ring-name').textContent = ringStyles[design.setting].name;
  $('current-ring-description').textContent = `${cutNames[design.cut]} diamond · ${metalNames[design.metal]}`;
  $('metal-label').textContent = metalNames[design.metal];
  $('setting-label').textContent = document.querySelector('[data-setting="'+design.setting+'"]').textContent;
  $('cut-description').textContent = cutNotes[design.cut];
  $('carat-display').textContent = `${Number(design.carats).toFixed(2)} ct`;
  $('carats').value = design.carats;
  $('enquiry-design').value = describeDesign(design);
  $('contact-design').textContent = $('enquiry-design').value;
}

function showViewerStatus({ status, design, error }) {
  const loading = $('studio-loading');
  const stage = document.querySelector('.ring-stage');
  if (status === 'ready') stage.dataset.ready = 'true';
  if (status === 'error') stage.dataset.ready = 'false';
  surfaceOptions.disabled = status === 'error';
  loading.hidden = status === 'ready';
  loading.classList.toggle('is-error', status === 'error');
  $('studio-status').textContent = status === 'error' ? 'The ring studio could not open. You can still explore our rings below.' : 'Bringing your ring to light…';
  $('studio-retry').hidden = status !== 'error';
  if (status === 'ready') { reflectDesign(design); $('studio-feedback').textContent = ''; }
  if (status === 'error') { $('studio-feedback').textContent = '3D viewing needs a browser with WebGL 2 enabled.'; if (error) console.error('Ring studio:', error); }
}

async function updateRing(patch) {
  try { await viewer.ready; await viewer.update(patch); reflectDesign(viewer.getDesign()); }
  catch { $('studio-feedback').textContent = 'That design could not load. Please try again.'; }
}

try {
  viewer = createRingViewer($('ring-canvas'), { onStatus: showViewerStatus, initialSurface: surface });
  viewer.ready.catch(() => {});
} catch (error) { showViewerStatus({ status: 'error', error }); }

for (const key of ['setting', 'cut', 'metal']) document.querySelectorAll(`[data-${key}]`).forEach((button) => button.addEventListener('click', () => updateRing({ [key]: button.dataset[key] })));
$('carats').addEventListener('input', (event) => { $('carat-display').textContent = `${Number(event.target.value).toFixed(2)} ct`; updateRing({ carats: Number(event.target.value) }); });
$('spin-ring').addEventListener('click', async () => {
  try { await viewer.ready; const spinning = viewer.toggleSpin(); $('spin-ring').setAttribute('aria-pressed', String(spinning)); $('spin-ring').textContent = spinning ? 'Pause' : 'Rotate'; $('spin-ring').setAttribute('aria-label', spinning ? 'Pause automatic ring rotation' : 'Rotate ring automatically'); }
  catch { $('studio-feedback').textContent = 'Open the 3D studio to rotate your ring.'; }
});
$('reset-ring').addEventListener('click', () => viewer?.reset());
$('studio-retry').addEventListener('click', () => location.reload());
let step = 'diamond';
const stepLabels = { setting: 'Choose diamond', diamond: 'Choose metal', metal: 'Enquire about this ring' };
function openStep(next, focus = false) {
  step = next;
  for (const panel of document.querySelectorAll('[data-panel]')) panel.hidden = panel.dataset.panel !== step;
  for (const button of document.querySelectorAll('[data-step]')) button.setAttribute('aria-pressed', String(button.dataset.step === step));
  $('step-next').textContent = stepLabels[step];
  if (focus) document.querySelector('[data-step="'+step+'"]').focus();
}
document.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => openStep(b.dataset.step)));
$('step-next').addEventListener('click', () => {
  if (step === 'metal') { openEnquiry($('step-next')); return; }
  openStep(step === 'setting' ? 'diamond' : 'metal', true);
});
document.querySelectorAll('[data-explore]').forEach((link) => link.addEventListener('click', () => {
  const setting = link.dataset.explore;
  openStep('diamond');
  updateRing({ setting, cut: ringStyles[setting].cut, metal: ringStyles[setting].metal, carats: 1.5 });
}));

$('share-design').addEventListener('click', async () => {
  if (!viewer) { $('studio-feedback').textContent = 'The 3D studio is unavailable. You can still begin an enquiry below.'; return; }
  const url = new URL(location.href); const design = viewer.getDesign();
  for (const key of designKeys) url.searchParams.set(key, design[key]);
  url.searchParams.set('surface', surface);
  url.hash = 'create';
  try { await navigator.clipboard.writeText(url.href); $('studio-feedback').textContent = 'Design link copied. Keep it, or share it with someone special.'; $('share-design').textContent = 'Link copied'; window.setTimeout(() => { $('share-design').textContent = 'Save this design'; }, 2800); }
  catch { const field = document.createElement('input'); field.value = url.href; field.readOnly = true; field.setAttribute('aria-label', 'Your design link'); field.className = 'share-fallback'; $('studio-feedback').replaceChildren('Copy your design link: ', field); field.focus(); field.select(); }
});

const menuButton = document.querySelector('.menu-toggle'); const nav = $('site-nav');
function closeMenu() { nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = 'Menu'; }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); menuButton.textContent = open ? 'Close' : 'Menu'; nav.classList.toggle('is-open', open); });
nav.querySelectorAll('a,button').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', (event) => { if (!event.target.closest('.site-header')) closeMenu(); });

const dialog = $('enquiry-dialog');
function openEnquiry(trigger) { lastTrigger = trigger; if (viewer) reflectDesign(viewer.getDesign()); $('enquiry-feedback').textContent = ''; dialog.showModal(); document.body.classList.add('dialog-open'); }
document.querySelectorAll('[data-enquire]').forEach((button) => button.addEventListener('click', () => openEnquiry(button)));
$('close-enquiry').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target !== dialog) return; const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); });
dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); lastTrigger?.focus(); });
$('enquiry-form').addEventListener('submit', (event) => {
  event.preventDefault(); const form = event.currentTarget; if (!form.reportValidity()) return;
  const fields = new FormData(form); const subject = `Ring enquiry from ${fields.get('name')}`;
  const body = `Hello Aurelle,\n\nI would like to talk about a ring.\n\nName: ${fields.get('name')}\nEmail: ${fields.get('email')}\nDesign: ${fields.get('design')}\n\n${fields.get('message') || ''}\n\nThank you.`;
  const link = document.createElement('a'); link.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; link.click();
  $('enquiry-feedback').textContent = 'If your email app opened, review the draft there before sending.';
});
