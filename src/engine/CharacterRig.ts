import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ProceduralTextureSet } from './ProceduralTextures';

export type CharacterAnimState = 'idle' | 'walk';

export type CharacterBoneName =
  | 'Hips'
  | 'Spine'
  | 'Chest'
  | 'Neck'
  | 'Head'
  | 'LeftShoulder'
  | 'LeftUpperArm'
  | 'LeftForearm'
  | 'LeftHand'
  | 'RightShoulder'
  | 'RightUpperArm'
  | 'RightForearm'
  | 'RightHand'
  | 'LeftThigh'
  | 'LeftShin'
  | 'LeftFoot'
  | 'RightThigh'
  | 'RightShin'
  | 'RightFoot';

export interface CharacterSockets {
  head: THREE.Group;
  chest: THREE.Group;
  back: THREE.Group;
  leftWrist: THREE.Group;
  leftHand: THREE.Group;
  rightHand: THREE.Group;
}

export interface CharacterPaletteOptions {
  skinHex?: number;
  lipHex?: number;
  hairHex?: number;
  henleyHex?: number;
  overshirtHex?: number;
  cargoHex?: number;
  sneakerUpperHex?: number;
  sneakerSoleHex?: number;
  backpackHex?: number;
  watchHex?: number;
}

export interface CharacterAssetBank {
  materials: {
    skin: THREE.MeshStandardMaterial;
    lips: THREE.MeshStandardMaterial;
    sclera: THREE.MeshStandardMaterial;
    iris: THREE.MeshStandardMaterial;
    hair: THREE.MeshStandardMaterial;
    hairFade: THREE.MeshStandardMaterial;
    henley: THREE.MeshStandardMaterial;
    overshirt: THREE.MeshStandardMaterial;
    cargo: THREE.MeshStandardMaterial;
    beltLeather: THREE.MeshStandardMaterial;
    silverMetal: THREE.MeshStandardMaterial;
    sneakerUpper: THREE.MeshStandardMaterial;
    sneakerSole: THREE.MeshStandardMaterial;
    backpack: THREE.MeshStandardMaterial;
    watchResin: THREE.MeshStandardMaterial;
    watchFace: THREE.MeshStandardMaterial;
  };
  geometries: THREE.BufferGeometry[];
  dispose: () => void;
}

export interface CharacterRigHandle {
  root: THREE.Group;
  bones: Partial<Record<CharacterBoneName, THREE.Object3D>>;
  sockets: Partial<CharacterSockets>;
  mixer: THREE.AnimationMixer | null;
  clips: {
    idle: THREE.AnimationAction | null;
    walk: THREE.AnimationAction | null;
  };
  isExternalGlb: boolean;
  activeState: CharacterAnimState;
  walkPhase: number;
  idlePhase: number;
  baseHipsY: number;
}

const DEFAULT_MALE_PALETTE: Required<CharacterPaletteOptions> = {
  skinHex: 0xc99f84, // multiplied by charSkinDetail map (#59311d base) -> rich warm deep East African tone
  lipHex: 0x4b241d,
  hairHex: 0xffffff, // multiplied by charHairCoils map (#171516)
  henleyHex: 0xffffff, // multiplied by charFabricHenley (#242b3b)
  overshirtHex: 0xffffff, // multiplied by charFabricOvershirt (#4e5049)
  cargoHex: 0xffffff, // multiplied by charFabricCargo (#26282b)
  sneakerUpperHex: 0xffffff, // multiplied by charSneakerCanvas (#1f2023 + laces)
  sneakerSoleHex: 0xbcb6ab,
  backpackHex: 0x1b1c1e,
  watchHex: 0x17181a,
};

// Zero-GC scratch objects reused by pose updates
const _tmpQuat = new THREE.Quaternion();
const _tmpEuler = new THREE.Euler();

/**
 * Ensures every sub-geometry is non-indexed and contains position, normal, and uv
 * attributes so BufferGeometryUtils.mergeGeometries never fails on mismatched buffers.
 */
function preparePartGeometry(
  source: THREE.BufferGeometry,
  matrix?: THREE.Matrix4,
): THREE.BufferGeometry {
  const nonIndexed = source.index ? source.toNonIndexed() : source.clone();
  if (!nonIndexed.getAttribute('normal')) {
    nonIndexed.computeVertexNormals();
  }
  const posAttr = nonIndexed.getAttribute('position');
  if (!nonIndexed.getAttribute('uv') && posAttr) {
    const uvArray = new Float32Array(posAttr.count * 2);
    nonIndexed.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2));
  }
  // Strip tangent/color/extra attributes that might differ across primitive types
  for (const attrName of Object.keys(nonIndexed.attributes)) {
    if (attrName !== 'position' && attrName !== 'normal' && attrName !== 'uv') {
      nonIndexed.deleteAttribute(attrName);
    }
  }
  if (matrix) {
    nonIndexed.applyMatrix4(matrix);
  }
  return nonIndexed;
}

function mergeStaticParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const merged = mergeGeometries(parts, false);
  for (const part of parts) {
    part.dispose();
  }
  if (!merged) {
    return new THREE.BoxGeometry(0.05, 0.05, 0.05);
  }
  merged.computeVertexNormals();
  merged.computeBoundingSphere();
  return merged;
}

function makeTransformMatrix(
  px = 0,
  py = 0,
  pz = 0,
  rx = 0,
  ry = 0,
  rz = 0,
  sx = 1,
  sy = 1,
  sz = 1,
): THREE.Matrix4 {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
  m.compose(new THREE.Vector3(px, py, pz), q, new THREE.Vector3(sx, sy, sz));
  return m;
}

