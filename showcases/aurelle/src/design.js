export const designOptions = Object.freeze({
  setting: ['solitaire', 'trilogy', 'pave'],
  cut: ['round', 'oval', 'emerald', 'pear'],
  metal: ['platinum', 'yellow-gold', 'rose-gold'],
});

export const initialDesign = Object.freeze({ setting: 'solitaire', cut: 'oval', metal: 'yellow-gold', carats: 1.5 });

export function parseDesign(input, base = initialDesign) {
  const result = { ...base };
  for (const [key, options] of Object.entries(designOptions)) {
    if (options.includes(input[key])) result[key] = input[key];
  }
  const carats = Number(input.carats);
  if (Number.isFinite(carats) && carats >= 0.5 && carats <= 3) {
    result.carats = Math.round(carats * 20) / 20;
  }
  return result;
}
