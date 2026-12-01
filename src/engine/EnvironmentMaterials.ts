import * as THREE from 'three';
import { ProceduralTextureSet } from './ProceduralTextures';

export interface EnvironmentMaterialSet {
  lateriteSoil: THREE.MeshStandardMaterial;
  hillGrass: THREE.MeshStandardMaterial;
  jinjaHighway: THREE.MeshStandardMaterial;
  paverWalkway: THREE.MeshStandardMaterial;
  concreteCurb: THREE.MeshStandardMaterial;
  curbBlackWhite: THREE.MeshStandardMaterial;
  drainConcrete: THREE.MeshStandardMaterial;
  drainBed: THREE.MeshStandardMaterial;
  drainWater: THREE.MeshStandardMaterial;
  ballastStone: THREE.MeshStandardMaterial;
  railwaySleeper: THREE.MeshStandardMaterial;
  railwaySteel: THREE.MeshStandardMaterial;
  mabatiSilver: THREE.MeshStandardMaterial;
  mabatiRust: THREE.MeshStandardMaterial;
  mabatiBlue: THREE.MeshStandardMaterial;
  plasterOchre: THREE.MeshStandardMaterial;
  plasterCream: THREE.MeshStandardMaterial;
  plasterTerracotta: THREE.MeshStandardMaterial;
  plasterMint: THREE.MeshStandardMaterial;
  plasterConcrete: THREE.MeshStandardMaterial;
  darkSteel: THREE.MeshStandardMaterial;
  trussSteel: THREE.MeshStandardMaterial;
  balconyRailBlue: THREE.MeshStandardMaterial;
  mukwanoBlue: THREE.MeshStandardMaterial;
  mukwanoOrange: THREE.MeshStandardMaterial;
  shutterGrey: THREE.MeshStandardMaterial;
  windowGlass: THREE.MeshStandardMaterial;
  warmInteriorEmissive: THREE.MeshStandardMaterial;
  timberPole: THREE.MeshStandardMaterial;
  timberMarket: THREE.MeshStandardMaterial;
  treeBark: THREE.MeshStandardMaterial;
  foliageGreen: THREE.MeshStandardMaterial;
  foliageDark: THREE.MeshStandardMaterial;
  tarpBlue: THREE.MeshStandardMaterial;
  tarpOrange: THREE.MeshStandardMaterial;
  tarpBeige: THREE.MeshStandardMaterial;
  umbrellaStriped: THREE.MeshStandardMaterial;
  waterTankBlack: THREE.MeshStandardMaterial;
  kioskYellow: THREE.MeshStandardMaterial;
  crateRed: THREE.MeshStandardMaterial;
  crateBlue: THREE.MeshStandardMaterial;
  crateYellow: THREE.MeshStandardMaterial;
  crateGreen: THREE.MeshStandardMaterial;
  tireRubber: THREE.MeshStandardMaterial;
  chromeTrim: THREE.MeshStandardMaterial;
  matatuWhite: THREE.MeshStandardMaterial;
  matatuLivery: THREE.MeshStandardMaterial;
  matatuBlueBand: THREE.MeshStandardMaterial;
  matatuBanner: THREE.MeshStandardMaterial;
  licensePlateYellow: THREE.MeshStandardMaterial;
  kitengeSkirtMat: THREE.MeshStandardMaterial;
  telecomRed: THREE.MeshStandardMaterial;
  telecomWhite: THREE.MeshStandardMaterial;
  headlightGlow: THREE.MeshBasicMaterial;
  taillightGlow: THREE.MeshBasicMaterial;
  indicatorAmber: THREE.MeshBasicMaterial;
  mukwanoPlaster: THREE.MeshStandardMaterial;
  mukwanoBlockwork: THREE.MeshStandardMaterial;
  mukwanoClearGlass: THREE.MeshStandardMaterial;
  mukwanoShelves: THREE.MeshStandardMaterial;
  mukwanoInteriorWall: THREE.MeshStandardMaterial;
  mukwanoSoffit: THREE.MeshStandardMaterial;
  mukwanoFrameWhite: THREE.MeshStandardMaterial;
  downlightGlow: THREE.MeshStandardMaterial;
  techPurple: THREE.MeshStandardMaterial;
  charcoalAluminum: THREE.MeshStandardMaterial;
  hardwareNavy: THREE.MeshStandardMaterial;
  weatheredCreamPlaster: THREE.MeshStandardMaterial;
  weatheredMintPlaster: THREE.MeshStandardMaterial;
  weatheredTerracottaPlaster: THREE.MeshStandardMaterial;
  weatheredOchrePlaster: THREE.MeshStandardMaterial;
  shutterDarkTeal: THREE.MeshStandardMaterial;
  wovenBasketMat: THREE.MeshStandardMaterial;
  burlapSackMat: THREE.MeshStandardMaterial;
  tarpWhiteBlue: THREE.MeshStandardMaterial;
  basinBlue: THREE.MeshStandardMaterial;
  basinGreen: THREE.MeshStandardMaterial;
  basinYellow: THREE.MeshStandardMaterial;
  basinPink: THREE.MeshStandardMaterial;
  produceTomatoRed: THREE.MeshStandardMaterial;
  produceOnionPurple: THREE.MeshStandardMaterial;
  produceCabbageGreen: THREE.MeshStandardMaterial;
  produceMatookeGreen: THREE.MeshStandardMaterial;
  produceMatookeStalk: THREE.MeshStandardMaterial;
  producePineappleYellow: THREE.MeshStandardMaterial;
  twineCordMat: THREE.MeshStandardMaterial;
  marketFloorConcreteMat: THREE.MeshStandardMaterial;
  marketPlasterBayMat: THREE.MeshStandardMaterial;
  marketSteelColumnMat: THREE.MeshStandardMaterial;
  marketGutterSteelMat: THREE.MeshStandardMaterial;
  marketPolySackPinkMat: THREE.MeshStandardMaterial;
  marketWatermelonMat: THREE.MeshStandardMaterial;
  marketBananaYellowMat: THREE.MeshStandardMaterial;
  marketClayPotMat: THREE.MeshStandardMaterial;
  dispose: () => void;
}