function createLatheProfile(
  points: Array<[number, number]>,
  segments = 14,
  phiStart = 0,
  phiLength = Math.PI * 2,
): THREE.LatheGeometry {
  const vecs = points.map(([r, y]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(vecs, segments, phiStart, phiLength);
}

/**
 * Sculpts a sphere into a realistic adult male skull/face with defined brow,
 * orbital recesses, malar cheekbones, tapered jawline, and chin.
 */
function buildSculptedCraniumGeometry(): THREE.BufferGeometry {
  const geo = new THREE.SphereGeometry(0.102, 24, 18);
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    // Prolong face vertically (cranium height ~20.5cm excluding fade height)
    y *= 1.12;
    // Slight lateral temple narrowing
    x *= 0.87;
    z *= 0.98;

    const absX = Math.abs(x);

    // Lower jaw and chin taper (+Z forward)
    if (y < -0.01) {
      const jawT = Math.min(1, (-y - 0.01) / 0.105);
      // Narrow jaw slightly below cheekbones while keeping square-masculine chin
      const narrow = absX > 0.032 ? 1 - jawT * 0.24 : 1 - jawT * 0.08;
      x *= narrow;
      if (z > 0) {
        // Project chin forward and keep bottom edge cleaner
        z += (1 - Math.min(1, absX / 0.065)) * jawT * 0.014;
      } else {
        // Tuck back under-jaw cleanly toward neck
        z *= 1 - jawT * 0.28;
      }
    }

    // Defined brow ridge (+Z around y = +0.02..+0.042)
    if (z > 0.035 && y > 0.015 && y < 0.045 && absX < 0.065) {
      const browFocus = (1 - absX / 0.065) * (1 - Math.abs(y - 0.03) / 0.016);
      z += Math.max(0, browFocus) * 0.011;
    }

    // Subtle orbital eye sockets just beneath brow
    if (z > 0.04 && y > -0.008 && y < 0.018 && absX > 0.016 && absX < 0.056) {
      const socket = 1 - Math.abs(absX - 0.035) / 0.021;
      const socketY = 1 - Math.abs(y - 0.005) / 0.014;
      z -= Math.max(0, socket * socketY) * 0.009;
    }

    // Cheekbones (malar prominence)
    if (z > 0.02 && y > -0.034 && y < -0.004 && absX > 0.034 && absX < 0.078) {
      const malar = (1 - Math.abs(absX - 0.056) / 0.022) * (1 - Math.abs(y + 0.018) / 0.016);
      z += Math.max(0, malar) * 0.007;
      x += Math.sign(x) * Math.max(0, malar) * 0.004;
    }

    // Occiput fullness at upper back of skull
    if (z < -0.02 && y > 0.0) {
      z -= 0.008 * Math.min(1, y / 0.06);
    }

    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds sculpted anatomical skin sub-parts attached directly to Head:
 * skull, neck muscle taper, nose bridge/tip/nostrils, ears, eyelids.
 */
function buildHeadSkinMesh(bank: CharacterAssetBank): THREE.Mesh {
  const parts: THREE.BufferGeometry[] = [];

  // Cranium & face
  const cranium = buildSculptedCraniumGeometry();
  parts.push(preparePartGeometry(cranium, makeTransformMatrix(0, 0.045, 0)));
  cranium.dispose();

  // Muscular neck tapering from collar into jawline/occiput
  const neckLathe = createLatheProfile(
    [
      [0.062, -0.095],
      [0.058, -0.05],
      [0.055, -0.015],
      [0.058, 0.025],
    ],
    14,
  );
  parts.push(preparePartGeometry(neckLathe, makeTransformMatrix(0, 0.0, -0.008, 0, 0, 0, 1.0, 1.0, 1.06)));
  neckLathe.dispose();

  // Sculpted nose bridge + rounded tip + left/right alae (nostrils)
  const bridge = new THREE.BoxGeometry(0.017, 0.042, 0.022);
  parts.push(preparePartGeometry(bridge, makeTransformMatrix(0, 0.043, 0.098, -0.22, 0, 0)));
  bridge.dispose();

  const noseTip = new THREE.SphereGeometry(0.0135, 10, 8);
  parts.push(preparePartGeometry(noseTip, makeTransformMatrix(0, 0.026, 0.106, 0, 0, 0, 1.12, 0.86, 1.0)));
  noseTip.dispose();

  for (const side of [-1, 1]) {
    const wing = new THREE.SphereGeometry(0.0095, 8, 6);
    parts.push(
      preparePartGeometry(wing, makeTransformMatrix(side * 0.0125, 0.023, 0.099, 0, 0, 0, 1.0, 0.85, 1.0)),
    );
    wing.dispose();
  }

  // Upper & lower eyelid brow hoods so eyes sit convincingly inside sockets
  for (const side of [-1, 1]) {
    const lid = new THREE.BoxGeometry(0.024, 0.0055, 0.012);
    parts.push(
      preparePartGeometry(
        lid,
        makeTransformMatrix(side * 0.033, 0.059, 0.088, 0.14, -side * 0.18, -side * 0.08),
      ),
    );
    lid.dispose();

    // Sculpted ear helix & lobe
    const ear = new THREE.SphereGeometry(0.019, 10, 8);
    parts.push(
      preparePartGeometry(
        ear,
        makeTransformMatrix(side * 0.089, 0.042, -0.01, 0.08, side * 0.24, 0, 0.42, 1.28, 0.78),
      ),
    );
    ear.dispose();
  }

  const merged = mergeStaticParts(parts);
  bank.geometries.push(merged);
  const mesh = new THREE.Mesh(merged, bank.materials.skin);
  mesh.name = 'HeadSkinMesh';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds sculpted coiled fade crown, side fade trim, eyebrows, and trimmed beard/mustache.
 */
function buildHeadHairAndBeardMeshes(bank: CharacterAssetBank): THREE.Group {
  const group = new THREE.Group();

  // Top coiled afro fade crown
  const crownParts: THREE.BufferGeometry[] = [];
  const topBlock = new THREE.BoxGeometry(0.152, 0.042, 0.168);
  crownParts.push(preparePartGeometry(topBlock, makeTransformMatrix(0, 0.142, -0.002)));
  topBlock.dispose();

  const crownCap = new THREE.SphereGeometry(0.094, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
  crownParts.push(
    preparePartGeometry(crownCap, makeTransformMatrix(0, 0.125, -0.004, 0, 0, 0, 0.87, 0.52, 0.96)),
  );
  crownCap.dispose();

  // Crisp hairline brow corners
  const frontLine = new THREE.BoxGeometry(0.136, 0.022, 0.042);
  crownParts.push(preparePartGeometry(frontLine, makeTransformMatrix(0, 0.128, 0.068)));
  frontLine.dispose();

  const mergedCrown = mergeStaticParts(crownParts);
  bank.geometries.push(mergedCrown);
  const crownMesh = new THREE.Mesh(mergedCrown, bank.materials.hair);
  crownMesh.castShadow = true;
  group.add(crownMesh);

  // Fade sides + back + eyebrows + trimmed beard/mustache
  const fadeParts: THREE.BufferGeometry[] = [];
  const sideBackBand = new THREE.CylinderGeometry(0.089, 0.082, 0.058, 16, 1, false, Math.PI * 0.62, Math.PI * 1.76);
  fadeParts.push(
    preparePartGeometry(sideBackBand, makeTransformMatrix(0, 0.095, -0.008, 0, 0, 0, 0.96, 1.0, 1.05)),
  );
  sideBackBand.dispose();

  // Eyebrows (dark natural arches)
  for (const side of [-1, 1]) {
    const brow = new THREE.BoxGeometry(0.028, 0.0065, 0.011);
    fadeParts.push(
      preparePartGeometry(
        brow,
        makeTransformMatrix(side * 0.034, 0.072, 0.091, 0.12, -side * 0.18, -side * 0.08),
      ),
    );
    brow.dispose();

    // Sideburn & jaw beard trim
    const jawBeard = new THREE.BoxGeometry(0.016, 0.062, 0.068);
    fadeParts.push(
      preparePartGeometry(
        jawBeard,
        makeTransformMatrix(side * 0.066, -0.005, 0.032, 0.36, side * 0.38, -side * 0.18),
      ),
    );
    jawBeard.dispose();
  }

  // Chin goatee wrap
  const chinBeard = new THREE.SphereGeometry(0.048, 12, 8);
  fadeParts.push(
    preparePartGeometry(chinBeard, makeTransformMatrix(0, -0.037, 0.064, 0.25, 0, 0, 1.15, 0.62, 0.85)),
  );
  chinBeard.dispose();

  // Neat upper lip mustache
  const mustache = new THREE.BoxGeometry(0.046, 0.008, 0.014);
  fadeParts.push(preparePartGeometry(mustache, makeTransformMatrix(0, 0.009, 0.096, 0.2, 0, 0)));
  mustache.dispose();

  const mergedFade = mergeStaticParts(fadeParts);
  bank.geometries.push(mergedFade);
  const fadeMesh = new THREE.Mesh(mergedFade, bank.materials.hairFade);
  fadeMesh.castShadow = true;
  group.add(fadeMesh);

  return group;
}

/**
 * Builds sculpted realistic eyes (sclera + dark iris) and upper/lower lips.
 */
function buildHeadEyesAndLipsMeshes(bank: CharacterAssetBank): THREE.Group {
  const group = new THREE.Group();

  // Sclera
  const scleraParts: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    const eye = new THREE.SphereGeometry(0.011, 10, 8);
    scleraParts.push(
      preparePartGeometry(eye, makeTransformMatrix(side * 0.033, 0.052, 0.083, 0, 0, 0, 1.15, 0.72, 0.72)),
    );
    eye.dispose();
  }
  const mergedSclera = mergeStaticParts(scleraParts);
  bank.geometries.push(mergedSclera);
  group.add(new THREE.Mesh(mergedSclera, bank.materials.sclera));

  // Dark irises
  const irisParts: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    const iris = new THREE.SphereGeometry(0.0062, 10, 8);
    irisParts.push(
      preparePartGeometry(iris, makeTransformMatrix(side * 0.032, 0.052, 0.089, 0, 0, 0, 1.0, 1.0, 0.55)),
    );
    iris.dispose();
  }
  const mergedIris = mergeStaticParts(irisParts);
  bank.geometries.push(mergedIris);
  group.add(new THREE.Mesh(mergedIris, bank.materials.iris));

  // Sculpted upper & lower lips
  const lipParts: THREE.BufferGeometry[] = [];
  const upperLip = new THREE.SphereGeometry(0.019, 10, 6);
  lipParts.push(
    preparePartGeometry(upperLip, makeTransformMatrix(0, 0.002, 0.094, 0, 0, 0, 1.18, 0.34, 0.58)),
  );
  upperLip.dispose();

  const lowerLip = new THREE.SphereGeometry(0.0185, 10, 6);
  lipParts.push(
    preparePartGeometry(lowerLip, makeTransformMatrix(0, -0.008, 0.093, 0.1, 0, 0, 1.1, 0.42, 0.62)),
  );
  lowerLip.dispose();

  const mergedLips = mergeStaticParts(lipParts);
  bank.geometries.push(mergedLips);
  group.add(new THREE.Mesh(mergedLips, bank.materials.lips));

  return group;
}

/**
 * Builds an articulated-looking sculpted 5-part hand (palm + angled opposable thumb
 * + curled index, middle/ring, and pinky finger units) merged into 1 draw call.
 * sign: +1 for Left hand (+X arm), -1 for Right hand (-X arm).
 */
function buildSculptedHandMesh(bank: CharacterAssetBank, sideSign: 1 | -1): THREE.Mesh {
  const parts: THREE.BufferGeometry[] = [];

  // Palm block (vertical along -Y, palm faces inward toward body center -sideSign)
  const palm = new THREE.BoxGeometry(0.025, 0.076, 0.068);
  parts.push(preparePartGeometry(palm, makeTransformMatrix(0, -0.038, 0.004)));
  palm.dispose();

  // Knuckle ridge bevel
  const knuckles = new THREE.CylinderGeometry(0.012, 0.012, 0.066, 8);
  parts.push(preparePartGeometry(knuckles, makeTransformMatrix(0, -0.074, 0.005, Math.PI / 2, 0, 0)));
  knuckles.dispose();

  // Opposable thumb (proximal + distal phalanx curving forward & slightly inward)
  const thumbProx = new THREE.CylinderGeometry(0.0095, 0.0082, 0.036, 8);
  parts.push(
    preparePartGeometry(
      thumbProx,
      makeTransformMatrix(-sideSign * 0.008, -0.032, 0.041, 0.42, 0, -sideSign * 0.28),
    ),
  );
  thumbProx.dispose();

  const thumbDist = new THREE.CylinderGeometry(0.0082, 0.0066, 0.028, 8);
  parts.push(
    preparePartGeometry(
      thumbDist,
      makeTransformMatrix(-sideSign * 0.016, -0.056, 0.052, 0.16, 0, -sideSign * 0.12),
    ),
  );
  thumbDist.dispose();

  // Four fingers grouped into realistic tapered columns with gentle natural curl
  const fingerConfigs: Array<{ z: number; len: number; r: number; curl: number }> = [
    { z: 0.024, len: 0.068, r: 0.0078, curl: 0.24 }, // Index
    { z: 0.008, len: 0.074, r: 0.0082, curl: 0.28 }, // Middle
    { z: -0.009, len: 0.068, r: 0.0076, curl: 0.32 }, // Ring
    { z: -0.025, len: 0.056, r: 0.0068, curl: 0.36 }, // Pinky
  ];

  for (const f of fingerConfigs) {
    const proxLen = f.len * 0.56;
    const distLen = f.len * 0.48;
    const prox = new THREE.CylinderGeometry(f.r, f.r * 0.9, proxLen, 7);
    parts.push(
      preparePartGeometry(
        prox,
        makeTransformMatrix(
          -sideSign * 0.004,
          -0.076 - proxLen * 0.45,
          f.z + 0.003,
          0,
          0,
          -sideSign * f.curl,
        ),
      ),
    );
    prox.dispose();

    const dist = new THREE.CylinderGeometry(f.r * 0.88, f.r * 0.7, distLen, 7);
    parts.push(
      preparePartGeometry(
        dist,
        makeTransformMatrix(
          -sideSign * 0.016,
          -0.076 - proxLen * 0.85 - distLen * 0.42,
          f.z + 0.003,
          0,
          0,
          -sideSign * (f.curl * 2.05),
        ),
      ),
    );
    dist.dispose();
  }

  const merged = mergeStaticParts(parts);
  bank.geometries.push(merged);
  const mesh = new THREE.Mesh(merged, bank.materials.skin);
  mesh.name = sideSign > 0 ? 'LeftHandMesh' : 'RightHandMesh';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds high-top laced canvas sneaker grounded precisely at local y = -0.11
 * (ankle bone pivot sits at local y = 0, world y = 0.11).
 */
function buildHighTopSneaker(bank: CharacterAssetBank, isLeft: boolean): THREE.Group {
  const footGroup = new THREE.Group();
  footGroup.name = isLeft ? 'LeftSneaker' : 'RightSneaker';

  // Sole + foxing + cream rubber toe cap
  const soleParts: THREE.BufferGeometry[] = [];
  const mainSole = new THREE.BoxGeometry(0.098, 0.026, 0.235);
  soleParts.push(preparePartGeometry(mainSole, makeTransformMatrix(0, -0.097, 0.055)));
  mainSole.dispose();

  const toeCap = new THREE.SphereGeometry(0.048, 12, 8);
  soleParts.push(
    preparePartGeometry(toeCap, makeTransformMatrix(0, -0.076, 0.146, 0, 0, 0, 1.0, 0.62, 1.12)),
  );
  toeCap.dispose();

  const heelBump = new THREE.CylinderGeometry(0.048, 0.049, 0.028, 12);
  soleParts.push(preparePartGeometry(heelBump, makeTransformMatrix(0, -0.096, -0.046)));
  heelBump.dispose();

  const mergedSole = mergeStaticParts(soleParts);
  bank.geometries.push(mergedSole);
  const soleMesh = new THREE.Mesh(mergedSole, bank.materials.sneakerSole);
  soleMesh.castShadow = true;
  soleMesh.receiveShadow = true;
  footGroup.add(soleMesh);

  // Canvas upper + laced vamp + padded ankle cuff
  const upperParts: THREE.BufferGeometry[] = [];
  const vamp = new THREE.BoxGeometry(0.09, 0.056, 0.168);
  upperParts.push(preparePartGeometry(vamp, makeTransformMatrix(0, -0.056, 0.048, 0.16, 0, 0)));
  vamp.dispose();

  const ankleCollar = new THREE.CylinderGeometry(0.048, 0.052, 0.082, 12);
  upperParts.push(
    preparePartGeometry(ankleCollar, makeTransformMatrix(0, -0.022, -0.012, 0, 0, 0, 0.95, 1.0, 1.15)),
  );
  ankleCollar.dispose();

  const tongue = new THREE.BoxGeometry(0.054, 0.068, 0.022);
  upperParts.push(preparePartGeometry(tongue, makeTransformMatrix(0, -0.018, 0.048, -0.28, 0, 0)));
  tongue.dispose();

  const mergedUpper = mergeStaticParts(upperParts);
  bank.geometries.push(mergedUpper);
  const upperMesh = new THREE.Mesh(mergedUpper, bank.materials.sneakerUpper);
  upperMesh.castShadow = true;
  upperMesh.receiveShadow = true;
  footGroup.add(upperMesh);

  return footGroup;
}

/**
 * Creates a reusable shared material & geometry bank for the Phase 3.1 character family.
 */
export function createSharedCharacterAssets(
  textures: ProceduralTextureSet,
  palette: CharacterPaletteOptions = {},
): CharacterAssetBank {
  const pal = { ...DEFAULT_MALE_PALETTE, ...palette };

  const materials = {
    skin: new THREE.MeshStandardMaterial({
      color: pal.skinHex,
      map: textures.charSkinDetail,
      roughness: 0.62,
      metalness: 0.03,
    }),
    lips: new THREE.MeshStandardMaterial({
      color: pal.lipHex,
      roughness: 0.52,
      metalness: 0.02,
    }),
    sclera: new THREE.MeshStandardMaterial({
      color: 0xeae6df,
      roughness: 0.25,
      metalness: 0.0,
    }),
    iris: new THREE.MeshStandardMaterial({
      color: 0x1c120d,
      roughness: 0.18,
      metalness: 0.05,
    }),
    hair: new THREE.MeshStandardMaterial({
      color: pal.hairHex,
      map: textures.charHairCoils,
      roughness: 0.94,
      metalness: 0.0,
    }),
    hairFade: new THREE.MeshStandardMaterial({
      color: 0x221c1a,
      roughness: 0.92,
      metalness: 0.0,
    }),
    henley: new THREE.MeshStandardMaterial({
      color: pal.henleyHex,
      map: textures.charFabricHenley,
      roughness: 0.86,
      metalness: 0.02,
    }),
    overshirt: new THREE.MeshStandardMaterial({
      color: pal.overshirtHex,
      map: textures.charFabricOvershirt,
      roughness: 0.88,
      metalness: 0.02,
      side: THREE.DoubleSide,
    }),
    cargo: new THREE.MeshStandardMaterial({
      color: pal.cargoHex,
      map: textures.charFabricCargo,
      roughness: 0.88,
      metalness: 0.02,
    }),
    beltLeather: new THREE.MeshStandardMaterial({
      color: 0x19191b,
      roughness: 0.54,
      metalness: 0.08,
    }),
    silverMetal: new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.26,
      metalness: 0.86,
    }),
    sneakerUpper: new THREE.MeshStandardMaterial({
      color: pal.sneakerUpperHex,
      map: textures.charSneakerCanvas,
      roughness: 0.84,
      metalness: 0.03,
    }),
    sneakerSole: new THREE.MeshStandardMaterial({
      color: pal.sneakerSoleHex,
      roughness: 0.82,
      metalness: 0.02,
    }),
    backpack: new THREE.MeshStandardMaterial({
      color: pal.backpackHex,
      roughness: 0.82,
      metalness: 0.05,
    }),
    watchResin: new THREE.MeshStandardMaterial({
      color: pal.watchHex,
      roughness: 0.45,
      metalness: 0.14,
    }),
    watchFace: new THREE.MeshStandardMaterial({
      color: 0x4b5c4a,
      roughness: 0.22,
      metalness: 0.25,
    }),
  };

  const geometries: THREE.BufferGeometry[] = [];

  return {
    materials,
    geometries,
    dispose: () => {
      for (const geo of geometries) {
        geo.dispose();
      }
      geometries.length = 0;
      for (const mat of Object.values(materials)) {
        mat.dispose();
      }
    },
  };
}

/**
 * Builds ONE complete realistic-stylized Ugandan adult male casual pedestrian
 * matching the Phase 3.1 approved reference aesthetic (~1.76m grounded at y = 0).
 */
export function buildUgandanMalePedestrianRig(bank: CharacterAssetBank): CharacterRigHandle {
  const root = new THREE.Group();
  root.name = 'char_ped_male_casual';

  const bones: Partial<Record<CharacterBoneName, THREE.Object3D>> = {};
  const sockets: Partial<CharacterSockets> = {};

  const makeBone = (name: CharacterBoneName, px = 0, py = 0, pz = 0): THREE.Bone => {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(px, py, pz);
    bones[name] = b;
    return b;
  };

  // --- BONE HIERARCHY ---
  const baseHipsY = 0.94;
  const hips = makeBone('Hips', 0, baseHipsY, 0);
  root.add(hips);

  const spine = makeBone('Spine', 0, 0.14, 0);
  hips.add(spine);

  const chest = makeBone('Chest', 0, 0.22, 0);
  spine.add(chest);

  const neck = makeBone('Neck', 0, 0.20, 0);
  chest.add(neck);

  const head = makeBone('Head', 0, 0.085, 0.006);
  neck.add(head);

  const leftShoulder = makeBone('LeftShoulder', 0.195, 0.125, 0);
  chest.add(leftShoulder);
  const leftUpperArm = makeBone('LeftUpperArm', 0.032, -0.005, 0);
  leftShoulder.add(leftUpperArm);
  const leftForearm = makeBone('LeftForearm', 0, -0.27, 0);
  leftUpperArm.add(leftForearm);
  const leftHand = makeBone('LeftHand', 0, -0.245, 0);
  leftForearm.add(leftHand);

  const rightShoulder = makeBone('RightShoulder', -0.195, 0.125, 0);
  chest.add(rightShoulder);
  const rightUpperArm = makeBone('RightUpperArm', -0.032, -0.005, 0);
  rightShoulder.add(rightUpperArm);
  const rightForearm = makeBone('RightForearm', 0, -0.27, 0);
  rightUpperArm.add(rightForearm);
  const rightHand = makeBone('RightHand', 0, -0.245, 0);
  rightForearm.add(rightHand);

  const leftThigh = makeBone('LeftThigh', 0.105, -0.03, 0);
  hips.add(leftThigh);
  const leftShin = makeBone('LeftShin', 0, -0.41, 0);
  leftThigh.add(leftShin);
  const leftFoot = makeBone('LeftFoot', 0, -0.39, 0);
  leftShin.add(leftFoot);

  const rightThigh = makeBone('RightThigh', -0.105, -0.03, 0);
  hips.add(rightThigh);
  const rightShin = makeBone('RightShin', 0, -0.41, 0);
  rightThigh.add(rightShin);
  const rightFoot = makeBone('RightFoot', 0, -0.39, 0);
  rightShin.add(rightFoot);

  // --- ATTACHMENT SOCKETS ---
  const headSocket = new THREE.Group();
  headSocket.name = 'HeadSocket';
  headSocket.position.set(0, 0.15, 0);
  head.add(headSocket);

  const chestSocket = new THREE.Group();
  chestSocket.name = 'ChestSocket';
  chestSocket.position.set(0, 0.04, 0.12);
  chest.add(chestSocket);

  const backSocket = new THREE.Group();
  backSocket.name = 'BackSocket';
  backSocket.position.set(0, -0.02, -0.13);
  chest.add(backSocket);

  const leftWristSocket = new THREE.Group();
  leftWristSocket.name = 'LeftWristSocket';
  leftWristSocket.position.set(0, -0.205, 0);
  leftForearm.add(leftWristSocket);

  const leftHandSocket = new THREE.Group();
  leftHandSocket.name = 'LeftHandSocket';
  leftHandSocket.position.set(-0.01, -0.065, 0.02);
  leftHand.add(leftHandSocket);

  const rightHandSocket = new THREE.Group();
  rightHandSocket.name = 'RightHandSocket';
  rightHandSocket.position.set(0.01, -0.065, 0.02);
  rightHand.add(rightHandSocket);

  sockets.head = headSocket;
  sockets.chest = chestSocket;
  sockets.back = backSocket;
  sockets.leftWrist = leftWristSocket;
  sockets.leftHand = leftHandSocket;
  sockets.rightHand = rightHandSocket;

  // --- 1. HEAD & FACIAL ANATOMY ---
  head.add(buildHeadSkinMesh(bank));
  head.add(buildHeadHairAndBeardMeshes(bank));
  head.add(buildHeadEyesAndLipsMeshes(bank));

  // --- 2. TORSO (INNER HENLEY + CHAIN + OPEN OVERSHIRT + BACKPACK) ---
  // Inner navy henley (attached across Spine + Chest cleanly)
  const henleyTorsoLathe = createLatheProfile(
    [
      [0.145, -0.14],
      [0.148, -0.04],
      [0.156, 0.06],
      [0.184, 0.17],
      [0.192, 0.25],
      [0.148, 0.305],
      [0.068, 0.325],
    ],
    18,
  );
  const henleyGeo = preparePartGeometry(
    henleyTorsoLathe,
    makeTransformMatrix(0, -0.16, 0, 0, 0, 0, 1.12, 1.0, 0.72),
  );
  henleyTorsoLathe.dispose();
  bank.geometries.push(henleyGeo);
  const henleyMesh = new THREE.Mesh(henleyGeo, bank.materials.henley);
  henleyMesh.castShadow = true;
  henleyMesh.receiveShadow = true;
  chest.add(henleyMesh);

  // Open olive-charcoal collared overshirt (split front opening, collar, twin chest pockets, folded flaps)
  const overshirtParts: THREE.BufferGeometry[] = [];

  // Back + sides wrap of overshirt
  const shirtBack = createLatheProfile(
    [
      [0.168, -0.19],
      [0.164, -0.08],
      [0.172, 0.04],
      [0.198, 0.16],
      [0.205, 0.245],
      [0.155, 0.3],
      [0.088, 0.315],
    ],
    18,
    Math.PI * 0.2,
    Math.PI * 1.6,
  );
  overshirtParts.push(
    preparePartGeometry(shirtBack, makeTransformMatrix(0, -0.16, 0, 0, 0, 0, 1.13, 1.0, 0.75)),
  );
  shirtBack.dispose();

  // Left & right open front shirt panels + twin buttoned chest pockets
  for (const side of [-1, 1]) {
    const frontPanel = new THREE.BoxGeometry(0.118, 0.455, 0.026);
    overshirtParts.push(
      preparePartGeometry(
        frontPanel,
        makeTransformMatrix(side * 0.118, -0.075, 0.125, -0.04, side * 0.24, side * 0.03),
      ),
    );
    frontPanel.dispose();

    // Chest pocket body + buttoned pocket flap
    const pocket = new THREE.BoxGeometry(0.088, 0.095, 0.014);
    overshirtParts.push(
      preparePartGeometry(
        pocket,
        makeTransformMatrix(side * 0.122, 0.055, 0.138, -0.06, side * 0.24, 0),
      ),
    );
    pocket.dispose();

    const flap = new THREE.BoxGeometry(0.092, 0.028, 0.018);
    overshirtParts.push(
      preparePartGeometry(
        flap,
        makeTransformMatrix(side * 0.122, 0.098, 0.141, -0.06, side * 0.24, 0),
      ),
    );
    flap.dispose();

    // Folded collar wing
    const collarWing = new THREE.BoxGeometry(0.062, 0.044, 0.036);
    overshirtParts.push(
      preparePartGeometry(
        collarWing,
        makeTransformMatrix(side * 0.072, 0.168, 0.058, 0.35, side * 0.42, -side * 0.22),
      ),
    );
    collarWing.dispose();
  }

  // Back collar rim
  const backCollar = new THREE.CylinderGeometry(0.085, 0.092, 0.044, 12, 1, true, Math.PI * 0.35, Math.PI * 1.3);
  overshirtParts.push(
    preparePartGeometry(backCollar, makeTransformMatrix(0, 0.175, -0.01, -0.15, 0, 0, 1.0, 1.0, 0.88)),
  );
  backCollar.dispose();

  const mergedOvershirt = mergeStaticParts(overshirtParts);
  bank.geometries.push(mergedOvershirt);
  const overshirtMesh = new THREE.Mesh(mergedOvershirt, bank.materials.overshirt);
  overshirtMesh.castShadow = true;
  overshirtMesh.receiveShadow = true;
  chest.add(overshirtMesh);

  // Silver curb-link necklace + 3 henley buttons
  const metalParts: THREE.BufferGeometry[] = [];
  const chainArc = new THREE.TorusGeometry(0.068, 0.0045, 6, 16);
  metalParts.push(
    preparePartGeometry(chainArc, makeTransformMatrix(0, 0.158, 0.042, Math.PI * 0.42, 0, 0, 1.0, 1.25, 1.0)),
  );
  chainArc.dispose();

  for (let bi = 0; bi < 3; bi++) {
    const btn = new THREE.CylinderGeometry(0.0055, 0.0055, 0.004, 8);
    metalParts.push(
      preparePartGeometry(btn, makeTransformMatrix(0, 0.118 - bi * 0.032, 0.128 - bi * 0.002, Math.PI / 2, 0, 0)),
    );
    btn.dispose();
  }
  const mergedChestMetal = mergeStaticParts(metalParts);
  bank.geometries.push(mergedChestMetal);
  chest.add(new THREE.Mesh(mergedChestMetal, bank.materials.silverMetal));

  // Shoulder-slung matte black backpack on BackSocket + strap over right shoulder (-X)
  const packParts: THREE.BufferGeometry[] = [];
  const packMain = new THREE.BoxGeometry(0.24, 0.34, 0.11);
  packParts.push(preparePartGeometry(packMain, makeTransformMatrix(0, -0.04, -0.048, 0.06, 0, 0)));
  packMain.dispose();

  const packPocket = new THREE.BoxGeometry(0.20, 0.18, 0.04);
  packParts.push(preparePartGeometry(packPocket, makeTransformMatrix(0, -0.10, -0.112, 0.06, 0, 0)));
  packPocket.dispose();

  const packTopLoop = new THREE.TorusGeometry(0.032, 0.007, 6, 10, Math.PI);
  packParts.push(preparePartGeometry(packTopLoop, makeTransformMatrix(0, 0.132, -0.038)));
  packTopLoop.dispose();

  // Right-shoulder strap curving over -X shoulder cleanly outside overshirt
  const strapBack = new THREE.BoxGeometry(0.044, 0.24, 0.018);
  packParts.push(
    preparePartGeometry(strapBack, makeTransformMatrix(-0.128, 0.075, 0.032, -0.12, 0, -0.06)),
  );
  strapBack.dispose();
  const strapTop = new THREE.BoxGeometry(0.046, 0.022, 0.205);
  packParts.push(preparePartGeometry(strapTop, makeTransformMatrix(-0.132, 0.195, 0.125, 0.12, 0, 0)));
  strapTop.dispose();
  const strapFront = new THREE.BoxGeometry(0.044, 0.265, 0.02);
  packParts.push(
    preparePartGeometry(strapFront, makeTransformMatrix(-0.128, 0.065, 0.268, 0.06, 0.2, 0.05)),
  );
  strapFront.dispose();

  const mergedPack = mergeStaticParts(packParts);
  bank.geometries.push(mergedPack);
  const packMesh = new THREE.Mesh(mergedPack, bank.materials.backpack);
  packMesh.castShadow = true;
  packMesh.receiveShadow = true;
  backSocket.add(packMesh);

  // --- 3. PELVIS & BELT (HIPS) ---
  const hipsParts: THREE.BufferGeometry[] = [];
  const pelvis = createLatheProfile(
    [
      [0.155, -0.075],
      [0.168, -0.02],
      [0.162, 0.055],
      [0.152, 0.09],
    ],
    16,
  );
  hipsParts.push(preparePartGeometry(pelvis, makeTransformMatrix(0, 0.01, 0, 0, 0, 0, 1.12, 1.0, 0.78)));
  pelvis.dispose();

  // Crotch saddle bridge for clean continuous trouser seat
  const saddle = new THREE.SphereGeometry(0.088, 10, 8);
  hipsParts.push(preparePartGeometry(saddle, makeTransformMatrix(0, -0.052, 0, 0, 0, 0, 1.05, 0.65, 0.9)));
  saddle.dispose();

  const mergedHips = mergeStaticParts(hipsParts);
  bank.geometries.push(mergedHips);
  const hipsMesh = new THREE.Mesh(mergedHips, bank.materials.cargo);
  hipsMesh.castShadow = true;
  hipsMesh.receiveShadow = true;
  hips.add(hipsMesh);

  // Leather belt + metallic buckle
  const belt = new THREE.CylinderGeometry(0.165, 0.167, 0.036, 16);
  const beltGeo = preparePartGeometry(belt, makeTransformMatrix(0, 0.065, 0, 0, 0, 0, 1.13, 1.0, 0.79));
  belt.dispose();
  bank.geometries.push(beltGeo);
  hips.add(new THREE.Mesh(beltGeo, bank.materials.beltLeather));

  const buckle = new THREE.BoxGeometry(0.044, 0.04, 0.014);
  const buckleGeo = preparePartGeometry(buckle, makeTransformMatrix(0, 0.065, 0.132));
  buckle.dispose();
  bank.geometries.push(buckleGeo);
  hips.add(new THREE.Mesh(buckleGeo, bank.materials.silverMetal));

  // --- 4. ARMS, ROLLED SLEEVES, FOREARMS, WATCH & HANDS ---
  for (const side of [1, -1] as const) {
    const upperArmBone = side > 0 ? leftUpperArm : rightUpperArm;
    const forearmBone = side > 0 ? leftForearm : rightForearm;
    const handBone = side > 0 ? leftHand : rightHand;

    // Rolled-up overshirt sleeve (deltoid shoulder swell -> rolled cuff at -0.25)
    const sleeveParts: THREE.BufferGeometry[] = [];
    const sleeveMain = createLatheProfile(
      [
        [0.062, -0.245],
        [0.065, -0.16],
        [0.072, -0.07],
        [0.076, 0.0],
        [0.052, 0.048],
      ],
      14,
    );
    sleeveParts.push(
      preparePartGeometry(sleeveMain, makeTransformMatrix(0, 0, 0, 0, 0, 0, 0.96, 1.0, 1.04)),
    );
    sleeveMain.dispose();

    // Thick rolled fabric cuff ring just above elbow
    const rolledCuff = new THREE.TorusGeometry(0.066, 0.014, 8, 14);
    sleeveParts.push(
      preparePartGeometry(rolledCuff, makeTransformMatrix(0, -0.245, 0, Math.PI / 2, 0, 0, 0.96, 1.04, 1.0)),
    );
    rolledCuff.dispose();

    const mergedSleeve = mergeStaticParts(sleeveParts);
    bank.geometries.push(mergedSleeve);
    const sleeveMesh = new THREE.Mesh(mergedSleeve, bank.materials.overshirt);
    sleeveMesh.castShadow = true;
    sleeveMesh.receiveShadow = true;
    upperArmBone.add(sleeveMesh);

    // Muscular exposed forearm tapering smoothly to wrist
    const forearmParts: THREE.BufferGeometry[] = [];
    const forearmLathe = createLatheProfile(
      [
        [0.034, -0.25],
        [0.039, -0.18],
        [0.049, -0.09],
        [0.053, -0.02],
        [0.048, 0.022],
      ],
      14,
    );
    forearmParts.push(
      preparePartGeometry(forearmLathe, makeTransformMatrix(0, 0, 0, 0, 0, 0, 0.92, 1.0, 1.08)),
    );
    forearmLathe.dispose();

    const mergedForearm = mergeStaticParts(forearmParts);
    bank.geometries.push(mergedForearm);
    const forearmMesh = new THREE.Mesh(mergedForearm, bank.materials.skin);
    forearmMesh.castShadow = true;
    forearmMesh.receiveShadow = true;
    forearmBone.add(forearmMesh);

    // Articulated 5-part hand
    handBone.add(buildSculptedHandMesh(bank, side));
  }

  // Black digital wristwatch on LeftWristSocket (+X wrist)
  const watchParts: THREE.BufferGeometry[] = [];
  const strap = new THREE.CylinderGeometry(0.039, 0.039, 0.024, 14);
  watchParts.push(preparePartGeometry(strap, makeTransformMatrix(0, 0, 0, 0, 0, 0, 0.94, 1.0, 1.12)));
  strap.dispose();
  const bezel = new THREE.BoxGeometry(0.016, 0.034, 0.038);
  watchParts.push(preparePartGeometry(bezel, makeTransformMatrix(0.036, 0, 0.01)));
  bezel.dispose();
  const mergedWatch = mergeStaticParts(watchParts);
  bank.geometries.push(mergedWatch);
  leftWristSocket.add(new THREE.Mesh(mergedWatch, bank.materials.watchResin));

  const watchScreenGeo = new THREE.BoxGeometry(0.004, 0.022, 0.026);
  bank.geometries.push(watchScreenGeo);
  const watchScreen = new THREE.Mesh(watchScreenGeo, bank.materials.watchFace);
  watchScreen.position.set(0.044, 0, 0.01);
  leftWristSocket.add(watchScreen);

  // --- 5. CARGO TROUSERS & HIGH-TOP SNEAKERS ---
  for (const side of [1, -1] as const) {
    const thighBone = side > 0 ? leftThigh : rightThigh;
    const shinBone = side > 0 ? leftShin : rightShin;
    const footBone = side > 0 ? leftFoot : rightFoot;

    // Thigh + gusseted cargo side pocket + pocket flap
    const thighParts: THREE.BufferGeometry[] = [];
    const thighLathe = createLatheProfile(
      [
        [0.072, -0.415],
        [0.078, -0.31],
        [0.088, -0.18],
        [0.098, -0.05],
        [0.095, 0.04],
      ],
      14,
    );
    thighParts.push(
      preparePartGeometry(thighLathe, makeTransformMatrix(0, 0, 0, 0, 0, 0, 0.94, 1.0, 1.05)),
    );
    thighLathe.dispose();

    const cargoPocket = new THREE.BoxGeometry(0.024, 0.135, 0.112);
    thighParts.push(
      preparePartGeometry(cargoPocket, makeTransformMatrix(side * 0.082, -0.22, 0.01)),
    );
    cargoPocket.dispose();

    const cargoFlap = new THREE.BoxGeometry(0.028, 0.032, 0.116);
    thighParts.push(
      preparePartGeometry(cargoFlap, makeTransformMatrix(side * 0.083, -0.15, 0.01)),
    );
    cargoFlap.dispose();

    // Knee articulation seam ring
    const kneeSeam = new THREE.CylinderGeometry(0.075, 0.073, 0.028, 12);
    thighParts.push(
      preparePartGeometry(kneeSeam, makeTransformMatrix(0, -0.39, 0.005, 0, 0, 0, 0.95, 1.0, 1.04)),
    );
    kneeSeam.dispose();

    const mergedThigh = mergeStaticParts(thighParts);
    bank.geometries.push(mergedThigh);
    const thighMesh = new THREE.Mesh(mergedThigh, bank.materials.cargo);
    thighMesh.castShadow = true;
    thighMesh.receiveShadow = true;
    thighBone.add(thighMesh);

    // Lower cargo trouser leg + calf taper + hem cuff sitting atop sneaker collar
    const shinLathe = createLatheProfile(
      [
        [0.055, -0.385],
        [0.058, -0.28],
        [0.072, -0.16],
        [0.074, -0.05],
        [0.071, 0.025],
      ],
      14,
    );
    const shinGeo = preparePartGeometry(
      shinLathe,
      makeTransformMatrix(0, 0, 0, 0, 0, 0, 0.94, 1.0, 1.04),
    );
    shinLathe.dispose();
    bank.geometries.push(shinGeo);
    const shinMesh = new THREE.Mesh(shinGeo, bank.materials.cargo);
    shinMesh.castShadow = true;
    shinMesh.receiveShadow = true;
    shinBone.add(shinMesh);

    // High-top canvas sneaker
    footBone.add(buildHighTopSneaker(bank, side > 0));
  }

  const rig: CharacterRigHandle = {
    root,
    bones,
    sockets,
    mixer: null,
    clips: { idle: null, walk: null },
    isExternalGlb: false,
    activeState: 'idle',
    walkPhase: 0,
    idlePhase: 0,
    baseHipsY,
  };

  // Initialize into natural grounded standing posture immediately
  updateCharacterRigPose(rig, 'idle', 0, 0);
  return rig;
}

/**
 * Wraps either an external rigged GLB or procedural CharacterRig root into a unified CharacterRigHandle.
 */
export function resolveCharacterRigHandle(obj: THREE.Object3D): CharacterRigHandle {
  const bones: Partial<Record<CharacterBoneName, THREE.Object3D>> = {};
  const sockets: Partial<CharacterSockets> = {};

  const boneMapLookup: Record<string, CharacterBoneName> = {
    hips: 'Hips',
    mixamorighips: 'Hips',
    spine: 'Spine',
    mixamorigspine: 'Spine',
    chest: 'Chest',
    spine2: 'Chest',
    mixamorigspine2: 'Chest',
    neck: 'Neck',
    mixamorigneck: 'Neck',
    head: 'Head',
    mixamorighead: 'Head',
    leftshoulder: 'LeftShoulder',
    leftupperarm: 'LeftUpperArm',
    leftarm: 'LeftUpperArm',
    mixamorigleftarm: 'LeftUpperArm',
    leftforearm: 'LeftForearm',
    mixamorigleftforearm: 'LeftForearm',
    lefthand: 'LeftHand',
    mixamoriglefthand: 'LeftHand',
    rightshoulder: 'RightShoulder',
    rightupperarm: 'RightUpperArm',
    rightarm: 'RightUpperArm',
    mixamorigrightarm: 'RightUpperArm',
    rightforearm: 'RightForearm',
    mixamorigrightforearm: 'RightForearm',
    righthand: 'RightHand',
    mixamorigrighthand: 'RightHand',
    leftthigh: 'LeftThigh',
    leftupleg: 'LeftThigh',
    mixamorigleftupleg: 'LeftThigh',
    leftshin: 'LeftShin',
    leftleg: 'LeftShin',
    mixamorigleftleg: 'LeftShin',
    leftfoot: 'LeftFoot',
    mixamorigleftfoot: 'LeftFoot',
    rightthigh: 'RightThigh',
    rightupleg: 'RightThigh',
    mixamorigrightupleg: 'RightThigh',
    rightshin: 'RightShin',
    rightleg: 'RightShin',
    mixamorigrightleg: 'RightShin',
    rightfoot: 'RightFoot',
    mixamorigrightfoot: 'RightFoot',
  };

  obj.traverse((child) => {
    const key = child.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const mapped = boneMapLookup[key];
    if (mapped && !bones[mapped]) {
      bones[mapped] = child;
    }
    if (child.name === 'HeadSocket') sockets.head = child as THREE.Group;
    else if (child.name === 'ChestSocket') sockets.chest = child as THREE.Group;
    else if (child.name === 'BackSocket') sockets.back = child as THREE.Group;
    else if (child.name === 'LeftWristSocket') sockets.leftWrist = child as THREE.Group;
    else if (child.name === 'LeftHandSocket') sockets.leftHand = child as THREE.Group;
    else if (child.name === 'RightHandSocket') sockets.rightHand = child as THREE.Group;
  });

  const rootGroup = (obj as THREE.Group).isGroup ? (obj as THREE.Group) : (() => {
    const g = new THREE.Group();
    g.add(obj);
    return g;
  })();

  const isExternalGlb = Boolean(obj.userData?.isExternalGlb);
  let mixer: THREE.AnimationMixer | null = null;
  let idleAction: THREE.AnimationAction | null = null;
  let walkAction: THREE.AnimationAction | null = null;

  const animations = obj.userData?.animations as THREE.AnimationClip[] | undefined;
  if (isExternalGlb && Array.isArray(animations) && animations.length > 0) {
    mixer = new THREE.AnimationMixer(rootGroup);
    const idleClip =
      animations.find((c) => /idle|stand|breath/i.test(c.name)) || animations[0] || null;
    const walkClip =
      animations.find((c) => /walk|stroll|stride/i.test(c.name)) || animations[0] || null;
    if (idleClip) {
      idleAction = mixer.clipAction(idleClip);
      idleAction.play();
    }
    if (walkClip && walkClip !== idleClip) {
      walkAction = mixer.clipAction(walkClip);
    }
  }

  const baseHipsY = bones.Hips ? bones.Hips.position.y : 0.94;
  const handle: CharacterRigHandle = {
    root: rootGroup,
    bones,
    sockets,
    mixer,
    clips: { idle: idleAction, walk: walkAction },
    isExternalGlb,
    activeState: 'idle',
    walkPhase: 0,
    idlePhase: 0,
    baseHipsY,
  };

  if (!mixer) {
    updateCharacterRigPose(handle, 'idle', 0, 0);
  }
  return handle;
}

/**
 * Updates procedural idle/walk kinematics (zero allocations) or GLB AnimationMixer.
 */
export function updateCharacterRigPose(
  rig: CharacterRigHandle,
  mode: CharacterAnimState,
  dt: number,
  elapsed: number,
): void {
  if (rig.mixer) {
    if (rig.activeState !== mode) {
      rig.activeState = mode;
      if (mode === 'walk' && rig.clips.walk) {
        rig.clips.walk.reset().fadeIn(0.25).play();
        rig.clips.idle?.fadeOut(0.25);
      } else if (rig.clips.idle) {
        rig.clips.idle.reset().fadeIn(0.25).play();
        rig.clips.walk?.fadeOut(0.25);
      }
    }
    rig.mixer.update(dt);
    return;
  }

  rig.activeState = mode;
  const { bones } = rig;

  if (mode === 'walk') {
    rig.walkPhase += dt * 5.8;
    const s = Math.sin(rig.walkPhase);
    const c = Math.cos(rig.walkPhase);
    const walkBlend = Math.min(1, dt * 14 + (dt === 0 ? 1 : 0));

    // Pelvis bounce, hip sway & subtle axial rotation
    if (bones.Hips) {
      bones.Hips.position.y = THREE.MathUtils.damp(
        bones.Hips.position.y,
        rig.baseHipsY + Math.abs(c) * 0.022 - 0.012,
        14,
        dt,
      );
      _tmpEuler.set(0.03, s * 0.08, c * 0.025);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.Hips.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.Spine) {
      _tmpEuler.set(0.03, -s * 0.06, -c * 0.018);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.Spine.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.Chest) {
      _tmpEuler.set(0.02, -s * 0.08, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.Chest.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.Neck) {
      _tmpEuler.set(-0.02, s * 0.03, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.Neck.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.Head) {
      _tmpEuler.set(Math.sin(elapsed * 1.4) * 0.02, Math.sin(elapsed * 0.6) * 0.04, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.Head.quaternion.slerp(_tmpQuat, walkBlend);
    }

    // Opposite natural leg stride + bent knee on swing phase + ankle flex
    const leftSwing = s;
    const rightSwing = -s;

    if (bones.LeftThigh) {
      _tmpEuler.set(leftSwing * 0.44, 0, -0.02);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.LeftThigh.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.LeftShin) {
      _tmpEuler.set(Math.max(0.04, -leftSwing * 0.58 + 0.14), 0, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.LeftShin.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.LeftFoot) {
      _tmpEuler.set(leftSwing * 0.18, 0, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.LeftFoot.quaternion.slerp(_tmpQuat, walkBlend);
    }

    if (bones.RightThigh) {
      _tmpEuler.set(rightSwing * 0.44, 0, 0.02);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.RightThigh.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.RightShin) {
      _tmpEuler.set(Math.max(0.04, -rightSwing * 0.58 + 0.14), 0, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.RightShin.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.RightFoot) {
      _tmpEuler.set(rightSwing * 0.18, 0, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.RightFoot.quaternion.slerp(_tmpQuat, walkBlend);
    }

    // Counter-swinging arms with relaxed elbow carry
    if (bones.LeftUpperArm) {
      _tmpEuler.set(-leftSwing * 0.34, 0, 0.10);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.LeftUpperArm.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.LeftForearm) {
      _tmpEuler.set(-0.24 - Math.max(0, -leftSwing) * 0.24, 0, -0.04);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.LeftForearm.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.LeftHand) {
      _tmpEuler.set(0.06, 0, -0.08);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.LeftHand.quaternion.slerp(_tmpQuat, walkBlend);
    }

    if (bones.RightUpperArm) {
      _tmpEuler.set(-rightSwing * 0.34, 0, -0.10);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.RightUpperArm.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.RightForearm) {
      _tmpEuler.set(-0.24 - Math.max(0, -rightSwing) * 0.24, 0, 0.04);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.RightForearm.quaternion.slerp(_tmpQuat, walkBlend);
    }
    if (bones.RightHand) {
      _tmpEuler.set(0.06, 0, 0.08);
      _tmpQuat.setFromEuler(_tmpEuler);
      bones.RightHand.quaternion.slerp(_tmpQuat, walkBlend);
    }
    return;
  }

  // --- RELAXED IDLE STANCE ---
  // Subtle natural breathing, slight weight shift, relaxed shoulder hang, and slight elbow bend
  rig.idlePhase += dt * 1.6;
  const breath = Math.sin(rig.idlePhase);
  const weightShift = Math.sin(elapsed * 0.55);

  if (bones.Hips) {
    bones.Hips.position.y = THREE.MathUtils.damp(bones.Hips.position.y, rig.baseHipsY, 8, dt);
    _tmpEuler.set(0.015, weightShift * 0.04, weightShift * 0.022);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.Hips.quaternion.slerp(_tmpQuat, Math.min(1, dt * 8 + (dt === 0 ? 1 : 0)));
  }
  if (bones.Spine) {
    _tmpEuler.set(0.01 + breath * 0.012, -weightShift * 0.03, -weightShift * 0.016);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.Spine.quaternion.slerp(_tmpQuat, Math.min(1, dt * 8 + (dt === 0 ? 1 : 0)));
  }
  if (bones.Chest) {
    _tmpEuler.set(-0.015 + breath * 0.018, 0, 0);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.Chest.quaternion.slerp(_tmpQuat, Math.min(1, dt * 8 + (dt === 0 ? 1 : 0)));
  }
  if (bones.Neck) {
    _tmpEuler.set(0.01, Math.sin(elapsed * 0.42) * 0.06, 0);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.Neck.quaternion.slerp(_tmpQuat, Math.min(1, dt * 6 + (dt === 0 ? 1 : 0)));
  }
  if (bones.Head) {
    _tmpEuler.set(breath * 0.015, Math.sin(elapsed * 0.35 + 0.5) * 0.08, 0);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.Head.quaternion.slerp(_tmpQuat, Math.min(1, dt * 6 + (dt === 0 ? 1 : 0)));
  }

  // Relaxed athletic stance (feet slightly angled out naturally, zero stiffness)
  const blend = Math.min(1, dt * 9 + (dt === 0 ? 1 : 0));

  if (bones.LeftThigh) {
    _tmpEuler.set(-0.03, -0.05, 0.035);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.LeftThigh.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.LeftShin) {
    _tmpEuler.set(0.05, 0, -0.015);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.LeftShin.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.LeftFoot) {
    _tmpEuler.set(-0.02, 0.06, -0.015);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.LeftFoot.quaternion.slerp(_tmpQuat, blend);
  }

  if (bones.RightThigh) {
    _tmpEuler.set(0.02, 0.05, -0.035);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.RightThigh.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.RightShin) {
    _tmpEuler.set(0.03, 0, 0.015);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.RightShin.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.RightFoot) {
    _tmpEuler.set(-0.05, -0.06, 0.015);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.RightFoot.quaternion.slerp(_tmpQuat, blend);
  }

  // Natural slight shoulder abduction and elbow bend at rest
  if (bones.LeftUpperArm) {
    _tmpEuler.set(0.04 + breath * 0.012, 0, 0.12 + breath * 0.01);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.LeftUpperArm.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.LeftForearm) {
    _tmpEuler.set(-0.24, 0, -0.08);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.LeftForearm.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.LeftHand) {
    _tmpEuler.set(0.04, 0, -0.06);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.LeftHand.quaternion.slerp(_tmpQuat, blend);
  }

  if (bones.RightUpperArm) {
    _tmpEuler.set(0.04 + breath * 0.012, 0, -0.12 - breath * 0.01);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.RightUpperArm.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.RightForearm) {
    _tmpEuler.set(-0.22, 0, 0.08);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.RightForearm.quaternion.slerp(_tmpQuat, blend);
  }
  if (bones.RightHand) {
    _tmpEuler.set(0.04, 0, 0.06);
    _tmpQuat.setFromEuler(_tmpEuler);
    bones.RightHand.quaternion.slerp(_tmpQuat, blend);
  }
}

export function disposeCharacterRig(rig: CharacterRigHandle): void {
  if (rig.mixer) {
    rig.mixer.stopAllAction();
    rig.mixer.uncacheRoot(rig.root);
  }
}
