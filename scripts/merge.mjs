export const lightRadius = light => Math.max(light?.dim ?? 0, light?.bright ?? 0);

// The light that reaches farthest wins
export const brightestLight = lights =>
  lights.reduce((best, light) => (lightRadius(light) > lightRadius(best) ? light : best));

// null range means unlimited sight; disabled sight never wins
const sightRange = sight => (sight?.enabled ? sight.range ?? Infinity : -1);

export const bestSight = tokens =>
  tokens.reduce((best, t) => (sightRange(t.sight) > sightRange(best.sight) ? t : best));

// Each user keeps the highest permission they had on any member
export function mergeOwnership(ownerships) {
  const merged = {};
  for (const ownership of ownerships)
    for (const [user, level] of Object.entries(ownership ?? {})) merged[user] = Math.max(merged[user] ?? 0, level);
  return merged;
}