export function createEnvironmentMaterials(
  textures: ProceduralTextureSet,
): EnvironmentMaterialSet {
  const lateriteSoil = new THREE.MeshStandardMaterial({
    map: textures.lateriteSoil,
    roughness: 0.96,
    metalness: 0.0,
  });

  const hillGrass = new THREE.MeshStandardMaterial({
    color: 0x4f742c,
    roughness: 0.93,
    metalness: 0.0,
  });

  const jinjaHighway = new THREE.MeshStandardMaterial({
    map: textures.jinjaHighwayTarmac,
    roughness: 0.86,
    metalness: 0.04,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const paverWalkway = new THREE.MeshStandardMaterial({
    map: textures.paverTiles,
    roughness: 0.88,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const concreteCurb = new THREE.MeshStandardMaterial({
    color: 0xa69d93,
    roughness: 0.91,
    metalness: 0.02,
  });

  const curbBlackWhite = new THREE.MeshStandardMaterial({
    map: textures.blackWhiteCurb,
    roughness: 0.86,
    metalness: 0.02,
  });

  const drainConcrete = new THREE.MeshStandardMaterial({
    map: textures.concreteDrain,
    roughness: 0.92,
    metalness: 0.02,
  });

  const drainBed = new THREE.MeshStandardMaterial({
    color: 0x62564a,
    roughness: 0.95,
    metalness: 0.0,
  });

  const drainWater = new THREE.MeshStandardMaterial({
    color: 0x2f362a,
    roughness: 0.22,
    metalness: 0.16,
  });

  const ballastStone = new THREE.MeshStandardMaterial({
    color: 0x6b7280,
    roughness: 0.96,
    metalness: 0.02,
  });

  const railwaySleeper = new THREE.MeshStandardMaterial({
    color: 0x3b2a1e,
    roughness: 0.92,
    metalness: 0.02,
  });

  const railwaySteel = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.34,
    metalness: 0.86,
  });

  const mabatiSilver = new THREE.MeshStandardMaterial({
    map: textures.mabatiRoof,
    roughness: 0.46,
    metalness: 0.58,
  });

  const mabatiRust = new THREE.MeshStandardMaterial({
    map: textures.mabatiRoof,
    color: 0xb45f3e,
    roughness: 0.62,
    metalness: 0.34,
  });

  const mabatiBlue = new THREE.MeshStandardMaterial({
    map: textures.mabatiRoof,
    color: 0x255799,
    roughness: 0.48,
    metalness: 0.48,
  });

  const plasterOchre = new THREE.MeshStandardMaterial({
    color: 0xe3a869,
    roughness: 0.87,
    metalness: 0.0,
  });

  const plasterCream = new THREE.MeshStandardMaterial({
    color: 0xefdcb9,
    roughness: 0.86,
    metalness: 0.0,
  });

  const plasterTerracotta = new THREE.MeshStandardMaterial({
    color: 0xc97b5d,
    roughness: 0.89,
    metalness: 0.0,
  });

  const plasterMint = new THREE.MeshStandardMaterial({
    color: 0xb7cfc2,
    roughness: 0.87,
    metalness: 0.0,
  });

  const plasterConcrete = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.89,
    metalness: 0.02,
  });

  const darkSteel = new THREE.MeshStandardMaterial({
    color: 0x27272a,
    roughness: 0.48,
    metalness: 0.72,
  });

  const trussSteel = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.44,
    metalness: 0.76,
  });

  const balconyRailBlue = new THREE.MeshStandardMaterial({
    color: 0x1e40af,
    roughness: 0.38,
    metalness: 0.65,
  });

  const mukwanoBlue = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.54,
    metalness: 0.08,
  });

  const mukwanoOrange = new THREE.MeshStandardMaterial({
    color: 0xea580c,
    roughness: 0.6,
    metalness: 0.04,
  });

  const shutterGrey = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.48,
    metalness: 0.54,
  });

  const windowGlass = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.12,
    metalness: 0.32,
  });

  const warmInteriorEmissive = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xffb347,
    emissiveIntensity: 0.42,
    roughness: 0.35,
  });

  const timberPole = new THREE.MeshStandardMaterial({
    color: 0x563c29,
    roughness: 0.92,
    metalness: 0.0,
  });

  const timberMarket = new THREE.MeshStandardMaterial({
    map: textures.woodCounter,
    roughness: 0.86,
    metalness: 0.02,
  });

  const treeBark = new THREE.MeshStandardMaterial({
    color: 0x583f2e,
    roughness: 0.94,
    metalness: 0.0,
  });

  const foliageGreen = new THREE.MeshStandardMaterial({
    color: 0x436d16,
    roughness: 0.86,
    metalness: 0.0,
  });

  const foliageDark = new THREE.MeshStandardMaterial({
    color: 0x2f5314,
    roughness: 0.9,
    metalness: 0.0,
  });

  const tarpBlue = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.76,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });

  const tarpOrange = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.78,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });

  const tarpBeige = new THREE.MeshStandardMaterial({
    color: 0xcab28b,
    roughness: 0.86,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const umbrellaStriped = new THREE.MeshStandardMaterial({
    map: textures.stripedUmbrella,
    roughness: 0.76,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const waterTankBlack = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.42,
    metalness: 0.08,
  });

  const kioskYellow = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.42,
    metalness: 0.24,
  });

  const crateRed = new THREE.MeshStandardMaterial({
    color: 0xc22020,
    roughness: 0.52,
    metalness: 0.05,
  });

  const crateBlue = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.52,
    metalness: 0.05,
  });

  const crateYellow = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.5,
    metalness: 0.05,
  });

  const crateGreen = new THREE.MeshStandardMaterial({
    color: 0x15803d,
    roughness: 0.52,
    metalness: 0.05,
  });

  const tireRubber = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.85,
    metalness: 0.04,
  });

  const chromeTrim = new THREE.MeshStandardMaterial({
    color: 0xb0b8c2,
    roughness: 0.24,
    metalness: 0.88,
  });

  const matatuWhite = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.34,
    metalness: 0.16,
  });

  const matatuLivery = new THREE.MeshStandardMaterial({
    map: textures.matatuLivery,
    roughness: 0.34,
    metalness: 0.16,
  });

  const matatuBlueBand = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.4,
    metalness: 0.15,
  });

  const matatuBanner = new THREE.MeshStandardMaterial({
    map: textures.matatuWindshieldBanner,
    roughness: 0.38,
    metalness: 0.1,
  });

  const licensePlateYellow = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.38,
    metalness: 0.12,
  });

  const kitengeSkirtMat = new THREE.MeshStandardMaterial({
    map: textures.kitengeSkirt,
    roughness: 0.86,
    metalness: 0.0,
  });

  const telecomRed = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.48,
    metalness: 0.42,
  });

  const telecomWhite = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.48,
    metalness: 0.32,
  });

  const headlightGlow = new THREE.MeshBasicMaterial({
    color: 0xfef9c3,
  });

  const taillightGlow = new THREE.MeshBasicMaterial({
    color: 0xef4444,
  });

  const indicatorAmber = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
  });

  const mukwanoPlaster = new THREE.MeshStandardMaterial({
    map: textures.plasterWeathered,
    roughness: 0.88,
    metalness: 0.0,
  });

  const mukwanoBlockwork = new THREE.MeshStandardMaterial({
    map: textures.concreteBlockWall,
    roughness: 0.92,
    metalness: 0.02,
  });

  // Lightweight single-pass semi-transparent storefront glass (avoids transmission multi-pass cost)
  const mukwanoClearGlass = new THREE.MeshStandardMaterial({
    color: 0x9ec5e6,
    roughness: 0.08,
    metalness: 0.36,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
  });

  const mukwanoShelves = new THREE.MeshStandardMaterial({
    map: textures.shopInteriorShelves,
    emissive: 0xffb866,
    emissiveMap: textures.shopInteriorShelves,
    emissiveIntensity: 0.24,
    roughness: 0.58,
    metalness: 0.08,
  });

  const mukwanoInteriorWall = new THREE.MeshStandardMaterial({
    color: 0x5c432b,
    emissive: 0xffa73b,
    emissiveIntensity: 0.28,
    roughness: 0.78,
    metalness: 0.0,
  });

  const mukwanoSoffit = new THREE.MeshStandardMaterial({
    color: 0xf0e2c6,
    roughness: 0.84,
    metalness: 0.0,
  });

  const mukwanoFrameWhite = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.42,
    metalness: 0.16,
  });

  const downlightGlow = new THREE.MeshStandardMaterial({
    color: 0xfff7ed,
    emissive: 0xffcc70,
    emissiveIntensity: 1.05,
    roughness: 0.2,
  });

  const techPurple = new THREE.MeshStandardMaterial({
    color: 0x6d28d9,
    roughness: 0.52,
    metalness: 0.08,
  });

  const charcoalAluminum = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    roughness: 0.36,
    metalness: 0.68,
  });

  const hardwareNavy = new THREE.MeshStandardMaterial({
    color: 0x1e3a8a,
    roughness: 0.44,
    metalness: 0.38,
  });

  const weatheredCreamPlaster = new THREE.MeshStandardMaterial({
    map: textures.plasterWeatheredCream,
    roughness: 0.88,
    metalness: 0.0,
  });

  const weatheredMintPlaster = new THREE.MeshStandardMaterial({
    map: textures.plasterWeatheredMint,
    roughness: 0.88,
    metalness: 0.0,
  });

  const weatheredTerracottaPlaster = new THREE.MeshStandardMaterial({
    map: textures.plasterWeatheredTerracotta,
    roughness: 0.89,
    metalness: 0.0,
  });

  const weatheredOchrePlaster = new THREE.MeshStandardMaterial({
    map: textures.plasterWeathered,
    roughness: 0.88,
    metalness: 0.0,
  });

  const shutterDarkTeal = new THREE.MeshStandardMaterial({
    color: 0x334155,
    roughness: 0.46,
    metalness: 0.56,
  });

  // Roadside Market Stall Materials (isolated from commercial buildings)
  const wovenBasketMat = new THREE.MeshStandardMaterial({
    map: textures.wovenBasket,
    roughness: 0.88,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  const burlapSackMat = new THREE.MeshStandardMaterial({
    map: textures.burlapSack,
    roughness: 0.94,
    metalness: 0.0,
  });

  const tarpWhiteBlue = new THREE.MeshStandardMaterial({
    map: textures.whiteBlueTarp,
    roughness: 0.8,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const basinBlue = new THREE.MeshStandardMaterial({
    color: 0x1d4ed8,
    roughness: 0.34,
    metalness: 0.06,
    side: THREE.DoubleSide,
  });

  const basinGreen = new THREE.MeshStandardMaterial({
    color: 0x15803d,
    roughness: 0.34,
    metalness: 0.06,
    side: THREE.DoubleSide,
  });

  const basinYellow = new THREE.MeshStandardMaterial({
    color: 0xeab308,
    roughness: 0.36,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  const basinPink = new THREE.MeshStandardMaterial({
    color: 0xdb2777,
    roughness: 0.36,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });

  const produceTomatoRed = new THREE.MeshStandardMaterial({
    color: 0xdc2626,
    roughness: 0.38,
    metalness: 0.02,
  });

  const produceOnionPurple = new THREE.MeshStandardMaterial({
    color: 0x86198f,
    roughness: 0.62,
    metalness: 0.02,
  });

  const produceCabbageGreen = new THREE.MeshStandardMaterial({
    color: 0x4d7c0f,
    roughness: 0.72,
    metalness: 0.0,
  });

  const produceMatookeGreen = new THREE.MeshStandardMaterial({
    color: 0x65a30d,
    roughness: 0.64,
    metalness: 0.02,
  });

  const produceMatookeStalk = new THREE.MeshStandardMaterial({
    color: 0x4a5d23,
    roughness: 0.86,
    metalness: 0.0,
  });

  const producePineappleYellow = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.72,
    metalness: 0.02,
  });

  const twineCordMat = new THREE.MeshStandardMaterial({
    color: 0xb89b72,
    roughness: 0.94,
    metalness: 0.0,
  });

  // Main Market Hall Materials (isolated from commercial buildings & roadside stalls)
  const marketFloorConcreteMat = new THREE.MeshStandardMaterial({
    map: textures.marketConcreteFloor,
    roughness: 0.91,
    metalness: 0.02,
  });

  const marketPlasterBayMat = new THREE.MeshStandardMaterial({
    color: 0xc8a26e,
    roughness: 0.88,
    metalness: 0.0,
  });

  const marketSteelColumnMat = new THREE.MeshStandardMaterial({
    color: 0x9b4d35,
    roughness: 0.48,
    metalness: 0.56,
  });

  const marketGutterSteelMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    roughness: 0.36,
    metalness: 0.72,
  });

  const marketPolySackPinkMat = new THREE.MeshStandardMaterial({
    map: textures.marketPolySackPink,
    roughness: 0.78,
    metalness: 0.02,
  });

  const marketWatermelonMat = new THREE.MeshStandardMaterial({
    color: 0x2e6b24,
    roughness: 0.58,
    metalness: 0.02,
  });

  const marketBananaYellowMat = new THREE.MeshStandardMaterial({
    color: 0xead032,
    roughness: 0.62,
    metalness: 0.02,
  });

  const marketClayPotMat = new THREE.MeshStandardMaterial({
    color: 0x8b4528,
    roughness: 0.84,
    metalness: 0.02,
  });

  const allMats: THREE.Material[] = [
    lateriteSoil,
    hillGrass,
    jinjaHighway,
    paverWalkway,
    concreteCurb,
    curbBlackWhite,
    drainConcrete,
    drainBed,
    drainWater,
    ballastStone,
    railwaySleeper,
    railwaySteel,
    mabatiSilver,
    mabatiRust,
    mabatiBlue,
    plasterOchre,
    plasterCream,
    plasterTerracotta,
    plasterMint,
    plasterConcrete,
    darkSteel,
    trussSteel,
    balconyRailBlue,
    mukwanoBlue,
    mukwanoOrange,
    shutterGrey,
    windowGlass,
    warmInteriorEmissive,
    timberPole,
    timberMarket,
    treeBark,
    foliageGreen,
    foliageDark,
    tarpBlue,
    tarpOrange,
    tarpBeige,
    umbrellaStriped,
    waterTankBlack,
    kioskYellow,
    crateRed,
    crateBlue,
    crateYellow,
    crateGreen,
    tireRubber,
    chromeTrim,
    matatuWhite,
    matatuLivery,
    matatuBlueBand,
    matatuBanner,
    licensePlateYellow,
    kitengeSkirtMat,
    telecomRed,
    telecomWhite,
    headlightGlow,
    taillightGlow,
    indicatorAmber,
    mukwanoPlaster,
    mukwanoBlockwork,
    mukwanoClearGlass,
    mukwanoShelves,
    mukwanoInteriorWall,
    mukwanoSoffit,
    mukwanoFrameWhite,
    downlightGlow,
    techPurple,
    charcoalAluminum,
    hardwareNavy,
    weatheredCreamPlaster,
    weatheredMintPlaster,
    weatheredTerracottaPlaster,
    weatheredOchrePlaster,
    shutterDarkTeal,
    wovenBasketMat,
    burlapSackMat,
    tarpWhiteBlue,
    basinBlue,
    basinGreen,
    basinYellow,
    basinPink,
    produceTomatoRed,
    produceOnionPurple,
    produceCabbageGreen,
    produceMatookeGreen,
    produceMatookeStalk,
    producePineappleYellow,
    twineCordMat,
    marketFloorConcreteMat,
    marketPlasterBayMat,
    marketSteelColumnMat,
    marketGutterSteelMat,
    marketPolySackPinkMat,
    marketWatermelonMat,
    marketBananaYellowMat,
    marketClayPotMat,
  ];

  return {
    lateriteSoil,
    hillGrass,
    jinjaHighway,
    paverWalkway,
    concreteCurb,
    curbBlackWhite,
    drainConcrete,
    drainBed,
    drainWater,
    ballastStone,
    railwaySleeper,
    railwaySteel,
    mabatiSilver,
    mabatiRust,
    mabatiBlue,
    plasterOchre,
    plasterCream,
    plasterTerracotta,
    plasterMint,
    plasterConcrete,
    darkSteel,
    trussSteel,
    balconyRailBlue,
    mukwanoBlue,
    mukwanoOrange,
    shutterGrey,
    windowGlass,
    warmInteriorEmissive,
    timberPole,
    timberMarket,
    treeBark,
    foliageGreen,
    foliageDark,
    tarpBlue,
    tarpOrange,
    tarpBeige,
    umbrellaStriped,
    waterTankBlack,
    kioskYellow,
    crateRed,
    crateBlue,
    crateYellow,
    crateGreen,
    tireRubber,
    chromeTrim,
    matatuWhite,
    matatuLivery,
    matatuBlueBand,
    matatuBanner,
    licensePlateYellow,
    kitengeSkirtMat,
    telecomRed,
    telecomWhite,
    headlightGlow,
    taillightGlow,
    indicatorAmber,
    mukwanoPlaster,
    mukwanoBlockwork,
    mukwanoClearGlass,
    mukwanoShelves,
    mukwanoInteriorWall,
    mukwanoSoffit,
    mukwanoFrameWhite,
    downlightGlow,
    techPurple,
    charcoalAluminum,
    hardwareNavy,
    weatheredCreamPlaster,
    weatheredMintPlaster,
    weatheredTerracottaPlaster,
    weatheredOchrePlaster,
    shutterDarkTeal,
    wovenBasketMat,
    burlapSackMat,
    tarpWhiteBlue,
    basinBlue,
    basinGreen,
    basinYellow,
    basinPink,
    produceTomatoRed,
    produceOnionPurple,
    produceCabbageGreen,
    produceMatookeGreen,
    produceMatookeStalk,
    producePineappleYellow,
    twineCordMat,
    marketFloorConcreteMat,
    marketPlasterBayMat,
    marketSteelColumnMat,
    marketGutterSteelMat,
    marketPolySackPinkMat,
    marketWatermelonMat,
    marketBananaYellowMat,
    marketClayPotMat,
    dispose: () => {
      allMats.forEach((m) => m.dispose());
    },
  };
}
