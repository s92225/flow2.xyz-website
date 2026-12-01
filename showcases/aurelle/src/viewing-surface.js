export const surfacePreferenceKey = 'aurelle.viewing-surface';

export function resolveSurface(...choices) {
  return choices.find(surface => surface === 'pine' || surface === 'chalk') ?? 'pine';
}
