// GLTF, floor maps and probes are requested at runtime, outside Vite's HTML asset pass.
export function assetPath(path) {
  return import.meta.env.BASE_URL + path.replace(/^\//, '');
}
