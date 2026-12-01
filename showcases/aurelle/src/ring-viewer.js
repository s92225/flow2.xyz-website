import { JewelryStudio } from './studio.js';
import library from './data/library.json';
import rigs from './data/lights.json';
import poses from './data/ring-poses.json';
import { parseDesign } from './design.js';
import { createSurfaceSwitcher } from './surface-material.js';
import { resolveSurface } from './viewing-surface.js';

export function createRingViewer(canvas, { onStatus = () => {}, initialSurface } = {}) {
  const studio = new JewelryStudio(canvas, library, rigs, poses, () => {}, () => {});
  const switchSurface = createSurfaceSwitcher(studio);
  let surface = resolveSurface(initialSurface);
  function setSurface(value) {
    surface = resolveSurface(value, surface);
    if (studio.env) switchSurface(surface);
  }
  studio.controls.enableZoom = false;
  studio.controls.enableDamping = true;
  studio.controls.enablePan = false;
  studio.lens.sparkle = 0.5;
  function resetView() {
    studio.reset();
    studio.controls.target.set(0, 1.5, 3.3);
    studio.camera.position.set(0, 18, 49);
    studio.controls.update();
    studio.invalidate();
  }
  resetView();
  let desired = parseDesign(Object.fromEntries(new URLSearchParams(location.search)));
  let queue = Promise.resolve();
  let revision = 0;
  let visibilityPaused = false;
  let requestedSpin = false;
  const report = (status, error) => onStatus({ status, design: { ...desired }, error });

  function update(patch = {}) {
    desired = parseDesign(patch, desired);
    const design = { ...desired };
    const ticket = ++revision;
    report('loading');
    queue = queue.catch(() => {}).then(async () => {
      if (ticket !== revision) return;
      try {
        if (!studio.env) await studio.setLight('softbox');
        switchSurface(surface);
        if (!studio.model || studio.state.setting !== design.setting || studio.state.cut !== design.cut) {
          await studio.setDesign(design.setting, design.cut);
        }
        studio.setMetal(design.metal);
        studio.setCarats(design.carats);
        if (ticket === revision) {
          canvas.dataset.ready = 'true';
          report('ready');
        }
      } catch (error) {
        if (ticket === revision) report('error', error);
        throw error;
      }
    });
    return queue;
  }

  const observer = new IntersectionObserver(([entry]) => {
    visibilityPaused = !entry.isIntersecting;
    studio.state.spin = requestedSpin && !visibilityPaused;
    if (!visibilityPaused) studio.invalidate();
  }, { rootMargin: '120px' });
  observer.observe(canvas);

  canvas.addEventListener('keydown', (event) => {
    const directions = { ArrowLeft: [-0.18, 0], ArrowRight: [0.18, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] };
    if (!directions[event.key]) return;
    event.preventDefault();
    const [azimuth, polar] = directions[event.key];
    const distance = studio.camera.position.distanceTo(studio.controls.target);
    const theta = studio.controls.getAzimuthalAngle() + azimuth;
    const phi = Math.max(0.1, Math.min(Math.PI * 0.48, studio.controls.getPolarAngle() + polar));
    studio.camera.position.set(
      studio.controls.target.x + distance * Math.sin(phi) * Math.sin(theta),
      studio.controls.target.y + distance * Math.cos(phi),
      studio.controls.target.z + distance * Math.sin(phi) * Math.cos(theta),
    );
    studio.controls.update();
    studio.invalidate();
  });

  return {
    ready: update(desired),
    update,
    setSurface,
    getDesign: () => ({ ...desired }),
    toggleSpin() {
      requestedSpin = !requestedSpin;
      studio.state.spin = requestedSpin && !visibilityPaused;
      studio.invalidate();
      return requestedSpin;
    },
    reset: resetView,
    zoom: (factor) => studio.zoom(factor),
  };
}
