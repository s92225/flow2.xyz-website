import * as T from 'three';
import { assetPath } from './asset-path.js';

export function createSurfaceSwitcher(studio) {
  const ivory = studio.ground.material;
  let forest;
  function createForest() {
    const material = new T.MeshPhysicalMaterial({
      color: '#132e21', metalness: 0, roughness: 1, specularIntensity: .28,
      sheen: .25, sheenColor: '#34523b', sheenRoughness: .95, envMapIntensity: .25,
    });
    material.onBeforeCompile = ivory.onBeforeCompile;
    material.customProgramCacheKey = () => 'aurelle-forest-nap';
    studio.texLoader.load(assetPath('assets/surfaces/forest-nap.webp'), texture => {
      texture.wrapS = texture.wrapT = T.RepeatWrapping;
      texture.repeat.setScalar(studio.ground.geometry.parameters.width / 33);
      texture.anisotropy = Math.min(8, studio.renderer.capabilities.getMaxAnisotropy());
      material.map = material.bumpMap = texture;
      material.bumpScale = .022;
      material.needsUpdate = true;
      if (studio.ground.material === material) studio.invalidate(true);
    });
    return material;
  }
  let current;
  return surface => {
    if (surface === current) return;
    current = surface;
    const green = surface === 'pine';
    studio.ground.material = green ? (forest ??= createForest()) : ivory;
    studio.scene.background.set(green ? '#253f31' : studio.activeRig.backgroundColor);
    studio.scene.fog.color.copy(studio.scene.background);
    studio.reflectViewingSurface = true;
    studio.causticMap.uniforms.gain.value = 3.5;
    studio.causticMap.dirty = true;
    studio.invalidate(true);
  };
}
