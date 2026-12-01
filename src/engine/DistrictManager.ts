import * as THREE from 'three';
import { AssetManager } from './AssetManager';
import { createEnvironmentMaterials, EnvironmentMaterialSet } from './EnvironmentMaterials';
import { ProceduralTextureSet } from './ProceduralTextures';

export interface DistrictHandle {
  root: THREE.Group;
  materials: EnvironmentMaterialSet;
  setEveningFactor: (t: number) => void;
  dispose: () => void;
}

function createParkedBodaMesh(
  mats: EnvironmentMaterialSet,
  tankColor: number,
): THREE.Group {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: tankColor,
    roughness: 0.3,
    metalness: 0.36,
  });

  for (const wx of [-0.56, 0.56]) {
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.068, 10, 18), mats.tireRubber);
    tire.position.set(wx, 0.318, 0);
    tire.castShadow = true;
    g.add(tire);

    const rimRing = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.016, 8, 18), mats.chromeTrim);
    rimRing.position.set(wx, 0.318, 0);
    g.add(rimRing);

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.1, 10), mats.chromeTrim);
    hub.rotation.x = Math.PI / 2;
    hub.position.set(wx, 0.318, 0);
    g.add(hub);

    // Subtle spoke disc
    const spokes = new THREE.Mesh(
      new THREE.CylinderGeometry(0.175, 0.175, 0.014, 12),
      mats.chromeTrim,
    );
    spokes.rotation.x = Math.PI / 2;
    spokes.position.set(wx, 0.318, 0);
    g.add(spokes);
  }

  // Front & rear mudguards
  const frontFender = new THREE.Mesh(
    new THREE.CylinderGeometry(0.29, 0.29, 0.13, 12, 1, true, -0.7, 1.4),
    bodyMat,
  );
  frontFender.position.set(0.56, 0.34, 0);
  g.add(frontFender);

  const rearFender = new THREE.Mesh(
    new THREE.CylinderGeometry(0.29, 0.29, 0.14, 12, 1, true, Math.PI - 0.9, 1.3),
    mats.darkSteel,
  );
  rearFender.position.set(-0.56, 0.36, 0);
  g.add(rearFender);

  // Engine block & silver exhaust pipe
  const engine = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.26, 0.24), mats.chromeTrim);
  engine.position.set(0.05, 0.44, 0);
  engine.castShadow = true;
  g.add(engine);

  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.045, 0.68, 10), mats.chromeTrim);
  exhaust.rotation.z = Math.PI / 2 - 0.06;
  exhaust.position.set(-0.26, 0.35, 0.14);
  g.add(exhaust);

  // Frame, sculpted fuel tank & padded seat
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.16, 0.2), mats.darkSteel);
  chassis.position.set(-0.04, 0.58, 0);
  chassis.castShadow = true;
  g.add(chassis);

  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.2, 0.26), bodyMat);
  tank.position.set(0.22, 0.75, 0);
  tank.rotation.z = -0.08;
  tank.castShadow = true;
  g.add(tank);

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.12, 0.26), mats.tireRubber);
  seat.position.set(-0.24, 0.72, 0);
  seat.castShadow = true;
  g.add(seat);

  const rearRack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.24), mats.chromeTrim);
  rearRack.position.set(-0.62, 0.74, 0);
  g.add(rearRack);

  // Dual telescopic front forks & handlebars
  for (const fz of [-0.07, 0.07]) {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 0.68, 8), mats.chromeTrim);
    fork.position.set(0.45, 0.61, fz);
    fork.rotation.z = 0.28;
    g.add(fork);
  }

  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.64, 8), mats.chromeTrim);
  handlebar.rotation.x = Math.PI / 2;
  handlebar.position.set(0.38, 0.92, 0);
  g.add(handlebar);

  // Round chrome headlamp & amber turn indicators
  const headlampHousing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.065, 0.09, 12),
    mats.chromeTrim,
  );
  headlampHousing.rotation.z = Math.PI / 2;
  headlampHousing.position.set(0.55, 0.81, 0);
  g.add(headlampHousing);

  const headlamp = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), mats.headlightGlow);
  headlamp.position.set(0.59, 0.81, 0);
  g.add(headlamp);

  for (const iz of [-0.14, 0.14]) {
    const ind = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 6), mats.indicatorAmber);
    ind.position.set(0.54, 0.82, iz);
    g.add(ind);
  }

  return g;
}

function createParkedMatatuMesh(mats: EnvironmentMaterialSet): THREE.Group {
  const g = new THREE.Group();

  // Lower Toyota HiAce body with white + Kampala blue checkered waist livery
  const lower = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.96, 1.76), mats.matatuLivery);
  lower.position.y = 0.74;
  lower.castShadow = true;
  lower.receiveShadow = true;
  g.add(lower);

  // Upper cabin & tinted window wrap
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.98, 0.72, 1.68), mats.matatuWhite);
  cabin.position.set(-0.14, 1.54, 0);
  cabin.castShadow = true;
  g.add(cabin);

  // Sloped front cab nose / windshield
  const frontCab = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.66, 1.64), mats.matatuWhite);
  frontCab.position.set(1.88, 1.48, 0);
  frontCab.rotation.z = -0.22;
  g.add(frontCab);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 1.48), mats.windowGlass);
  windshield.position.set(2.06, 1.48, 0);
  windshield.rotation.z = -0.22;
  g.add(windshield);

  // KAMPALA - JINJA blue windshield sunstrip banner
  const sunstrip = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 0.15), mats.matatuBanner);
  sunstrip.rotation.y = Math.PI / 2;
  sunstrip.rotation.x = 0.22;
  sunstrip.position.set(2.05, 1.68, 0);
  g.add(sunstrip);

  // Side tinted passenger windows with pillars
  const sideWindows = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.44, 1.71), mats.windowGlass);
  sideWindows.position.set(-0.15, 1.52, 0);
  g.add(sideWindows);

  // Roof carrier rack with perimeter rails
  const roofRack = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.06, 1.36), mats.darkSteel);
  roofRack.position.set(-0.22, 1.93, 0);
  g.add(roofRack);
  const rackRail = new THREE.Mesh(new THREE.BoxGeometry(2.88, 0.08, 1.38), mats.chromeTrim);
  rackRail.position.set(-0.22, 1.97, 0);
  rackRail.scale.set(1, 0.5, 1);
  g.add(rackRail);

  // Front & rear bumpers + yellow Ugandan license plates
  const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.22, 1.78), mats.darkSteel);
  frontBumper.position.set(2.18, 0.36, 0);
  g.add(frontBumper);

  const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 1.76), mats.darkSteel);
  rearBumper.position.set(-2.18, 0.36, 0);
  g.add(rearBumper);

  const frontPlate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.11, 0.42), mats.licensePlateYellow);
  frontPlate.position.set(2.27, 0.38, 0);
  g.add(frontPlate);

  const rearPlate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.11, 0.42), mats.licensePlateYellow);
  rearPlate.position.set(-2.24, 0.54, 0);
  g.add(rearPlate);

  // Side wing mirrors
  for (const mz of [-0.94, 0.94]) {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.08), mats.darkSteel);
    mirror.position.set(1.88, 1.24, mz);
    g.add(mirror);
  }

  // Wheels + silver hubcaps
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 14);
  const rimGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.24, 12);
  for (const wx of [-1.3, 1.32]) {
    for (const wz of [-0.82, 0.82]) {
      const wheel = new THREE.Mesh(wheelGeo, mats.tireRubber);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.32, wz);
      wheel.castShadow = true;
      g.add(wheel);

      const rim = new THREE.Mesh(rimGeo, mats.chromeTrim);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(wx, 0.32, wz);
      g.add(rim);
    }
  }

  // Headlights, indicators & taillights
  for (const lz of [-0.6, 0.6]) {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.24), mats.headlightGlow);
    hl.position.set(2.19, 0.66, lz);
    g.add(hl);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.18), mats.taillightGlow);
    tl.position.set(-2.19, 0.74, lz);
    g.add(tl);
  }

  return g;
}

function buildMukwanoSuperDukaBuilding(
  mats: EnvironmentMaterialSet,
  textures: ProceduralTextureSet,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T,
  width = 9.4,
  depth = 4.6,
): THREE.Group {
  const g = new THREE.Group();
  g.name = 'mukwano_super_duka_building';

  const plinthH = 0.18;
  const groundH = 3.25;
  const upperH = 2.95;
  const totalH = groundH + upperH; // 6.20 above plinth top (y = 6.38 world)
  const frontVerandaZ = depth / 2 + 1.24; // +3.54
  const slabEdgeZ = depth / 2 + 1.38; // +3.68
  const groundFrontZ = depth / 2; // +2.30
  const groundBackWallZ = groundFrontZ - 1.22; // +1.08 (1.22m deep recessed alcove)
  const upperGlassZ = depth / 2 - 0.38; // +1.92
  const upperBackWallZ = upperGlassZ - 1.12; // +0.80 (1.12m deep interior gallery behind glass)

  // Shared reusable geometries to minimize draw-call setup & GPU allocations
  const downlightBezelGeo = trackGeo(new THREE.CylinderGeometry(0.11, 0.12, 0.025, 12));
  const downlightBulbGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 12));
  const shelfPostGeo = trackGeo(new THREE.BoxGeometry(0.04, 1.98, 0.04));
  const shelfPlankGeo = trackGeo(new THREE.BoxGeometry(2.65, 0.03, 0.3));
  const boxSmallGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.2, 0.14));
  const tinGeo = trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.18, 10));
  const balusterGeo = trackGeo(new THREE.BoxGeometry(0.032, 0.82, 0.032));
  const colBaseGeo = trackGeo(new THREE.BoxGeometry(0.36, 0.16, 0.36));
  const colCapGeo = trackGeo(new THREE.BoxGeometry(0.34, 0.14, 0.34));
  const bracketStrutGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.06, 1.32));

  const addDownlight = (x: number, y: number, z: number) => {
    const bezel = new THREE.Mesh(downlightBezelGeo, mats.darkSteel);
    bezel.position.set(x, y, z);
    g.add(bezel);
    const bulb = new THREE.Mesh(downlightBulbGeo, mats.downlightGlow);
    bulb.position.set(x, y - 0.008, z);
    g.add(bulb);
  };

  const addInteriorShelfRack = (
    cx: number,
    baseY: number,
    cz: number,
    productMats: THREE.MeshStandardMaterial[],
  ) => {
    for (const px of [-1.28, 0, 1.28]) {
      for (const pz of [-0.12, 0.12]) {
        const post = new THREE.Mesh(shelfPostGeo, mats.darkSteel);
        post.position.set(cx + px, baseY + 0.99, cz + pz);
        g.add(post);
      }
    }
    const plankLevels = [0.36, 0.88, 1.4, 1.92];
    plankLevels.forEach((ly, lvlIdx) => {
      const plank = new THREE.Mesh(shelfPlankGeo, mats.shutterGrey);
      plank.position.set(cx, baseY + ly, cz);
      g.add(plank);
      if (lvlIdx < 3) {
        for (let k = -5; k <= 5; k += 2) {
          const itemMat = productMats[(Math.abs(k) + lvlIdx) % productMats.length];
          const useTin = (k + lvlIdx) % 2 === 0;
          const item = new THREE.Mesh(useTin ? tinGeo : boxSmallGeo, itemMat);
          item.position.set(cx + k * 0.21, baseY + ly + 0.11, cz + 0.02);
          g.add(item);
        }
      }
    });
  };

  // =========================================================================
  // 1. VERANDA CONCRETE PLINTH & STEPPED STRUCTURAL COLUMNS
  // =========================================================================
  const plinth = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.52, plinthH, depth + 1.58)),
    mats.concreteCurb,
  );
  plinth.position.set(0, plinthH / 2, 0.58);
  plinth.receiveShadow = true;
  g.add(plinth);

  // Subtle front curb lip along veranda step
  const stepLip = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.54, 0.04, 0.1)),
    mats.shutterGrey,
  );
  stepLip.position.set(0, plinthH + 0.005, 0.58 + (depth + 1.58) / 2 - 0.04);
  g.add(stepLip);

  // Four full-height square plastered columns (ground + upper balcony)
  const colXs = [-width / 2 + 0.28, -width / 6, width / 6, width / 2 - 0.28];
  const groundColGeo = trackGeo(new THREE.BoxGeometry(0.28, groundH, 0.28));
  const upperBaseY = plinthH + groundH + 0.07; // 3.50 (flush on balconySlab top)
  const upperClearH = totalH - groundH - 0.07; // 2.88 up to roofBaseY (6.38)
  const upperColGeo = trackGeo(new THREE.BoxGeometry(0.26, upperClearH, 0.26));

  for (const cx of colXs) {
    // Ground column + plinth pad + capital
    const gCol = new THREE.Mesh(groundColGeo, mats.mukwanoPlaster);
    gCol.position.set(cx, plinthH + groundH / 2, frontVerandaZ);
    gCol.castShadow = true;
    gCol.receiveShadow = true;
    g.add(gCol);

    const basePad = new THREE.Mesh(colBaseGeo, mats.concreteCurb);
    basePad.position.set(cx, plinthH + 0.08, frontVerandaZ);
    g.add(basePad);

    const gCap = new THREE.Mesh(colCapGeo, mats.mukwanoPlaster);
    gCap.position.set(cx, plinthH + groundH - 0.14, frontVerandaZ);
    g.add(gCap);

    // Upper balcony column + base + capital
    const uCol = new THREE.Mesh(upperColGeo, mats.mukwanoPlaster);
    uCol.position.set(cx, upperBaseY + upperClearH / 2, frontVerandaZ);
    uCol.castShadow = true;
    uCol.receiveShadow = true;
    g.add(uCol);

    const uBase = new THREE.Mesh(colBaseGeo, mats.concreteCurb);
    uBase.position.set(cx, upperBaseY + 0.08, frontVerandaZ);
    g.add(uBase);

    const uCap = new THREE.Mesh(colCapGeo, mats.mukwanoPlaster);
    uCap.position.set(cx, plinthH + totalH - 0.07, frontVerandaZ);
    g.add(uCap);
  }

  // =========================================================================
  // 2. GROUND FLOOR: RECESSED SHOP ALCOVES, SHELFS, OPEN DOORS & SHUTTERS
  // =========================================================================
  const rearCoreDepth = groundBackWallZ - -depth / 2; // 3.38m
  const rearCoreCenterZ = (-depth / 2 + groundBackWallZ) / 2;

  // Rear masonry volume behind the recessed shop interiors
  const groundCore = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width, groundH, rearCoreDepth)),
    mats.mukwanoPlaster,
  );
  groundCore.position.set(0, plinthH + groundH / 2, rearCoreCenterZ);
  groundCore.castShadow = true;
  groundCore.receiveShadow = true;
  g.add(groundCore);

  // Side exterior wing walls + central party-wall pier framing the 2 deep ground shop alcoves
  const alcoveDepth = groundFrontZ - groundBackWallZ; // 1.22m
  const alcoveMidZ = (groundFrontZ + groundBackWallZ) / 2;
  const sidePierGeo = trackGeo(new THREE.BoxGeometry(0.32, groundH, alcoveDepth + 0.06));
  for (const sx of [-width / 2 + 0.16, width / 2 - 0.16]) {
    const pier = new THREE.Mesh(sidePierGeo, mats.mukwanoPlaster);
    pier.position.set(sx, plinthH + groundH / 2, alcoveMidZ);
    pier.castShadow = true;
    pier.receiveShadow = true;
    g.add(pier);
  }

  const centerPier = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.36, groundH, alcoveDepth + 0.08)),
    mats.mukwanoPlaster,
  );
  centerPier.position.set(0, plinthH + groundH / 2, alcoveMidZ);
  centerPier.castShadow = true;
  centerPier.receiveShadow = true;
  g.add(centerPier);

  // Ground shopfront lintel wall above doorways (y = 2.68 to groundH)
  const lintelH = groundH - 2.52;
  const lintelBand = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width, lintelH, alcoveDepth + 0.08)),
    mats.mukwanoPlaster,
  );
  lintelBand.position.set(0, plinthH + 2.52 + lintelH / 2, alcoveMidZ);
  lintelBand.castShadow = true;
  g.add(lintelBand);

  // Interior warm ceiling soffit inside both ground bays
  const alcoveCeiling = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width - 0.66, 0.06, alcoveDepth)),
    mats.mukwanoSoffit,
  );
  alcoveCeiling.position.set(0, plinthH + 2.49, alcoveMidZ);
  g.add(alcoveCeiling);

  // Build both Ground Floor Commercial Bays: Left (Hardware) & Right (Tech & Salon)
  const bayCenters = [-width * 0.25, width * 0.25];
  const bayOpeningW = 3.92;
  const doorOpenW = 1.92;
  const doorH = 2.38;

  const sideShelfGeo = trackGeo(new THREE.PlaneGeometry(alcoveDepth - 0.08, 2.34));
  const backShelfGeo = trackGeo(new THREE.PlaneGeometry(bayOpeningW - 0.16, 2.34));
  const backWallInteriorGeo = trackGeo(new THREE.PlaneGeometry(bayOpeningW + 0.12, 2.48));
  const jambGeo = trackGeo(new THREE.BoxGeometry(0.08, doorH + 0.06, 0.12));
  const mullionGeo = trackGeo(new THREE.BoxGeometry(0.06, doorH + 0.06, 0.09));
  const transomBarGeo = trackGeo(new THREE.BoxGeometry(bayOpeningW, 0.07, 0.11));
  const sideGlassGeo = trackGeo(new THREE.PlaneGeometry(0.84, 1.92));
  const doorLeafFrameGeo = trackGeo(new THREE.BoxGeometry(0.86, 2.04, 0.045));
  const doorLeafGlassGeo = trackGeo(new THREE.PlaneGeometry(0.72, 1.24));
  const doorKickGeo = trackGeo(new THREE.BoxGeometry(0.78, 0.52, 0.055));
  const shutterHousingGeo = trackGeo(new THREE.BoxGeometry(2.16, 0.3, 0.24));
  const shutterRibGeo = trackGeo(new THREE.BoxGeometry(2.12, 0.025, 0.255));
  const shutterTrackGeo = trackGeo(new THREE.BoxGeometry(0.055, doorH - 0.28, 0.08));

  bayCenters.forEach((bx, idx) => {
    const isLeftHardware = idx === 0;

    // Warm lit interior rear backdrop + shelf graphics
    const backWall = new THREE.Mesh(backWallInteriorGeo, mats.mukwanoInteriorWall);
    backWall.position.set(bx, plinthH + 1.24, groundBackWallZ + 0.015);
    g.add(backWall);

    const backShelfTexPlane = new THREE.Mesh(backShelfGeo, mats.mukwanoShelves);
    backShelfTexPlane.position.set(bx, plinthH + 1.2, groundBackWallZ + 0.035);
    g.add(backShelfTexPlane);

    // Side interior shelf walls for rich parallax from angled views
    for (const dir of [-1, 1]) {
      const sideShelf = new THREE.Mesh(sideShelfGeo, mats.mukwanoShelves);
      sideShelf.position.set(bx + dir * (bayOpeningW / 2 - 0.06), plinthH + 1.2, alcoveMidZ);
      sideShelf.rotation.y = dir === -1 ? Math.PI / 2 : -Math.PI / 2;
      g.add(sideShelf);
    }

    // 3D retail shelving rack + stocked merchandise inside the alcove
    addInteriorShelfRack(
      bx,
      plinthH,
      groundBackWallZ + 0.28,
      isLeftHardware
        ? [mats.crateRed, mats.crateYellow, mats.crateBlue, mats.mukwanoFrameWhite]
        : [mats.crateBlue, mats.mukwanoFrameWhite, mats.kioskYellow, mats.crateRed],
    );

    // Shop interior sales counter desk
    const counter = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.38, 0.88, 0.44)),
      mats.timberMarket,
    );
    counter.position.set(bx + (isLeftHardware ? 0.96 : -0.96), plinthH + 0.44, groundFrontZ - 0.42);
    counter.castShadow = true;
    counter.receiveShadow = true;
    g.add(counter);

    // Interior recessed ceiling downlights
    addDownlight(bx - 0.85, plinthH + 2.46, alcoveMidZ + 0.15);
    addDownlight(bx + 0.85, plinthH + 2.46, alcoveMidZ + 0.15);

    // Blue aluminum shopfront portal frame (outer jambs, inner door jambs, header & transoms)
    for (const jx of [bx - bayOpeningW / 2 + 0.04, bx + bayOpeningW / 2 - 0.04]) {
      const outerJamb = new THREE.Mesh(jambGeo, mats.balconyRailBlue);
      outerJamb.position.set(jx, plinthH + doorH / 2, groundFrontZ);
      g.add(outerJamb);
    }
    for (const mx of [bx - doorOpenW / 2, bx + doorOpenW / 2]) {
      const doorMullion = new THREE.Mesh(mullionGeo, mats.balconyRailBlue);
      doorMullion.position.set(mx, plinthH + doorH / 2, groundFrontZ);
      g.add(doorMullion);
    }

    const headerBar = new THREE.Mesh(transomBarGeo, mats.balconyRailBlue);
    headerBar.position.set(bx, plinthH + doorH, groundFrontZ);
    g.add(headerBar);

    const midTransom = new THREE.Mesh(transomBarGeo, mats.balconyRailBlue);
    midTransom.position.set(bx, plinthH + 2.04, groundFrontZ);
    g.add(midTransom);

    // Side fixed display glass windows flanking the main entrance
    for (const sx of [bx - (bayOpeningW + doorOpenW) / 4, bx + (bayOpeningW + doorOpenW) / 4]) {
      const sGlass = new THREE.Mesh(sideGlassGeo, mats.mukwanoClearGlass);
      sGlass.position.set(sx, plinthH + 1.04, groundFrontZ);
      g.add(sGlass);
    }
    // Upper transom clear glass strip
    const transomGlass = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(bayOpeningW - 0.16, 0.3)),
      mats.mukwanoClearGlass,
    );
    transomGlass.position.set(bx, plinthH + 2.21, groundFrontZ);
    g.add(transomGlass);

    // Folded-open blue aluminum double glass doors
    for (const side of [-1, 1]) {
      const doorPivot = new THREE.Group();
      doorPivot.position.set(bx + side * (doorOpenW / 2 - 0.04), plinthH, groundFrontZ + 0.02);
      // Swung open outward ~72 degrees toward the veranda piers
      doorPivot.rotation.y = side * -1.24;

      const leafOffsetX = -side * 0.43;
      const leafBorder = new THREE.Mesh(doorLeafFrameGeo, mats.balconyRailBlue);
      leafBorder.position.set(leafOffsetX, 1.02, 0);
      doorPivot.add(leafBorder);

      const leafGlass = new THREE.Mesh(doorLeafGlassGeo, mats.mukwanoClearGlass);
      leafGlass.position.set(leafOffsetX, 1.32, 0.026);
      doorPivot.add(leafGlass);

      const leafKick = new THREE.Mesh(doorKickGeo, mats.mukwanoFrameWhite);
      leafKick.position.set(leafOffsetX, 0.3, 0);
      doorPivot.add(leafKick);

      g.add(doorPivot);
    }

    // Realistic Ribbed Rolled-Shutter Housing above entrance + vertical guide tracks
    const shutterDrum = new THREE.Mesh(shutterHousingGeo, mats.shutterGrey);
    shutterDrum.position.set(bx, plinthH + doorH - 0.12, groundFrontZ + 0.13);
    shutterDrum.castShadow = true;
    g.add(shutterDrum);

    for (const ry of [-0.08, 0, 0.08]) {
      const rib = new THREE.Mesh(shutterRibGeo, mats.darkSteel);
      rib.position.set(bx, plinthH + doorH - 0.12 + ry, groundFrontZ + 0.14);
      g.add(rib);
    }
    for (const tx of [bx - 1.04, bx + 1.04]) {
      const track = new THREE.Mesh(shutterTrackGeo, mats.shutterGrey);
      track.position.set(tx, plinthH + (doorH - 0.28) / 2, groundFrontZ + 0.08);
      g.add(track);
    }
  });

  // Ground veranda architectural merchandise & ladder accents (strictly inside plinth)
  const paintBucketGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.125, 0.3, 10));
  const bucketCols = [mats.crateRed, mats.crateYellow, mats.crateBlue, mats.mukwanoFrameWhite];
  for (let i = 0; i < 4; i++) {
    const bucket = new THREE.Mesh(paintBucketGeo, bucketCols[i]);
    bucket.position.set(-width * 0.4 + i * 0.34, plinthH + 0.15, groundFrontZ + 0.46);
    bucket.castShadow = true;
    g.add(bucket);
  }
  const stackedBucket = new THREE.Mesh(paintBucketGeo, mats.crateYellow);
  stackedBucket.position.set(-width * 0.4 + 0.17, plinthH + 0.45, groundFrontZ + 0.46);
  stackedBucket.castShadow = true;
  g.add(stackedBucket);

  // Compact aluminum A-frame hardware step-ladder leaning beside left pier
  const ladderGroup = new THREE.Group();
  const railGeo = trackGeo(new THREE.BoxGeometry(0.035, 1.38, 0.04));
  const rungGeo = trackGeo(new THREE.BoxGeometry(0.36, 0.025, 0.05));
  for (const lx of [-0.18, 0.18]) {
    const lr = new THREE.Mesh(railGeo, mats.chromeTrim);
    lr.position.set(lx, 0.68, 0);
    lr.rotation.x = -0.22;
    ladderGroup.add(lr);
  }
  for (let r = 0; r < 4; r++) {
    const rung = new THREE.Mesh(rungGeo, mats.chromeTrim);
    rung.position.set(0, 0.24 + r * 0.28, -0.04 - r * 0.06);
    ladderGroup.add(rung);
  }
  ladderGroup.position.set(-0.62, plinthH, groundFrontZ + 0.36);
  g.add(ladderGroup);

  // =========================================================================
  // 3. BALCONY SLAB, WARM SOFFIT DOWNLIGHTS & DUAL LOWER COMMERCIAL SIGNBOARDS
  // =========================================================================
  const balconyDepth = 1.56;
  const balconyCenterZ = slabEdgeZ - balconyDepth / 2;

  const balconySlab = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.44, 0.22, balconyDepth)),
    mats.concreteCurb,
  );
  balconySlab.position.set(0, plinthH + groundH - 0.04, balconyCenterZ);
  balconySlab.castShadow = true;
  balconySlab.receiveShadow = true;
  g.add(balconySlab);

  // Warm cream veranda ceiling soffit + 4 recessed soffit downlights
  const verandaSoffit = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.36, 0.03, balconyDepth - 0.12)),
    mats.mukwanoSoffit,
  );
  verandaSoffit.position.set(0, plinthH + groundH - 0.16, balconyCenterZ - 0.02);
  g.add(verandaSoffit);

  for (const dx of [-3.1, -0.8, 0.8, 3.1]) {
    addDownlight(dx, plinthH + groundH - 0.175, frontVerandaZ - 0.56);
  }

  // Orange architectural fascia trim wrapping balcony edge
  const frontBalconyOrange = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.48, 0.24, 0.08)),
    mats.mukwanoOrange,
  );
  frontBalconyOrange.position.set(0, plinthH + groundH - 0.03, slabEdgeZ + 0.02);
  g.add(frontBalconyOrange);

  for (const sx of [-width / 2 - 0.22, width / 2 + 0.22]) {
    const sideOrange = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.24, balconyDepth + 0.08)),
      mats.mukwanoOrange,
    );
    sideOrange.position.set(sx, plinthH + groundH - 0.03, balconyCenterZ);
    g.add(sideOrange);
  }

  // Lower Commercial Signboards (Kireka Hardware + Kampala Tech & Salon) in crisp housings
  const halfW = (width + 0.24) / 2;
  const lowerSignBackingMat = mats.mukwanoOrange;
  const lowerLeftMat = trackMat(
    new THREE.MeshStandardMaterial({ map: textures.signHardware, roughness: 0.42 }),
  );
  const lowerRightMat = trackMat(
    new THREE.MeshStandardMaterial({ map: textures.signElectronicsSalon, roughness: 0.42 }),
  );
  const lowerFrameGeo = trackGeo(new THREE.BoxGeometry(halfW - 0.08, 0.86, 0.12));
  const lowerFaceGeo = trackGeo(new THREE.PlaneGeometry(halfW - 0.18, 0.78));

  const leftHousing = new THREE.Mesh(lowerFrameGeo, lowerSignBackingMat);
  leftHousing.position.set(-halfW / 2, plinthH + groundH - 0.14, slabEdgeZ + 0.08);
  leftHousing.castShadow = true;
  g.add(leftHousing);

  const leftFace = new THREE.Mesh(lowerFaceGeo, lowerLeftMat);
  leftFace.position.set(-halfW / 2, plinthH + groundH - 0.14, slabEdgeZ + 0.145);
  g.add(leftFace);

  const rightHousing = new THREE.Mesh(lowerFrameGeo, lowerSignBackingMat);
  rightHousing.position.set(halfW / 2, plinthH + groundH - 0.14, slabEdgeZ + 0.08);
  rightHousing.castShadow = true;
  g.add(rightHousing);

  const rightFace = new THREE.Mesh(lowerFaceGeo, lowerRightMat);
  rightFace.position.set(halfW / 2, plinthH + groundH - 0.14, slabEdgeZ + 0.145);
  g.add(rightFace);

  // =========================================================================
  // 4. UPPER STOREY: RECESSED INTERIOR GALLERY, MULTI-PANE WINDOWS & BALCONY RAILINGS
  // =========================================================================
  const upperCoreDepth = upperBackWallZ - -depth / 2; // 3.10m
  const upperCoreCenterZ = (-depth / 2 + upperBackWallZ) / 2;

  // Rear 2nd-storey structural core
  const upperRearCore = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width, upperClearH, upperCoreDepth)),
    mats.mukwanoPlaster,
  );
  upperRearCore.position.set(0, upperBaseY + upperClearH / 2, upperCoreCenterZ);
  upperRearCore.castShadow = true;
  upperRearCore.receiveShadow = true;
  g.add(upperRearCore);

  // Side Flank Walls: Full side wing from upperBackWallZ to frontVerandaZ + Exposed Grey CMU blockwork
  const flankWallDepth = frontVerandaZ - upperBackWallZ + 0.12;
  const flankWallCenterZ = (upperBackWallZ + frontVerandaZ) / 2;
  const flankFrontPlasterGeo = trackGeo(new THREE.BoxGeometry(0.32, upperClearH, flankWallDepth));
  const flankCmuPanelGeo = trackGeo(new THREE.BoxGeometry(0.05, upperClearH - 0.14, 2.75));
  for (const side of [-1, 1]) {
    const sx = side * (width / 2 - 0.16);
    const flankWall = new THREE.Mesh(flankFrontPlasterGeo, mats.mukwanoPlaster);
    flankWall.position.set(sx, upperBaseY + upperClearH / 2, flankWallCenterZ);
    flankWall.castShadow = true;
    flankWall.receiveShadow = true;
    g.add(flankWall);

    // Exposed grey CMU concrete blockwork visible on upper side flank (matches reference!)
    const cmuSide = new THREE.Mesh(flankCmuPanelGeo, mats.mukwanoBlockwork);
    cmuSide.position.set(side * (width / 2 + 0.015), upperBaseY + upperClearH / 2, 0.55);
    g.add(cmuSide);
  }

  // East-facing circular Mukwano wall plaque on right side flank (as seen in reference)
  const sidePlaqueMat = trackMat(
    new THREE.MeshStandardMaterial({ map: textures.signMukwanoSidePlaque, roughness: 0.42 }),
  );
  const plaqueFrame = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.56, 0.56, 0.08, 20)),
    mats.mukwanoFrameWhite,
  );
  plaqueFrame.rotation.z = Math.PI / 2;
  plaqueFrame.position.set(width / 2 + 0.06, upperBaseY + 1.82, 1.08);
  g.add(plaqueFrame);

  const plaqueFace = new THREE.Mesh(
    trackGeo(new THREE.CircleGeometry(0.51, 20)),
    sidePlaqueMat,
  );
  plaqueFace.rotation.y = Math.PI / 2;
  plaqueFace.position.set(width / 2 + 0.105, upperBaseY + 1.82, 1.08);
  g.add(plaqueFace);

  // Recessed 2nd-Storey Retail Gallery (lit interior wall + textured shelving + 3D shelf racks)
  const upperInteriorWall = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(width - 0.72, upperH - 0.25)),
    mats.mukwanoInteriorWall,
  );
  upperInteriorWall.position.set(0, upperBaseY + (upperH - 0.25) / 2, upperBackWallZ + 0.02);
  g.add(upperInteriorWall);

  const upperShelfBackdrop = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(width - 0.85, 2.28)),
    mats.mukwanoShelves,
  );
  upperShelfBackdrop.position.set(0, upperBaseY + 1.18, upperBackWallZ + 0.04);
  g.add(upperShelfBackdrop);

  addInteriorShelfRack(-2.6, upperBaseY, upperBackWallZ + 0.28, [
    mats.crateBlue,
    mats.crateRed,
    mats.mukwanoFrameWhite,
    mats.crateYellow,
  ]);
  addInteriorShelfRack(0, upperBaseY, upperBackWallZ + 0.28, [
    mats.mukwanoFrameWhite,
    mats.crateYellow,
    mats.crateBlue,
    mats.crateRed,
  ]);
  addInteriorShelfRack(2.6, upperBaseY, upperBackWallZ + 0.28, [
    mats.crateRed,
    mats.crateBlue,
    mats.crateYellow,
    mats.mukwanoFrameWhite,
  ]);

  // Multi-Pane Blue Aluminum Curtain-Wall Storefront along Upper Balcony
  const storefrontW = width - 0.72; // 8.68m
  const storefrontH = 2.58;
  const upperSill = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(storefrontW, 0.07, 0.12)),
    mats.balconyRailBlue,
  );
  upperSill.position.set(0, upperBaseY + 0.04, upperGlassZ);
  g.add(upperSill);

  const upperHeader = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(storefrontW, 0.08, 0.12)),
    mats.balconyRailBlue,
  );
  upperHeader.position.set(0, upperBaseY + storefrontH, upperGlassZ);
  g.add(upperHeader);

  // Horizontal transoms splitting panes into realistic upper & lower sections
  for (const ty of [upperBaseY + 1.12, upperBaseY + 2.02]) {
    const transom = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(storefrontW, 0.05, 0.09)),
      mats.balconyRailBlue,
    );
    transom.position.set(0, ty, upperGlassZ);
    g.add(transom);
  }

  // 10 Vertical Blue Aluminum Mullions across upper facade
  const vMullionGeo = trackGeo(new THREE.BoxGeometry(0.055, storefrontH, 0.1));
  const paneCount = 9;
  for (let i = 0; i <= paneCount; i++) {
    const mx = THREE.MathUtils.lerp(-storefrontW / 2, storefrontW / 2, i / paneCount);
    const mul = new THREE.Mesh(vMullionGeo, mats.balconyRailBlue);
    mul.position.set(mx, upperBaseY + storefrontH / 2, upperGlassZ);
    g.add(mul);
  }

  // Semi-transparent glass glazing panels (leaving bay 6 open as an open balcony doorway!)
  const paneW = storefrontW / paneCount - 0.05;
  const glassPaneGeo = trackGeo(new THREE.PlaneGeometry(paneW, storefrontH - 0.1));
  for (let i = 0; i < paneCount; i++) {
    if (i === 5) continue; // Open sliding doorway to balcony
    const px = THREE.MathUtils.lerp(
      -storefrontW / 2 + storefrontW / (paneCount * 2),
      storefrontW / 2 - storefrontW / (paneCount * 2),
      i / (paneCount - 1),
    );
    const glass = new THREE.Mesh(glassPaneGeo, mats.mukwanoClearGlass);
    glass.position.set(px, upperBaseY + storefrontH / 2, upperGlassZ);
    g.add(glass);
  }

  // Open balcony door leaf slid aside at bay 5/6
  const openUpperDoor = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.86, 2.0, 0.05)),
    mats.balconyRailBlue,
  );
  openUpperDoor.position.set(1.45, upperBaseY + 1.02, upperGlassZ + 0.07);
  g.add(openUpperDoor);

  // Upper Balcony Wall Sconces on inner columns + Roof Soffit Under-Overhang & Downlights
  const sconceBackGeo = trackGeo(new THREE.BoxGeometry(0.12, 0.22, 0.06));
  const sconceGlowGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.14, 0.05));
  for (const sx of [colXs[1], colXs[2]]) {
    const sBack = new THREE.Mesh(sconceBackGeo, mats.darkSteel);
    sBack.position.set(sx, upperBaseY + 1.85, frontVerandaZ - 0.16);
    g.add(sBack);
    const sGlow = new THREE.Mesh(sconceGlowGeo, mats.downlightGlow);
    sGlow.position.set(sx, upperBaseY + 1.85, frontVerandaZ - 0.19);
    g.add(sGlow);
  }

  // Upper Balcony Ceiling Soffit & Recessed Warm Downlights
  const upperSoffit = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.32, 0.06, 1.8)),
    mats.mukwanoSoffit,
  );
  upperSoffit.position.set(0, plinthH + totalH - 0.06, frontVerandaZ - 0.72);
  g.add(upperSoffit);

  for (const dx of [-3.1, -0.8, 0.8, 3.1]) {
    addDownlight(dx, plinthH + totalH - 0.095, frontVerandaZ - 0.62);
  }

  // Bay-Framed Blue Steel Balcony Railings (never clipping through columns!)
  const addRailingSegment = (x1: number, z1: number, x2: number, z2: number, balCount: number) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);
    const railGroup = new THREE.Group();
    railGroup.position.set((x1 + x2) / 2, upperBaseY + 0.08, (z1 + z2) / 2);
    railGroup.rotation.y = angle;

    // Top, mid, bottom horizontal steel pipe rails
    for (const [ry, thick] of [
      [0.98, 0.052],
      [0.6, 0.036],
      [0.16, 0.036],
    ] as Array<[number, number]>) {
      const hRail = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(thick, thick, len)),
        mats.balconyRailBlue,
      );
      hRail.position.y = ry;
      hRail.castShadow = true;
      railGroup.add(hRail);
    }

    // Corner/end stanchion posts + evenly spaced vertical balusters
    const postGeo = trackGeo(new THREE.BoxGeometry(0.052, 1.0, 0.052));
    for (const pz of [-len / 2 + 0.03, len / 2 - 0.03]) {
      const stanchion = new THREE.Mesh(postGeo, mats.balconyRailBlue);
      stanchion.position.set(0, 0.5, pz);
      railGroup.add(stanchion);
    }
    for (let i = 1; i < balCount - 1; i++) {
      const bz = THREE.MathUtils.lerp(-len / 2 + 0.08, len / 2 - 0.08, i / (balCount - 1));
      const bal = new THREE.Mesh(balusterGeo, mats.balconyRailBlue);
      bal.position.set(0, 0.56, bz);
      railGroup.add(bal);
    }
    g.add(railGroup);
  };

  // Three front spans between the 4 columns + left & right side return railings
  addRailingSegment(colXs[0] + 0.14, frontVerandaZ + 0.02, colXs[1] - 0.14, frontVerandaZ + 0.02, 10);
  addRailingSegment(colXs[1] + 0.14, frontVerandaZ + 0.02, colXs[2] - 0.14, frontVerandaZ + 0.02, 10);
  addRailingSegment(colXs[2] + 0.14, frontVerandaZ + 0.02, colXs[3] - 0.14, frontVerandaZ + 0.02, 10);
  addRailingSegment(colXs[0], frontVerandaZ - 0.14, colXs[0], upperGlassZ + 0.18, 6);
  addRailingSegment(colXs[3], frontVerandaZ - 0.14, colXs[3], upperGlassZ + 0.18, 6);

  // Subtle shopper silhouettes along the upper balcony for living market scale
  const shirtColors = [0xf8fafc, 0xdc2626, 0x1e40af];
  const skinMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x4a2c1d, roughness: 0.65 }));
  [-width * 0.28, width * 0.22].forEach((px, idx) => {
    const fig = new THREE.Group();
    const shirtMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: shirtColors[idx % shirtColors.length],
        roughness: 0.78,
      }),
    );
    const torso = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.14, 0.54, 8)), shirtMat);
    torso.position.y = 0.92;
    fig.add(torso);
    const head = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.125, 8, 8)), skinMat);
    head.position.y = 1.32;
    fig.add(head);
    fig.position.set(px, upperBaseY + 0.1, frontVerandaZ - 0.42);
    g.add(fig);
  });

  // =========================================================================
  // 5. ORANGE PARAPET, MUKWANO CROWN SIGNAGE + BRACKETS, MABATI ROOF & SIMTANK
  // =========================================================================
  const roofBaseY = plinthH + totalH; // 6.38

  // Orange front parapet surround + white inner aluminum bezel + Mukwano Super Duka sign
  const crownSurround = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.48, 1.24, 0.22)),
    mats.mukwanoOrange,
  );
  crownSurround.position.set(0, roofBaseY + 0.56, frontVerandaZ + 0.06);
  crownSurround.castShadow = true;
  g.add(crownSurround);

  const crownWhiteBezel = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.08, 1.04, 0.08)),
    mats.mukwanoFrameWhite,
  );
  crownWhiteBezel.position.set(0, roofBaseY + 0.56, frontVerandaZ + 0.15);
  g.add(crownWhiteBezel);

  const crownSignMat = trackMat(
    new THREE.MeshStandardMaterial({ map: textures.signMukwanoCrown, roughness: 0.38 }),
  );
  const crownSignFace = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(width - 0.04, 0.96)),
    crownSignMat,
  );
  crownSignFace.position.set(0, roofBaseY + 0.56, frontVerandaZ + 0.195);
  g.add(crownSignFace);

  // Steel rear support brackets tying crown fascia back into upper roof beam
  for (const bx of [-3.4, -1.1, 1.1, 3.4]) {
    const strut = new THREE.Mesh(bracketStrutGeo, mats.darkSteel);
    strut.position.set(bx, roofBaseY + 0.42, frontVerandaZ - 0.62);
    g.add(strut);
  }

  // Stepped Orange Parapet Side Returns + galvanized roof flashing cap
  for (const side of [-1, 1]) {
    const sx = side * (width / 2 + 0.16);
    const sideFrontParapet = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 1.22, 2.2)),
      mats.mukwanoOrange,
    );
    sideFrontParapet.position.set(sx, roofBaseY + 0.55, frontVerandaZ - 0.96);
    sideFrontParapet.castShadow = true;
    g.add(sideFrontParapet);

    const sideRearParapet = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.16, 0.62, 3.6)),
      mats.mukwanoOrange,
    );
    sideRearParapet.position.set(sx, roofBaseY + 0.25, -0.52);
    g.add(sideRearParapet);

    const sideFlashing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.2, 0.05, 5.75)),
      mats.shutterGrey,
    );
    sideFlashing.position.set(sx, roofBaseY + 0.58, 0.65);
    g.add(sideFlashing);
  }

  // Front parapet top galvanized metal coping trim
  const frontCoping = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.52, 0.06, 0.26)),
    mats.shutterGrey,
  );
  frontCoping.position.set(0, roofBaseY + 1.2, frontVerandaZ + 0.06);
  g.add(frontCoping);

  // Slanted corrugated Mabati roof nestled cleanly behind parapet walls
  const roof = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.16, 0.14, depth + 0.95)),
    mats.mabatiRust,
  );
  roof.position.set(0, roofBaseY + 0.2, 0.22);
  roof.rotation.x = 0.065;
  roof.castShadow = true;
  roof.receiveShadow = true;
  g.add(roof);

  // Raised steel/masonry stand + ribbed black Kampala Simtank on roof
  const standGroup = new THREE.Group();
  const legGeo = trackGeo(new THREE.BoxGeometry(0.08, 0.44, 0.08));
  for (const lx of [-0.46, 0.46]) {
    for (const lz of [-0.46, 0.46]) {
      const leg = new THREE.Mesh(legGeo, mats.darkSteel);
      leg.position.set(lx, 0.22, lz);
      standGroup.add(leg);
    }
  }
  const tankPad = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(1.18, 0.08, 1.18)),
    mats.concreteCurb,
  );
  tankPad.position.y = 0.46;
  standGroup.add(tankPad);

  const tankBody = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.56, 0.58, 1.18, 16)),
    mats.waterTankBlack,
  );
  tankBody.position.y = 1.09;
  tankBody.castShadow = true;
  standGroup.add(tankBody);

  const tankLid = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 12)),
    mats.waterTankBlack,
  );
  tankLid.position.y = 1.7;
  standGroup.add(tankLid);

  const tankPipe = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 8)),
    mats.shutterGrey,
  );
  tankPipe.position.set(-0.6, 0.85, 0);
  standGroup.add(tankPipe);

  standGroup.position.set(width * 0.28, roofBaseY + 0.22, -0.58);
  g.add(standGroup);

  return g;
}

interface SharedCommercialGeos {
  downlightBezel: THREE.BufferGeometry;
  downlightBulb: THREE.BufferGeometry;
  sconceBack: THREE.BufferGeometry;
  sconceGlow: THREE.BufferGeometry;
  shelfPost: THREE.BufferGeometry;
  shelfPlank: THREE.BufferGeometry;
  boxSmall: THREE.BufferGeometry;
  tin: THREE.BufferGeometry;
  colBase: THREE.BufferGeometry;
  colCap: THREE.BufferGeometry;
  baluster: THREE.BufferGeometry;
  bracketStrut: THREE.BufferGeometry;
  jamb: THREE.BufferGeometry;
  mullion: THREE.BufferGeometry;
  doorLeafFrame: THREE.BufferGeometry;
  doorLeafGlass: THREE.BufferGeometry;
  doorKick: THREE.BufferGeometry;
  shutterHousing: THREE.BufferGeometry;
  shutterRib: THREE.BufferGeometry;
  shutterTrack: THREE.BufferGeometry;
  paintBucket: THREE.BufferGeometry;
  crateBox: THREE.BufferGeometry;
  tyre: THREE.BufferGeometry;
  oilDrum: THREE.BufferGeometry;
  pipePole: THREE.BufferGeometry;
  downpipe: THREE.BufferGeometry;
  simtankLeg: THREE.BufferGeometry;
  simtankPad: THREE.BufferGeometry;
  simtankBody: THREE.BufferGeometry;
  simtankLid: THREE.BufferGeometry;
  getBox: (w: number, h: number, d: number) => THREE.BufferGeometry;
  getPlane: (w: number, h: number) => THREE.BufferGeometry;
}

function createSharedCommercialGeos(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
): SharedCommercialGeos {
  const boxCache = new Map<string, THREE.BufferGeometry>();
  const planeCache = new Map<string, THREE.BufferGeometry>();

  const getBox = (w: number, h: number, d: number) => {
    const key = `${w.toFixed(3)}x${h.toFixed(3)}x${d.toFixed(3)}`;
    let geo = boxCache.get(key);
    if (!geo) {
      geo = trackGeo(new THREE.BoxGeometry(w, h, d));
      boxCache.set(key, geo);
    }
    return geo;
  };

  const getPlane = (w: number, h: number) => {
    const key = `${w.toFixed(3)}x${h.toFixed(3)}`;
    let geo = planeCache.get(key);
    if (!geo) {
      geo = trackGeo(new THREE.PlaneGeometry(w, h));
      planeCache.set(key, geo);
    }
    return geo;
  };

  return {
    downlightBezel: trackGeo(new THREE.CylinderGeometry(0.1, 0.11, 0.024, 10)),
    downlightBulb: trackGeo(new THREE.CylinderGeometry(0.075, 0.075, 0.028, 10)),
    sconceBack: trackGeo(new THREE.BoxGeometry(0.11, 0.2, 0.055)),
    sconceGlow: trackGeo(new THREE.BoxGeometry(0.075, 0.13, 0.045)),
    shelfPost: trackGeo(new THREE.BoxGeometry(0.038, 1.9, 0.038)),
    shelfPlank: trackGeo(new THREE.BoxGeometry(2.2, 0.028, 0.28)),
    boxSmall: trackGeo(new THREE.BoxGeometry(0.15, 0.18, 0.13)),
    tin: trackGeo(new THREE.CylinderGeometry(0.07, 0.07, 0.17, 8)),
    colBase: trackGeo(new THREE.BoxGeometry(0.34, 0.15, 0.34)),
    colCap: trackGeo(new THREE.BoxGeometry(0.32, 0.13, 0.32)),
    baluster: trackGeo(new THREE.BoxGeometry(0.032, 0.82, 0.032)),
    bracketStrut: trackGeo(new THREE.BoxGeometry(0.055, 0.055, 1.24)),
    jamb: trackGeo(new THREE.BoxGeometry(0.075, 2.38, 0.11)),
    mullion: trackGeo(new THREE.BoxGeometry(0.055, 2.38, 0.085)),
    doorLeafFrame: trackGeo(new THREE.BoxGeometry(0.8, 1.98, 0.042)),
    doorLeafGlass: trackGeo(new THREE.PlaneGeometry(0.66, 1.2)),
    doorKick: trackGeo(new THREE.BoxGeometry(0.72, 0.5, 0.05)),
    shutterHousing: trackGeo(new THREE.BoxGeometry(1.96, 0.28, 0.22)),
    shutterRib: trackGeo(new THREE.BoxGeometry(1.92, 0.024, 0.235)),
    shutterTrack: trackGeo(new THREE.BoxGeometry(0.05, 2.04, 0.075)),
    paintBucket: trackGeo(new THREE.CylinderGeometry(0.13, 0.115, 0.28, 10)),
    crateBox: trackGeo(new THREE.BoxGeometry(0.48, 0.28, 0.36)),
    tyre: trackGeo(new THREE.TorusGeometry(0.24, 0.09, 8, 14)),
    oilDrum: trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.62, 12)),
    pipePole: trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 1.65, 6)),
    downpipe: trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 3.35, 8)),
    simtankLeg: trackGeo(new THREE.BoxGeometry(0.075, 0.42, 0.075)),
    simtankPad: trackGeo(new THREE.BoxGeometry(1.1, 0.075, 1.1)),
    simtankBody: trackGeo(new THREE.CylinderGeometry(0.52, 0.54, 1.12, 14)),
    simtankLid: trackGeo(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 10)),
    getBox,
    getPlane,
  };
}

function addSharedDownlight(
  g: THREE.Group,
  geos: SharedCommercialGeos,
  mats: EnvironmentMaterialSet,
  x: number,
  y: number,
  z: number,
) {
  const bezel = new THREE.Mesh(geos.downlightBezel, mats.darkSteel);
  bezel.position.set(x, y, z);
  g.add(bezel);
  const bulb = new THREE.Mesh(geos.downlightBulb, mats.downlightGlow);
  bulb.position.set(x, y - 0.007, z);
  g.add(bulb);
}

function addSharedShelfRack(
  g: THREE.Group,
  geos: SharedCommercialGeos,
  mats: EnvironmentMaterialSet,
  cx: number,
  baseY: number,
  cz: number,
  productMats: THREE.MeshStandardMaterial[],
  plankWidth = 2.2,
) {
  const halfSpan = Math.min(1.06, plankWidth * 0.48);
  const plankGeo = geos.getBox(plankWidth, 0.028, 0.28);
  for (const px of [-halfSpan, 0, halfSpan]) {
    for (const pz of [-0.11, 0.11]) {
      const post = new THREE.Mesh(geos.shelfPost, mats.darkSteel);
      post.position.set(cx + px, baseY + 0.95, cz + pz);
      g.add(post);
    }
  }
  const plankLevels = [0.34, 0.84, 1.34, 1.84];
  plankLevels.forEach((ly, lvlIdx) => {
    const plank = new THREE.Mesh(plankGeo, mats.shutterGrey);
    plank.position.set(cx, baseY + ly, cz);
    g.add(plank);
    if (lvlIdx < 3) {
      for (let k = -4; k <= 4; k += 2) {
        const itemMat = productMats[(Math.abs(k) + lvlIdx) % productMats.length];
        const useTin = (k + lvlIdx) % 2 === 0;
        const item = new THREE.Mesh(useTin ? geos.tin : geos.boxSmall, itemMat);
        item.position.set(cx + k * (halfSpan * 0.21), baseY + ly + 0.1, cz + 0.02);
        g.add(item);
      }
    }
  });
}

function buildKampalaTechTwoStoreyBuilding(
  mats: EnvironmentMaterialSet,
  textures: ProceduralTextureSet,
  geos: SharedCommercialGeos,
  trackMat: <T extends THREE.Material>(m: T) => T,
  width = 8.2,
  depth = 4.6,
): THREE.Group {
  const g = new THREE.Group();
  g.name = 'kampala_tech_salon_building';

  const wallMat = mats.weatheredMintPlaster;
  const frameMat = mats.charcoalAluminum;
  const accentMat = mats.techPurple;

  const plinthH = 0.18;
  const groundH = 3.25;
  const totalH = 6.2;
  const upperBaseY = plinthH + groundH + 0.07; // 3.50
  const upperClearH = totalH - groundH - 0.07; // 2.88
  const frontVerandaZ = depth / 2 + 1.24; // +3.54
  const slabEdgeZ = depth / 2 + 1.38; // +3.68
  const groundFrontZ = depth / 2; // +2.30
  const groundBackWallZ = groundFrontZ - 1.16; // +1.14
  const upperGlassZ = depth / 2 - 0.38; // +1.92
  const upperBackWallZ = upperGlassZ - 1.08; // +0.84

  // 1. Veranda Concrete Plinth & Stepped Columns
  const plinth = new THREE.Mesh(
    geos.getBox(width + 0.5, plinthH, depth + 1.56),
    mats.concreteCurb,
  );
  plinth.position.set(0, plinthH / 2, 0.58);
  plinth.receiveShadow = true;
  g.add(plinth);

  const stepLip = new THREE.Mesh(
    geos.getBox(width + 0.52, 0.04, 0.1),
    mats.shutterGrey,
  );
  stepLip.position.set(0, plinthH + 0.005, 0.58 + (depth + 1.56) / 2 - 0.04);
  g.add(stepLip);

  const colXs = [-width / 2 + 0.26, -width / 6, width / 6, width / 2 - 0.26];
  const gColGeo = geos.getBox(0.26, groundH, 0.26);
  const uColGeo = geos.getBox(0.24, upperClearH, 0.24);
  for (const cx of colXs) {
    const gCol = new THREE.Mesh(gColGeo, wallMat);
    gCol.position.set(cx, plinthH + groundH / 2, frontVerandaZ);
    gCol.castShadow = true;
    gCol.receiveShadow = true;
    g.add(gCol);

    const gBase = new THREE.Mesh(geos.colBase, mats.concreteCurb);
    gBase.position.set(cx, plinthH + 0.075, frontVerandaZ);
    g.add(gBase);

    const gCap = new THREE.Mesh(geos.colCap, wallMat);
    gCap.position.set(cx, plinthH + groundH - 0.13, frontVerandaZ);
    g.add(gCap);

    const uCol = new THREE.Mesh(uColGeo, wallMat);
    uCol.position.set(cx, upperBaseY + upperClearH / 2, frontVerandaZ);
    uCol.castShadow = true;
    uCol.receiveShadow = true;
    g.add(uCol);

    const uBase = new THREE.Mesh(geos.colBase, mats.concreteCurb);
    uBase.position.set(cx, upperBaseY + 0.075, frontVerandaZ);
    g.add(uBase);

    const uCap = new THREE.Mesh(geos.colCap, wallMat);
    uCap.position.set(cx, plinthH + totalH - 0.065, frontVerandaZ);
    g.add(uCap);
  }

  // 2. Ground Floor: Recessed Tech Shop (Left) & Hair/Beauty Salon (Right)
  const rearCoreDepth = groundBackWallZ - -depth / 2;
  const rearCoreCenterZ = (-depth / 2 + groundBackWallZ) / 2;
  const groundCore = new THREE.Mesh(geos.getBox(width, groundH, rearCoreDepth), wallMat);
  groundCore.position.set(0, plinthH + groundH / 2, rearCoreCenterZ);
  groundCore.castShadow = true;
  groundCore.receiveShadow = true;
  g.add(groundCore);

  const alcoveDepth = groundFrontZ - groundBackWallZ;
  const alcoveMidZ = (groundFrontZ + groundBackWallZ) / 2;
  const sidePierGeo = geos.getBox(0.3, groundH, alcoveDepth + 0.06);
  for (const sx of [-width / 2 + 0.15, width / 2 - 0.15]) {
    const pier = new THREE.Mesh(sidePierGeo, wallMat);
    pier.position.set(sx, plinthH + groundH / 2, alcoveMidZ);
    pier.castShadow = true;
    g.add(pier);
  }
  const centerPier = new THREE.Mesh(geos.getBox(0.34, groundH, alcoveDepth + 0.08), wallMat);
  centerPier.position.set(0, plinthH + groundH / 2, alcoveMidZ);
  centerPier.castShadow = true;
  g.add(centerPier);

  const lintelH = groundH - 2.48;
  const lintelBand = new THREE.Mesh(geos.getBox(width, lintelH, alcoveDepth + 0.08), wallMat);
  lintelBand.position.set(0, plinthH + 2.48 + lintelH / 2, alcoveMidZ);
  g.add(lintelBand);

  const alcoveCeiling = new THREE.Mesh(
    geos.getBox(width - 0.62, 0.06, alcoveDepth),
    mats.mukwanoSoffit,
  );
  alcoveCeiling.position.set(0, plinthH + 2.45, alcoveMidZ);
  g.add(alcoveCeiling);

  const bayCenters = [-width * 0.25, width * 0.25];
  const bayOpeningW = 3.36;
  const doorOpenW = 1.76;
  const doorH = 2.34;
  const backWallGeo = geos.getPlane(bayOpeningW + 0.1, 2.44);
  const backShelfGeo = geos.getPlane(bayOpeningW - 0.14, 2.28);
  const sideShelfGeo = geos.getPlane(alcoveDepth - 0.08, 2.28);
  const transomBarGeo = geos.getBox(bayOpeningW, 0.065, 0.1);
  const sideGlassGeo = geos.getPlane(0.7, 1.88);

  bayCenters.forEach((bx, idx) => {
    const isLeftTech = idx === 0;

    const backWall = new THREE.Mesh(backWallGeo, mats.mukwanoInteriorWall);
    backWall.position.set(bx, plinthH + 1.22, groundBackWallZ + 0.015);
    g.add(backWall);

    const backShelf = new THREE.Mesh(backShelfGeo, mats.mukwanoShelves);
    backShelf.position.set(bx, plinthH + 1.18, groundBackWallZ + 0.035);
    g.add(backShelf);

    for (const dir of [-1, 1]) {
      const sShelf = new THREE.Mesh(sideShelfGeo, mats.mukwanoShelves);
      sShelf.position.set(bx + dir * (bayOpeningW / 2 - 0.06), plinthH + 1.18, alcoveMidZ);
      sShelf.rotation.y = dir === -1 ? Math.PI / 2 : -Math.PI / 2;
      g.add(sShelf);
    }

    addSharedShelfRack(
      g,
      geos,
      mats,
      bx,
      plinthH,
      groundBackWallZ + 0.26,
      isLeftTech
        ? [mats.mukwanoFrameWhite, mats.techPurple, mats.crateBlue, mats.kioskYellow]
        : [mats.techPurple, mats.mukwanoFrameWhite, mats.crateRed, mats.crateYellow],
      2.15,
    );

    const counter = new THREE.Mesh(geos.getBox(1.24, 0.86, 0.42), mats.timberMarket);
    counter.position.set(bx + (isLeftTech ? 0.78 : -0.78), plinthH + 0.43, groundFrontZ - 0.4);
    counter.castShadow = true;
    g.add(counter);

    addSharedDownlight(g, geos, mats, bx - 0.7, plinthH + 2.42, alcoveMidZ + 0.14);
    addSharedDownlight(g, geos, mats, bx + 0.7, plinthH + 2.42, alcoveMidZ + 0.14);

    // Charcoal aluminum storefront portal
    for (const jx of [bx - bayOpeningW / 2 + 0.04, bx + bayOpeningW / 2 - 0.04]) {
      const jamb = new THREE.Mesh(geos.jamb, frameMat);
      jamb.position.set(jx, plinthH + doorH / 2, groundFrontZ);
      g.add(jamb);
    }
    for (const mx of [bx - doorOpenW / 2, bx + doorOpenW / 2]) {
      const mul = new THREE.Mesh(geos.mullion, frameMat);
      mul.position.set(mx, plinthH + doorH / 2, groundFrontZ);
      g.add(mul);
    }
    const headerBar = new THREE.Mesh(transomBarGeo, frameMat);
    headerBar.position.set(bx, plinthH + doorH, groundFrontZ);
    g.add(headerBar);

    const midTransom = new THREE.Mesh(transomBarGeo, frameMat);
    midTransom.position.set(bx, plinthH + 2.0, groundFrontZ);
    g.add(midTransom);

    for (const sx of [bx - (bayOpeningW + doorOpenW) / 4, bx + (bayOpeningW + doorOpenW) / 4]) {
      const sGlass = new THREE.Mesh(sideGlassGeo, mats.mukwanoClearGlass);
      sGlass.position.set(sx, plinthH + 1.02, groundFrontZ);
      g.add(sGlass);
    }

    const transomGlass = new THREE.Mesh(
      geos.getPlane(bayOpeningW - 0.14, 0.28),
      mats.mukwanoClearGlass,
    );
    transomGlass.position.set(bx, plinthH + 2.18, groundFrontZ);
    g.add(transomGlass);

    if (isLeftTech) {
      // Open folded charcoal aluminum double glass doors
      for (const side of [-1, 1]) {
        const doorPivot = new THREE.Group();
        doorPivot.position.set(bx + side * (doorOpenW / 2 - 0.04), plinthH, groundFrontZ + 0.02);
        doorPivot.rotation.y = side * -1.22;
        const leafOffsetX = -side * 0.4;
        const leafBorder = new THREE.Mesh(geos.doorLeafFrame, frameMat);
        leafBorder.position.set(leafOffsetX, 0.99, 0);
        doorPivot.add(leafBorder);
        const leafGlass = new THREE.Mesh(geos.doorLeafGlass, mats.mukwanoClearGlass);
        leafGlass.position.set(leafOffsetX, 1.28, 0.025);
        doorPivot.add(leafGlass);
        const leafKick = new THREE.Mesh(geos.doorKick, mats.shutterGrey);
        leafKick.position.set(leafOffsetX, 0.28, 0);
        doorPivot.add(leafKick);
        g.add(doorPivot);
      }
    } else {
      // Salon bay: half-lowered security shutter on upper portion + glass entry below
      const halfShutter = new THREE.Mesh(
        geos.getBox(doorOpenW - 0.1, 0.85, 0.08),
        mats.shutterDarkTeal,
      );
      halfShutter.position.set(bx, plinthH + 1.56, groundFrontZ + 0.04);
      g.add(halfShutter);
    }

    // Rolled shutter housing & side tracks
    const drum = new THREE.Mesh(geos.shutterHousing, mats.shutterDarkTeal);
    drum.position.set(bx, plinthH + doorH - 0.12, groundFrontZ + 0.12);
    drum.castShadow = true;
    g.add(drum);

    for (const ry of [-0.075, 0, 0.075]) {
      const rib = new THREE.Mesh(geos.shutterRib, mats.darkSteel);
      rib.position.set(bx, plinthH + doorH - 0.12 + ry, groundFrontZ + 0.13);
      g.add(rib);
    }
    for (const tx of [bx - 0.94, bx + 0.94]) {
      const track = new THREE.Mesh(geos.shutterTrack, mats.shutterDarkTeal);
      track.position.set(tx, plinthH + 1.02, groundFrontZ + 0.07);
      g.add(track);
    }
  });

  // Veranda salon/tech display board & crates neatly inside plinth
  const salonCrate = new THREE.Mesh(geos.crateBox, mats.techPurple);
  salonCrate.position.set(width * 0.34, plinthH + 0.14, groundFrontZ + 0.42);
  salonCrate.castShadow = true;
  g.add(salonCrate);

  // 3. Balcony Slab, Cream Soffit, Downlights & Purple Commercial Fascia
  const balconyDepth = 1.54;
  const balconyCenterZ = slabEdgeZ - balconyDepth / 2;
  const balconySlab = new THREE.Mesh(
    geos.getBox(width + 0.44, 0.22, balconyDepth),
    mats.concreteCurb,
  );
  balconySlab.position.set(0, plinthH + groundH - 0.04, balconyCenterZ);
  balconySlab.castShadow = true;
  balconySlab.receiveShadow = true;
  g.add(balconySlab);

  const verandaSoffit = new THREE.Mesh(
    geos.getBox(width + 0.34, 0.03, balconyDepth - 0.12),
    mats.mukwanoSoffit,
  );
  verandaSoffit.position.set(0, plinthH + groundH - 0.16, balconyCenterZ - 0.02);
  g.add(verandaSoffit);

  for (const dx of [-2.7, -0.75, 0.75, 2.7]) {
    addSharedDownlight(g, geos, mats, dx, plinthH + groundH - 0.175, frontVerandaZ - 0.56);
  }

  // Purple fascia edge trim around balcony
  const frontFasciaTrim = new THREE.Mesh(
    geos.getBox(width + 0.48, 0.24, 0.08),
    accentMat,
  );
  frontFasciaTrim.position.set(0, plinthH + groundH - 0.03, slabEdgeZ + 0.02);
  g.add(frontFasciaTrim);

  for (const sx of [-width / 2 - 0.22, width / 2 + 0.22]) {
    const sideTrim = new THREE.Mesh(
      geos.getBox(0.08, 0.24, balconyDepth + 0.08),
      accentMat,
    );
    sideTrim.position.set(sx, plinthH + groundH - 0.03, balconyCenterZ);
    g.add(sideTrim);
  }

  // Lower Kampala Tech & Salon Signboard in purple-trimmed housing
  const lowerSignMat = trackMat(
    new THREE.MeshStandardMaterial({ map: textures.signElectronicsSalon, roughness: 0.42 }),
  );
  const lowerHousing = new THREE.Mesh(
    geos.getBox(width + 0.22, 0.84, 0.12),
    accentMat,
  );
  lowerHousing.position.set(0, plinthH + groundH - 0.14, slabEdgeZ + 0.08);
  lowerHousing.castShadow = true;
  g.add(lowerHousing);

  const lowerFace = new THREE.Mesh(geos.getPlane(width - 0.1, 0.74), lowerSignMat);
  lowerFace.position.set(0, plinthH + groundH - 0.14, slabEdgeZ + 0.145);
  g.add(lowerFace);

  // 4. Upper Floor: Recessed Interior, Charcoal Multi-Pane Windows & Railings
  const upperCoreDepth = upperBackWallZ - -depth / 2;
  const upperCoreCenterZ = (-depth / 2 + upperBackWallZ) / 2;

  const upperRearCore = new THREE.Mesh(
    geos.getBox(width, upperClearH, upperCoreDepth),
    wallMat,
  );
  upperRearCore.position.set(0, upperBaseY + upperClearH / 2, upperCoreCenterZ);
  upperRearCore.castShadow = true;
  upperRearCore.receiveShadow = true;
  g.add(upperRearCore);

  const flankWallDepth = frontVerandaZ - upperBackWallZ + 0.12;
  const flankWallCenterZ = (upperBackWallZ + frontVerandaZ) / 2;
  const flankPlasterGeo = geos.getBox(0.3, upperClearH, flankWallDepth);
  const flankCmuGeo = geos.getBox(0.05, upperClearH - 0.14, 2.6);
  for (const side of [-1, 1]) {
    const flankWall = new THREE.Mesh(flankPlasterGeo, wallMat);
    flankWall.position.set(
      side * (width / 2 - 0.15),
      upperBaseY + upperClearH / 2,
      flankWallCenterZ,
    );
    flankWall.castShadow = true;
    g.add(flankWall);

    const cmuSide = new THREE.Mesh(flankCmuGeo, mats.mukwanoBlockwork);
    cmuSide.position.set(side * (width / 2 + 0.015), upperBaseY + upperClearH / 2, 0.52);
    g.add(cmuSide);
  }

  // Recessed 2nd-storey interior & stocked shelves
  const upperIntWall = new THREE.Mesh(
    geos.getPlane(width - 0.68, upperClearH - 0.24),
    mats.mukwanoInteriorWall,
  );
  upperIntWall.position.set(0, upperBaseY + (upperClearH - 0.24) / 2, upperBackWallZ + 0.02);
  g.add(upperIntWall);

  const upperShelfBack = new THREE.Mesh(
    geos.getPlane(width - 0.8, 2.2),
    mats.mukwanoShelves,
  );
  upperShelfBack.position.set(0, upperBaseY + 1.15, upperBackWallZ + 0.04);
  g.add(upperShelfBack);

  addSharedShelfRack(
    g,
    geos,
    mats,
    -2.0,
    upperBaseY,
    upperBackWallZ + 0.26,
    [mats.techPurple, mats.mukwanoFrameWhite, mats.crateBlue, mats.kioskYellow],
    2.1,
  );
  addSharedShelfRack(
    g,
    geos,
    mats,
    2.0,
    upperBaseY,
    upperBackWallZ + 0.26,
    [mats.mukwanoFrameWhite, mats.techPurple, mats.crateYellow, mats.crateBlue],
    2.1,
  );

  // Multi-pane charcoal aluminum curtain-wall windows
  const storefrontW = width - 0.68;
  const storefrontH = 2.54;
  const upperSill = new THREE.Mesh(geos.getBox(storefrontW, 0.07, 0.11), frameMat);
  upperSill.position.set(0, upperBaseY + 0.04, upperGlassZ);
  g.add(upperSill);

  const upperHeader = new THREE.Mesh(geos.getBox(storefrontW, 0.08, 0.11), frameMat);
  upperHeader.position.set(0, upperBaseY + storefrontH, upperGlassZ);
  g.add(upperHeader);

  for (const ty of [upperBaseY + 1.1, upperBaseY + 1.98]) {
    const transom = new THREE.Mesh(geos.getBox(storefrontW, 0.05, 0.085), frameMat);
    transom.position.set(0, ty, upperGlassZ);
    g.add(transom);
  }

  const paneCount = 8;
  const vMulGeo = geos.getBox(0.05, storefrontH, 0.095);
  for (let i = 0; i <= paneCount; i++) {
    const mx = THREE.MathUtils.lerp(-storefrontW / 2, storefrontW / 2, i / paneCount);
    const mul = new THREE.Mesh(vMulGeo, frameMat);
    mul.position.set(mx, upperBaseY + storefrontH / 2, upperGlassZ);
    g.add(mul);
  }

  const paneW = storefrontW / paneCount - 0.05;
  const glassPaneGeo = geos.getPlane(paneW, storefrontH - 0.1);
  for (let i = 0; i < paneCount; i++) {
    if (i === 2) continue; // Open balcony doorway
    const px = THREE.MathUtils.lerp(
      -storefrontW / 2 + storefrontW / (paneCount * 2),
      storefrontW / 2 - storefrontW / (paneCount * 2),
      i / (paneCount - 1),
    );
    const glass = new THREE.Mesh(glassPaneGeo, mats.mukwanoClearGlass);
    glass.position.set(px, upperBaseY + storefrontH / 2, upperGlassZ);
    g.add(glass);
  }

  const openBalconyDoor = new THREE.Mesh(geos.getBox(0.84, 1.96, 0.05), frameMat);
  openBalconyDoor.position.set(-1.15, upperBaseY + 1.0, upperGlassZ + 0.07);
  g.add(openBalconyDoor);

  // Column wall sconces + upper soffit & downlights
  for (const sx of [colXs[1], colXs[2]]) {
    const sBack = new THREE.Mesh(geos.sconceBack, mats.darkSteel);
    sBack.position.set(sx, upperBaseY + 1.82, frontVerandaZ - 0.15);
    g.add(sBack);
    const sGlow = new THREE.Mesh(geos.sconceGlow, mats.downlightGlow);
    sGlow.position.set(sx, upperBaseY + 1.82, frontVerandaZ - 0.18);
    g.add(sGlow);
  }

  const upperSoffit = new THREE.Mesh(
    geos.getBox(width + 0.28, 0.06, 1.76),
    mats.mukwanoSoffit,
  );
  upperSoffit.position.set(0, plinthH + totalH - 0.06, frontVerandaZ - 0.72);
  g.add(upperSoffit);

  for (const dx of [-2.7, -0.75, 0.75, 2.7]) {
    addSharedDownlight(g, geos, mats, dx, plinthH + totalH - 0.095, frontVerandaZ - 0.62);
  }

  // Bay-Framed Charcoal Steel Balcony Railings
  const addRailBay = (x1: number, z1: number, x2: number, z2: number, balCount: number) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const angle = Math.atan2(dx, dz);
    const railGroup = new THREE.Group();
    railGroup.position.set((x1 + x2) / 2, upperBaseY + 0.08, (z1 + z2) / 2);
    railGroup.rotation.y = angle;

    for (const [ry, thick] of [
      [0.98, 0.05],
      [0.58, 0.035],
      [0.16, 0.035],
    ] as Array<[number, number]>) {
      const hRail = new THREE.Mesh(geos.getBox(thick, thick, len), frameMat);
      hRail.position.y = ry;
      hRail.castShadow = true;
      railGroup.add(hRail);
    }
    const postGeo = geos.getBox(0.05, 1.0, 0.05);
    for (const pz of [-len / 2 + 0.03, len / 2 - 0.03]) {
      const stanchion = new THREE.Mesh(postGeo, frameMat);
      stanchion.position.set(0, 0.5, pz);
      railGroup.add(stanchion);
    }
    for (let i = 1; i < balCount - 1; i++) {
      const bz = THREE.MathUtils.lerp(-len / 2 + 0.08, len / 2 - 0.08, i / (balCount - 1));
      const bal = new THREE.Mesh(geos.baluster, frameMat);
      bal.position.set(0, 0.56, bz);
      railGroup.add(bal);
    }
    g.add(railGroup);
  };

  addRailBay(colXs[0] + 0.13, frontVerandaZ + 0.02, colXs[1] - 0.13, frontVerandaZ + 0.02, 9);
  addRailBay(colXs[1] + 0.13, frontVerandaZ + 0.02, colXs[2] - 0.13, frontVerandaZ + 0.02, 9);
  addRailBay(colXs[2] + 0.13, frontVerandaZ + 0.02, colXs[3] - 0.13, frontVerandaZ + 0.02, 9);
  addRailBay(colXs[0], frontVerandaZ - 0.13, colXs[0], upperGlassZ + 0.18, 6);
  addRailBay(colXs[3], frontVerandaZ - 0.13, colXs[3], upperGlassZ + 0.18, 6);

  // Subtle balcony figure for scale
  const skinMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x4a2c1d, roughness: 0.65 }));
  const shirtMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xede9fe, roughness: 0.8 }));
  const fig = new THREE.Group();
  const torso = new THREE.Mesh(geos.getBox(0.32, 0.52, 0.22), shirtMat);
  torso.position.y = 0.92;
  fig.add(torso);
  const head = new THREE.Mesh(geos.getBox(0.2, 0.22, 0.2), skinMat);
  head.position.y = 1.32;
  fig.add(head);
  fig.position.set(-width * 0.2, upperBaseY + 0.1, frontVerandaZ - 0.44);
  g.add(fig);

  // 5. Upper Crown Signage, Stepped Parapet, Silver Mabati Roof & West Simtank
  const roofBaseY = plinthH + totalH;
  const crownSurround = new THREE.Mesh(
    geos.getBox(width + 0.44, 1.08, 0.2),
    accentMat,
  );
  crownSurround.position.set(0, roofBaseY + 0.48, frontVerandaZ + 0.06);
  crownSurround.castShadow = true;
  g.add(crownSurround);

  const crownBezel = new THREE.Mesh(
    geos.getBox(width + 0.08, 0.92, 0.08),
    frameMat,
  );
  crownBezel.position.set(0, roofBaseY + 0.48, frontVerandaZ + 0.14);
  g.add(crownBezel);

  const crownSignMat = trackMat(
    new THREE.MeshStandardMaterial({ map: textures.signTechCrown, roughness: 0.38 }),
  );
  const crownFace = new THREE.Mesh(geos.getPlane(width - 0.06, 0.84), crownSignMat);
  crownFace.position.set(0, roofBaseY + 0.48, frontVerandaZ + 0.185);
  g.add(crownFace);

  for (const bx of [-2.8, -0.9, 0.9, 2.8]) {
    const strut = new THREE.Mesh(geos.bracketStrut, mats.darkSteel);
    strut.position.set(bx, roofBaseY + 0.38, frontVerandaZ - 0.6);
    g.add(strut);
  }

  for (const side of [-1, 1]) {
    const sx = side * (width / 2 + 0.14);
    const sideParapet = new THREE.Mesh(geos.getBox(0.16, 1.02, 2.1), wallMat);
    sideParapet.position.set(sx, roofBaseY + 0.45, frontVerandaZ - 0.96);
    g.add(sideParapet);

    const sideRearParapet = new THREE.Mesh(geos.getBox(0.16, 0.56, 3.5), wallMat);
    sideRearParapet.position.set(sx, roofBaseY + 0.22, -0.52);
    g.add(sideRearParapet);

    const flashing = new THREE.Mesh(geos.getBox(0.2, 0.05, 5.65), mats.shutterGrey);
    flashing.position.set(sx, roofBaseY + 0.51, 0.62);
    g.add(flashing);
  }

  const frontCoping = new THREE.Mesh(geos.getBox(width + 0.48, 0.06, 0.24), mats.shutterGrey);
  frontCoping.position.set(0, roofBaseY + 1.04, frontVerandaZ + 0.06);
  g.add(frontCoping);

  const roof = new THREE.Mesh(geos.getBox(width + 0.16, 0.14, depth + 0.92), mats.mabatiSilver);
  roof.position.set(0, roofBaseY + 0.2, 0.22);
  roof.rotation.x = 0.065;
  roof.castShadow = true;
  g.add(roof);

  // West-offset Simtank stand (distinct silhouette from Mukwano's east-side tank)
  const standGroup = new THREE.Group();
  for (const lx of [-0.42, 0.42]) {
    for (const lz of [-0.42, 0.42]) {
      const leg = new THREE.Mesh(geos.simtankLeg, mats.darkSteel);
      leg.position.set(lx, 0.21, lz);
      standGroup.add(leg);
    }
  }
  const tankPad = new THREE.Mesh(geos.simtankPad, mats.concreteCurb);
  tankPad.position.y = 0.44;
  standGroup.add(tankPad);

  const tankBody = new THREE.Mesh(geos.simtankBody, mats.waterTankBlack);
  tankBody.position.y = 1.03;
  tankBody.castShadow = true;
  standGroup.add(tankBody);

  const tankLid = new THREE.Mesh(geos.simtankLid, mats.waterTankBlack);
  tankLid.position.y = 1.62;
  standGroup.add(tankLid);

  standGroup.position.set(-width * 0.28, roofBaseY + 0.22, -0.56);
  g.add(standGroup);

  return g;
}

type SingleStoreyPropVariant = 'hardware' | 'wholesale' | 'pharmacy' | 'auto';

function buildDetailedSingleStoreyShop(
  mats: EnvironmentMaterialSet,
  geos: SharedCommercialGeos,
  trackMat: <T extends THREE.Material>(m: T) => T,
  signTex: THREE.Texture,
  wallMat: THREE.MeshStandardMaterial,
  roofMat: THREE.MeshStandardMaterial,
  trimMat: THREE.MeshStandardMaterial,
  width = 6.8,
  depth = 4.4,
  variant: SingleStoreyPropVariant = 'hardware',
  mirrorEntrance = false,
): THREE.Group {
  const g = new THREE.Group();
  const plinthH = 0.16;
  const wallH = 3.46;
  const frontZ = depth / 2;
  const backAlcoveZ = frontZ - 1.1; // 1.1m recessed interior depth
  const alcoveDepth = frontZ - backAlcoveZ;
  const alcoveMidZ = (frontZ + backAlcoveZ) / 2;
  const verandaColumnZ = frontZ + 1.06;

  // 1. Concrete Veranda Plinth & Curb Step
  const plinth = new THREE.Mesh(
    geos.getBox(width + 0.42, plinthH, depth + 1.32),
    mats.concreteCurb,
  );
  plinth.position.set(0, plinthH / 2, 0.5);
  plinth.receiveShadow = true;
  g.add(plinth);

  const stepLip = new THREE.Mesh(
    geos.getBox(width + 0.44, 0.036, 0.09),
    mats.shutterGrey,
  );
  stepLip.position.set(0, plinthH + 0.004, 0.5 + (depth + 1.32) / 2 - 0.04);
  g.add(stepLip);

  // 2. Plastered Veranda Structural Columns (3 columns with base pads & capitals)
  const colXs = [-width / 2 + 0.24, 0, width / 2 - 0.24];
  const colGeo = geos.getBox(0.24, wallH - 0.16, 0.24);
  for (const cx of colXs) {
    const col = new THREE.Mesh(colGeo, wallMat);
    col.position.set(cx, plinthH + (wallH - 0.16) / 2, verandaColumnZ);
    col.castShadow = true;
    col.receiveShadow = true;
    g.add(col);

    const cBase = new THREE.Mesh(geos.colBase, mats.concreteCurb);
    cBase.position.set(cx, plinthH + 0.075, verandaColumnZ);
    g.add(cBase);

    const cCap = new THREE.Mesh(geos.colCap, wallMat);
    cCap.position.set(cx, plinthH + wallH - 0.22, verandaColumnZ);
    g.add(cCap);
  }

  // 3. Rear Masonry Core, Exposed CMU Blockwork Flanks, Side Piers & Lintel
  const rearDepth = backAlcoveZ - -depth / 2;
  const rearCenterZ = (-depth / 2 + backAlcoveZ) / 2;
  const rearCore = new THREE.Mesh(geos.getBox(width, wallH, rearDepth), wallMat);
  rearCore.position.set(0, plinthH + wallH / 2, rearCenterZ);
  rearCore.castShadow = true;
  rearCore.receiveShadow = true;
  g.add(rearCore);

  const sidePierGeo = geos.getBox(0.28, wallH, alcoveDepth + 0.06);
  for (const sx of [-width / 2 + 0.14, width / 2 - 0.14]) {
    const pier = new THREE.Mesh(sidePierGeo, wallMat);
    pier.position.set(sx, plinthH + wallH / 2, alcoveMidZ);
    pier.castShadow = true;
    g.add(pier);
  }

  // Exposed Grey Concrete Blockwork Side Flank Accent Panels
  const cmuFlankGeo = geos.getBox(0.05, wallH - 0.35, depth * 0.62);
  for (const side of [-1, 1]) {
    const cmu = new THREE.Mesh(cmuFlankGeo, mats.mukwanoBlockwork);
    cmu.position.set(side * (width / 2 + 0.01), plinthH + wallH / 2, -0.35);
    g.add(cmu);
  }

  const centerPier = new THREE.Mesh(geos.getBox(0.3, wallH, alcoveDepth + 0.08), wallMat);
  centerPier.position.set(0, plinthH + wallH / 2, alcoveMidZ);
  centerPier.castShadow = true;
  g.add(centerPier);

  const doorH = 2.38;
  const lintelH = wallH - doorH;
  const lintelBand = new THREE.Mesh(geos.getBox(width, lintelH, alcoveDepth + 0.08), wallMat);
  lintelBand.position.set(0, plinthH + doorH + lintelH / 2, alcoveMidZ);
  g.add(lintelBand);

  const alcoveCeiling = new THREE.Mesh(
    geos.getBox(width - 0.56, 0.05, alcoveDepth),
    mats.mukwanoSoffit,
  );
  alcoveCeiling.position.set(0, plinthH + doorH - 0.02, alcoveMidZ);
  g.add(alcoveCeiling);

  // 4. Recessed Twin Bays: Bay 1 (Open Entrance + Shelving) & Bay 2 (Window OR Shutter)
  const bayWidth = (width - 0.86) / 2;
  const openBayX = mirrorEntrance ? bayWidth / 2 + 0.16 : -(bayWidth / 2 + 0.16);
  const altBayX = mirrorEntrance ? -(bayWidth / 2 + 0.16) : bayWidth / 2 + 0.16;
  const frameMat = trimMat;

  // --- Open Entrance Bay ---
  const openBackWall = new THREE.Mesh(
    geos.getPlane(bayWidth, doorH - 0.04),
    mats.mukwanoInteriorWall,
  );
  openBackWall.position.set(openBayX, plinthH + (doorH - 0.04) / 2, backAlcoveZ + 0.015);
  g.add(openBackWall);

  const openBackShelf = new THREE.Mesh(
    geos.getPlane(bayWidth - 0.14, doorH - 0.14),
    mats.mukwanoShelves,
  );
  openBackShelf.position.set(openBayX, plinthH + (doorH - 0.14) / 2, backAlcoveZ + 0.032);
  g.add(openBackShelf);

  const productSet =
    variant === 'hardware'
      ? [mats.crateRed, mats.crateYellow, mats.crateBlue, mats.mukwanoFrameWhite]
      : variant === 'pharmacy'
        ? [mats.mukwanoFrameWhite, mats.crateGreen, mats.crateBlue, mats.kioskYellow]
        : variant === 'auto'
          ? [mats.darkSteel, mats.kioskYellow, mats.crateRed, mats.chromeTrim]
          : [mats.crateRed, mats.crateBlue, mats.crateYellow, mats.crateGreen];

  addSharedShelfRack(
    g,
    geos,
    mats,
    openBayX,
    plinthH,
    backAlcoveZ + 0.25,
    productSet,
    Math.min(2.2, bayWidth - 0.35),
  );

  const counter = new THREE.Mesh(
    geos.getBox(Math.min(1.15, bayWidth * 0.45), 0.84, 0.4),
    mats.timberMarket,
  );
  counter.position.set(openBayX + (mirrorEntrance ? -0.45 : 0.45), plinthH + 0.42, frontZ - 0.38);
  counter.castShadow = true;
  g.add(counter);

  addSharedDownlight(g, geos, mats, openBayX, plinthH + doorH - 0.055, alcoveMidZ + 0.12);

  // Aluminum/steel portal frame & open folded double glass doors
  const doorOpenW = Math.min(1.62, bayWidth - 0.62);
  for (const jx of [openBayX - bayWidth / 2 + 0.04, openBayX + bayWidth / 2 - 0.04]) {
    const j = new THREE.Mesh(geos.jamb, frameMat);
    j.position.set(jx, plinthH + doorH / 2, frontZ);
    g.add(j);
  }
  for (const mx of [openBayX - doorOpenW / 2, openBayX + doorOpenW / 2]) {
    const m = new THREE.Mesh(geos.mullion, frameMat);
    m.position.set(mx, plinthH + doorH / 2, frontZ);
    g.add(m);
  }
  const bayHeader = new THREE.Mesh(geos.getBox(bayWidth, 0.065, 0.1), frameMat);
  bayHeader.position.set(openBayX, plinthH + doorH - 0.02, frontZ);
  g.add(bayHeader);

  const sideWinW = Math.max(0.28, (bayWidth - doorOpenW) / 2 - 0.06);
  if (sideWinW > 0.26) {
    const sideWinGeo = geos.getPlane(sideWinW, 1.92);
    for (const sx of [
      openBayX - (bayWidth + doorOpenW) / 4,
      openBayX + (bayWidth + doorOpenW) / 4,
    ]) {
      const sGlass = new THREE.Mesh(sideWinGeo, mats.mukwanoClearGlass);
      sGlass.position.set(sx, plinthH + 1.0, frontZ);
      g.add(sGlass);
    }
  }

  for (const side of [-1, 1]) {
    const doorPivot = new THREE.Group();
    doorPivot.position.set(openBayX + side * (doorOpenW / 2 - 0.04), plinthH, frontZ + 0.02);
    doorPivot.rotation.y = side * -1.2;
    const leafOffsetX = -side * 0.36;
    const leafBorder = new THREE.Mesh(geos.doorLeafFrame, frameMat);
    leafBorder.position.set(leafOffsetX, 0.99, 0);
    doorPivot.add(leafBorder);
    const leafGlass = new THREE.Mesh(geos.doorLeafGlass, mats.mukwanoClearGlass);
    leafGlass.position.set(leafOffsetX, 1.28, 0.024);
    doorPivot.add(leafGlass);
    const leafKick = new THREE.Mesh(geos.doorKick, mats.mukwanoFrameWhite);
    leafKick.position.set(leafOffsetX, 0.28, 0);
    doorPivot.add(leafKick);
    g.add(doorPivot);
  }

  // Ribbed rolled shutter drum housing above entrance
  const openDrum = new THREE.Mesh(geos.shutterHousing, mats.shutterGrey);
  openDrum.position.set(openBayX, plinthH + doorH - 0.12, frontZ + 0.11);
  openDrum.castShadow = true;
  g.add(openDrum);
  for (const ry of [-0.07, 0, 0.07]) {
    const rib = new THREE.Mesh(geos.shutterRib, mats.darkSteel);
    rib.position.set(openBayX, plinthH + doorH - 0.12 + ry, frontZ + 0.12);
    g.add(rib);
  }

  // --- Secondary Bay (Display Window for pharmacy/hardware OR Security Shutter for wholesale/auto) ---
  if (variant === 'pharmacy' || variant === 'hardware') {
    const altBack = new THREE.Mesh(geos.getPlane(bayWidth, doorH - 0.04), mats.mukwanoInteriorWall);
    altBack.position.set(altBayX, plinthH + (doorH - 0.04) / 2, backAlcoveZ + 0.015);
    g.add(altBack);

    const altShelf = new THREE.Mesh(
      geos.getPlane(bayWidth - 0.14, doorH - 0.14),
      mats.mukwanoShelves,
    );
    altShelf.position.set(altBayX, plinthH + (doorH - 0.14) / 2, backAlcoveZ + 0.032);
    g.add(altShelf);

    // Lower plastered sill wall + upper multi-pane aluminum display window
    const sillWall = new THREE.Mesh(geos.getBox(bayWidth, 0.78, 0.22), wallMat);
    sillWall.position.set(altBayX, plinthH + 0.39, frontZ - 0.02);
    g.add(sillWall);

    const sillTrim = new THREE.Mesh(geos.getBox(bayWidth + 0.04, 0.06, 0.26), frameMat);
    sillTrim.position.set(altBayX, plinthH + 0.79, frontZ - 0.02);
    g.add(sillTrim);

    const winTop = new THREE.Mesh(geos.getBox(bayWidth, 0.06, 0.1), frameMat);
    winTop.position.set(altBayX, plinthH + doorH - 0.02, frontZ);
    g.add(winTop);

    const winMidBar = new THREE.Mesh(geos.getBox(bayWidth, 0.045, 0.085), frameMat);
    winMidBar.position.set(altBayX, plinthH + 1.62, frontZ);
    g.add(winMidBar);

    const winMulGeo = geos.getBox(0.05, doorH - 0.8, 0.09);
    for (const wx of [altBayX - bayWidth / 2 + 0.04, altBayX, altBayX + bayWidth / 2 - 0.04]) {
      const m = new THREE.Mesh(winMulGeo, frameMat);
      m.position.set(wx, plinthH + 0.8 + (doorH - 0.8) / 2, frontZ);
      g.add(m);
    }

    const displayGlass = new THREE.Mesh(
      geos.getPlane(bayWidth - 0.12, doorH - 0.86),
      mats.mukwanoClearGlass,
    );
    displayGlass.position.set(altBayX, plinthH + 0.8 + (doorH - 0.86) / 2, frontZ);
    g.add(displayGlass);
  } else {
    // Closed ribbed security shutter bay with drum housing & guide tracks
    const closedShutter = new THREE.Mesh(
      geos.getBox(bayWidth - 0.16, doorH - 0.22, 0.1),
      mats.shutterDarkTeal,
    );
    closedShutter.position.set(altBayX, plinthH + (doorH - 0.22) / 2, frontZ + 0.02);
    g.add(closedShutter);

    for (let r = 0; r < 6; r++) {
      const slat = new THREE.Mesh(geos.getBox(bayWidth - 0.2, 0.022, 0.12), mats.darkSteel);
      slat.position.set(altBayX, plinthH + 0.32 + r * 0.32, frontZ + 0.025);
      g.add(slat);
    }

    const shutterDrum = new THREE.Mesh(geos.shutterHousing, mats.shutterDarkTeal);
    shutterDrum.position.set(altBayX, plinthH + doorH - 0.12, frontZ + 0.1);
    shutterDrum.castShadow = true;
    g.add(shutterDrum);

    for (const tx of [altBayX - bayWidth / 2 + 0.08, altBayX + bayWidth / 2 - 0.08]) {
      const track = new THREE.Mesh(geos.shutterTrack, mats.shutterDarkTeal);
      track.position.set(tx, plinthH + 1.02, frontZ + 0.07);
      g.add(track);
    }
  }

  // 5. Overhanging Veranda Roof, Cream Soffit, Downlights, Flashing, Downpipe & Signboard
  const roof = new THREE.Mesh(
    geos.getBox(width + 0.56, 0.12, depth + 1.85),
    roofMat,
  );
  roof.position.set(0, plinthH + wallH + 0.18, 0.52);
  roof.rotation.x = 0.095;
  roof.castShadow = true;
  roof.receiveShadow = true;
  g.add(roof);

  // Veranda under-overhang cream soffit + 3 recessed warm downlights
  const verandaSoffit = new THREE.Mesh(
    geos.getBox(width + 0.28, 0.04, 1.38),
    mats.mukwanoSoffit,
  );
  verandaSoffit.position.set(0, plinthH + wallH - 0.14, verandaColumnZ - 0.42);
  g.add(verandaSoffit);

  for (const dx of [-width * 0.3, 0, width * 0.3]) {
    addSharedDownlight(g, geos, mats, dx, plinthH + wallH - 0.165, verandaColumnZ - 0.36);
  }

  // Galvanized eave fascia trim & stepped side roof parapet caps
  const eaveFlash = new THREE.Mesh(
    geos.getBox(width + 0.6, 0.07, 0.09),
    mats.shutterGrey,
  );
  eaveFlash.position.set(0, plinthH + wallH - 0.08, verandaColumnZ + 0.36);
  g.add(eaveFlash);

  for (const side of [-1, 1]) {
    const cap = new THREE.Mesh(geos.getBox(0.14, 0.24, depth + 0.25), wallMat);
    cap.position.set(side * (width / 2 - 0.06), plinthH + wallH + 0.24, -0.05);
    g.add(cap);
  }

  // Corner rainwater downpipe along right rear pier
  const downpipe = new THREE.Mesh(geos.downpipe, mats.darkSteel);
  downpipe.position.set(width / 2 + 0.04, plinthH + wallH / 2 - 0.06, frontZ + 0.06);
  g.add(downpipe);

  // Framed Business Signboard Fascia + Steel Mounting Brackets
  const signMat = trackMat(
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.42 }),
  );
  const signHousing = new THREE.Mesh(
    geos.getBox(width + 0.08, 0.84, 0.11),
    trimMat,
  );
  signHousing.position.set(0, plinthH + wallH - 0.34, verandaColumnZ + 0.18);
  signHousing.castShadow = true;
  g.add(signHousing);

  const signFace = new THREE.Mesh(geos.getPlane(width - 0.12, 0.74), signMat);
  signFace.position.set(0, plinthH + wallH - 0.34, verandaColumnZ + 0.24);
  g.add(signFace);

  for (const bx of [-width * 0.34, width * 0.34]) {
    const bStrut = new THREE.Mesh(geos.getBox(0.05, 0.05, 0.45), mats.darkSteel);
    bStrut.position.set(bx, plinthH + wallH - 0.18, verandaColumnZ - 0.06);
    g.add(bStrut);
  }

  // 6. Business-Specific Veranda Plinth Accents (placed away from veranda tables)
  const propSideX = width * 0.31;
  const propZ = frontZ + 0.42;
  if (variant === 'hardware') {
    const bCols = [mats.crateRed, mats.crateYellow, mats.crateBlue];
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(geos.paintBucket, bCols[i]);
      b.position.set(propSideX - 0.3 + i * 0.28, plinthH + 0.14, propZ);
      b.castShadow = true;
      g.add(b);
    }
    for (let p = 0; p < 3; p++) {
      const pipe = new THREE.Mesh(geos.pipePole, mats.chromeTrim);
      pipe.position.set(width / 2 - 0.42 + p * 0.06, plinthH + 0.8, frontZ + 0.18);
      pipe.rotation.x = 0.16;
      g.add(pipe);
    }
  } else if (variant === 'wholesale') {
    const crate1 = new THREE.Mesh(geos.crateBox, mats.crateRed);
    crate1.position.set(propSideX, plinthH + 0.14, propZ);
    crate1.castShadow = true;
    g.add(crate1);
    const crate2 = new THREE.Mesh(geos.crateBox, mats.crateBlue);
    crate2.position.set(propSideX, plinthH + 0.42, propZ);
    crate2.rotation.y = 0.15;
    crate2.castShadow = true;
    g.add(crate2);
  } else if (variant === 'pharmacy') {
    const medCrate = new THREE.Mesh(geos.crateBox, mats.mukwanoFrameWhite);
    medCrate.position.set(propSideX, plinthH + 0.14, propZ);
    medCrate.castShadow = true;
    g.add(medCrate);
    const medBox = new THREE.Mesh(geos.crateBox, mats.crateGreen);
    medBox.scale.set(0.75, 0.75, 0.75);
    medBox.position.set(propSideX, plinthH + 0.38, propZ);
    g.add(medBox);
  } else if (variant === 'auto') {
    for (let t = 0; t < 2; t++) {
      const tyre = new THREE.Mesh(geos.tyre, mats.tireRubber);
      tyre.rotation.x = Math.PI / 2;
      tyre.position.set(propSideX - 0.28, plinthH + 0.09 + t * 0.18, propZ);
      tyre.castShadow = true;
      g.add(tyre);
    }
    const drum = new THREE.Mesh(geos.oilDrum, mats.kioskYellow);
    drum.position.set(propSideX + 0.32, plinthH + 0.31, propZ);
    drum.castShadow = true;
    g.add(drum);
  }

  return g;
}

function buildMobileMoneyKiosk(
  mats: EnvironmentMaterialSet,
  signTex: THREE.Texture,
): THREE.Group {
  const g = new THREE.Group();

  const pad = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.08, 1.6), mats.concreteCurb);
  pad.position.y = 0.04;
  pad.receiveShadow = true;
  g.add(pad);

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.2, 1.28), mats.kioskYellow);
  body.position.y = 1.18;
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  const blackStripe = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.26, 1.32), mats.darkSteel);
  blackStripe.position.y = 0.42;
  g.add(blackStripe);

  // Service window + security grille bars + warm interior
  const windowBack = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.72), mats.warmInteriorEmissive);
  windowBack.position.set(0, 1.44, 0.648);
  g.add(windowBack);

  for (const bx of [-0.32, 0, 0.32]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.72, 6), mats.darkSteel);
    bar.position.set(bx, 1.44, 0.665);
    g.add(bar);
  }

  const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.06, 0.3), mats.darkSteel);
  shelf.position.set(0, 1.06, 0.74);
  g.add(shelf);

  // Roof + fascia
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.08, 1.72), mats.mabatiSilver);
  roof.position.set(0, 2.32, 0.12);
  roof.rotation.x = 0.08;
  roof.castShadow = true;
  g.add(roof);

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(1.66, 0.46, 0.08),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.42 }),
  );
  sign.position.set(0, 2.06, 0.72);
  g.add(sign);

  return g;
}

interface ProduceInstanceCollector {
  tomatoes: THREE.Matrix4[];
  onions: THREE.Matrix4[];
  matookeFingers: THREE.Matrix4[];
  cabbages: THREE.Matrix4[];
  pineapples: THREE.Matrix4[];
  worldMatrix: THREE.Matrix4;
}

interface SharedProduceStallGeos {
  postGeo: THREE.BoxGeometry;
  footShoeGeo: THREE.BoxGeometry;
  gussetGeo: THREE.BoxGeometry;
  eaveLongGeo: THREE.BoxGeometry;
  tieCrossGeo: THREE.BoxGeometry;
  ridgePurlinGeo: THREE.BoxGeometry;
  midPurlinGeo: THREE.BoxGeometry;
  kingPostGeo: THREE.BoxGeometry;
  rafterGeo: THREE.BoxGeometry;
  braceGeo: THREE.BoxGeometry;
  mabatiPanelGeo: THREE.BoxGeometry;
  ridgeCapGeo: THREE.BoxGeometry;
  drapedFrontTarpGeo: THREE.BufferGeometry;
  sideFlapTarpGeo: THREE.BufferGeometry;
  tarpTieCordGeo: THREE.CylinderGeometry;
  tableLegGeo: THREE.BoxGeometry;
  tableRailLongGeo: THREE.BoxGeometry;
  tableRailSideGeo: THREE.BoxGeometry;
  slatPlankGeo: THREE.BoxGeometry;
  curbStripGeo: THREE.BoxGeometry;
  basinGeo: THREE.CylinderGeometry;
  basinRimGeo: THREE.TorusGeometry;
  basketGeo: THREE.CylinderGeometry;
  crateGeo: THREE.BoxGeometry;
  crateRimGeo: THREE.BoxGeometry;
  sackGeo: THREE.CylinderGeometry;
  sackNeckGeo: THREE.CylinderGeometry;
  matookeStalkGeo: THREE.CylinderGeometry;
  twineLongGeo: THREE.CylinderGeometry;
  onionBraidCoreGeo: THREE.CylinderGeometry;
  tomatoGeo: THREE.SphereGeometry;
  onionGeo: THREE.SphereGeometry;
  matookeFingerGeo: THREE.BufferGeometry;
  cabbageGeo: THREE.IcosahedronGeometry;
  pineappleGeo: THREE.SphereGeometry;
}

function createDrapedTarpGeometry(
  width: number,
  drop: number,
  segsX: number,
  segsY: number,
  sagDepth: number,
): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(width, drop, segsX, segsY);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Normalized vertical drop: 0 at top edge, 1 at bottom hem
    const vNorm = 0.5 - y / drop;
    const pleat = Math.sin((x / width) * Math.PI * 5) * 0.028 * vNorm;
    const catenary = Math.sin(vNorm * Math.PI) * sagDepth;
    const hemWave = Math.cos((x / width) * Math.PI * 3) * 0.022 * vNorm;
    pos.setZ(i, pleat + catenary);
    pos.setY(i, y + hemWave);
  }
  geo.computeVertexNormals();
  return geo;
}

function createCurvedMatookeFingerGeometry(): THREE.BufferGeometry {
  const geo = new THREE.CylinderGeometry(0.011, 0.017, 0.165, 6, 4);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i); // -0.0825 .. +0.0825
    const t = (y + 0.0825) / 0.165;
    // Taper tip & base slightly and add characteristic plantain curve
    const tipTaper = t > 0.78 ? 0.55 : t < 0.14 ? 0.72 : 1.0;
    const bend = Math.sin(t * Math.PI) * 0.026;
    pos.setX(i, pos.getX(i) * tipTaper);
    pos.setZ(i, pos.getZ(i) * tipTaper + bend);
  }
  geo.computeVertexNormals();
  return geo;
}

function createSharedProduceStallGeos(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
): SharedProduceStallGeos {
  return {
    postGeo: trackGeo(new THREE.BoxGeometry(0.075, 2.08, 0.075)),
    footShoeGeo: trackGeo(new THREE.BoxGeometry(0.125, 0.065, 0.125)),
    gussetGeo: trackGeo(new THREE.BoxGeometry(0.105, 0.105, 0.095)),
    eaveLongGeo: trackGeo(new THREE.BoxGeometry(2.38, 0.062, 0.062)),
    tieCrossGeo: trackGeo(new THREE.BoxGeometry(0.058, 0.062, 1.30)),
    ridgePurlinGeo: trackGeo(new THREE.BoxGeometry(2.42, 0.058, 0.058)),
    midPurlinGeo: trackGeo(new THREE.BoxGeometry(2.42, 0.036, 0.036)),
    kingPostGeo: trackGeo(new THREE.BoxGeometry(0.052, 0.34, 0.052)),
    rafterGeo: trackGeo(new THREE.BoxGeometry(0.048, 0.052, 0.78)),
    braceGeo: trackGeo(new THREE.BoxGeometry(0.044, 0.44, 0.044)),
    mabatiPanelGeo: trackGeo(new THREE.BoxGeometry(2.46, 0.026, 0.88)),
    ridgeCapGeo: trackGeo(new THREE.BoxGeometry(2.48, 0.038, 0.18)),
    drapedFrontTarpGeo: trackGeo(createDrapedTarpGeometry(2.44, 0.38, 12, 4, 0.06)),
    sideFlapTarpGeo: trackGeo(createDrapedTarpGeometry(1.24, 0.46, 8, 4, 0.045)),
    tarpTieCordGeo: trackGeo(new THREE.CylinderGeometry(0.007, 0.007, 0.22, 5)),
    tableLegGeo: trackGeo(new THREE.BoxGeometry(0.062, 0.84, 0.062)),
    tableRailLongGeo: trackGeo(new THREE.BoxGeometry(2.22, 0.048, 0.048)),
    tableRailSideGeo: trackGeo(new THREE.BoxGeometry(0.048, 0.048, 1.14)),
    slatPlankGeo: trackGeo(new THREE.BoxGeometry(2.18, 0.026, 0.102)),
    curbStripGeo: trackGeo(new THREE.BoxGeometry(2.20, 0.052, 0.028)),
    basinGeo: trackGeo(new THREE.CylinderGeometry(0.185, 0.12, 0.102, 12)),
    basinRimGeo: trackGeo(new THREE.TorusGeometry(0.185, 0.011, 6, 14)),
    basketGeo: trackGeo(new THREE.CylinderGeometry(0.20, 0.135, 0.15, 12)),
    crateGeo: trackGeo(new THREE.BoxGeometry(0.44, 0.23, 0.34)),
    crateRimGeo: trackGeo(new THREE.BoxGeometry(0.46, 0.038, 0.36)),
    sackGeo: trackGeo(new THREE.CylinderGeometry(0.165, 0.195, 0.40, 10)),
    sackNeckGeo: trackGeo(new THREE.CylinderGeometry(0.06, 0.13, 0.085, 8)),
    matookeStalkGeo: trackGeo(new THREE.CylinderGeometry(0.021, 0.014, 0.44, 6)),
    twineLongGeo: trackGeo(new THREE.CylinderGeometry(0.0065, 0.0065, 0.30, 5)),
    onionBraidCoreGeo: trackGeo(new THREE.CylinderGeometry(0.011, 0.011, 0.28, 5)),
    tomatoGeo: trackGeo(new THREE.SphereGeometry(0.036, 7, 6)),
    onionGeo: trackGeo(new THREE.SphereGeometry(0.031, 7, 6)),
    matookeFingerGeo: trackGeo(createCurvedMatookeFingerGeometry()),
    cabbageGeo: trackGeo(new THREE.IcosahedronGeometry(0.072, 1)),
    pineappleGeo: trackGeo(new THREE.SphereGeometry(0.06, 7, 6)),
  };
}

function buildProduceStall(
  mats: EnvironmentMaterialSet,
  geos: SharedProduceStallGeos,
  tarpMat: THREE.MeshStandardMaterial,
  seed: number,
  collector?: ProduceInstanceCollector,
): THREE.Group {
  const g = new THREE.Group();
  g.name = `kireka_produce_stall_${seed}`;

  const dummy = new THREE.Object3D();
  const localMat = new THREE.Matrix4();
  const pushInstance = (
    target: THREE.Matrix4[],
    x: number,
    y: number,
    z: number,
    rx = 0,
    ry = 0,
    rz = 0,
    sx = 1,
    sy = 1,
    sz = 1,
  ) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(rx, ry, rz);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    localMat.copy(dummy.matrix);
    if (collector) {
      target.push(new THREE.Matrix4().multiplyMatrices(collector.worldMatrix, localMat));
    } else {
      target.push(localMat.clone());
    }
  };

  // Fallback local buckets when called outside world-batched mode
  const localTomatoes: THREE.Matrix4[] = [];
  const localOnions: THREE.Matrix4[] = [];
  const localFingers: THREE.Matrix4[] = [];
  const localCabbages: THREE.Matrix4[] = [];
  const localPineapples: THREE.Matrix4[] = [];

  const tomatoesOut = collector ? collector.tomatoes : localTomatoes;
  const onionsOut = collector ? collector.onions : localOnions;
  const fingersOut = collector ? collector.matookeFingers : localFingers;
  const cabbagesOut = collector ? collector.cabbages : localCabbages;
  const pineapplesOut = collector ? collector.pineapples : localPineapples;

  // =========================================================================
  // 1. TIMBER-AND-METAL STRUCTURAL FRAME + KING-POST ROOF TRUSSES
  // =========================================================================
  for (const px of [-1.04, 1.04]) {
    for (const pz of [-0.6, 0.6]) {
      const post = new THREE.Mesh(geos.postGeo, mats.timberPole);
      post.position.set(px, 1.04, pz);
      post.castShadow = true;
      post.receiveShadow = true;
      g.add(post);

      // Steel/concrete base footing collar
      const shoe = new THREE.Mesh(geos.footShoeGeo, mats.darkSteel);
      shoe.position.set(px, 0.035, pz);
      shoe.receiveShadow = true;
      g.add(shoe);

      // Bolted steel eave gusset bracket at post top
      const gusset = new THREE.Mesh(geos.gussetGeo, mats.darkSteel);
      gusset.position.set(px, 2.04, pz);
      g.add(gusset);
    }
  }

  // Front & back eave beams + gable cross tie-beams
  for (const ez of [-0.6, 0.6]) {
    const eave = new THREE.Mesh(geos.eaveLongGeo, mats.timberPole);
    eave.position.set(0, 2.08, ez);
    eave.castShadow = true;
    g.add(eave);
  }
  for (const tx of [-1.04, 0, 1.04]) {
    const tie = new THREE.Mesh(geos.tieCrossGeo, mats.timberPole);
    tie.position.set(tx, 2.08, 0);
    g.add(tie);
  }

  // Diagonal timber corner wind-braces (characteristic Ugandan market construction)
  for (const px of [-1.04, 1.04]) {
    const xSign = px < 0 ? 1 : -1;
    for (const pz of [-0.6, 0.6]) {
      const brace = new THREE.Mesh(geos.braceGeo, mats.timberPole);
      brace.position.set(px + xSign * 0.16, 1.92, pz);
      brace.rotation.z = xSign * 0.78;
      g.add(brace);
    }
  }

  // King-post gable trusses & purlins
  const ridgePurlin = new THREE.Mesh(geos.ridgePurlinGeo, mats.timberPole);
  ridgePurlin.position.set(0, 2.40, 0);
  g.add(ridgePurlin);

  for (const pz of [-0.36, 0.36]) {
    const midPurlin = new THREE.Mesh(geos.midPurlinGeo, mats.timberPole);
    midPurlin.position.set(0, 2.26, pz);
    g.add(midPurlin);
  }

  for (const tx of [-1.04, 0, 1.04]) {
    const kingPost = new THREE.Mesh(geos.kingPostGeo, mats.timberPole);
    kingPost.position.set(tx, 2.24, 0);
    g.add(kingPost);

    const frontRafter = new THREE.Mesh(geos.rafterGeo, mats.timberPole);
    frontRafter.position.set(tx, 2.26, 0.35);
    frontRafter.rotation.x = 0.42;
    g.add(frontRafter);

    const backRafter = new THREE.Mesh(geos.rafterGeo, mats.timberPole);
    backRafter.position.set(tx, 2.26, -0.35);
    backRafter.rotation.x = -0.42;
    g.add(backRafter);
  }

  // =========================================================================
  // 2. CORRUGATED MABATI ROOFING + DRAPED FABRIC TARPAULIN FLAPS
  // =========================================================================
  const roofMat = seed % 2 === 0 ? mats.mabatiRust : mats.mabatiSilver;

  const frontMabati = new THREE.Mesh(geos.mabatiPanelGeo, roofMat);
  frontMabati.position.set(0, 2.28, 0.40);
  frontMabati.rotation.x = 0.42;
  frontMabati.castShadow = true;
  frontMabati.receiveShadow = true;
  g.add(frontMabati);

  const backMabati = new THREE.Mesh(geos.mabatiPanelGeo, roofMat);
  backMabati.position.set(0, 2.28, -0.40);
  backMabati.rotation.x = -0.42;
  backMabati.castShadow = true;
  backMabati.receiveShadow = true;
  g.add(backMabati);

  const ridgeCap = new THREE.Mesh(geos.ridgeCapGeo, mats.shutterGrey);
  ridgeCap.position.set(0, 2.45, 0);
  ridgeCap.castShadow = true;
  g.add(ridgeCap);

  // Draped fabric tarpaulin canopy valance hanging from front eave + suspension cords
  const frontTarp = new THREE.Mesh(geos.drapedFrontTarpGeo, tarpMat);
  frontTarp.position.set(0, 1.90, 0.67);
  frontTarp.rotation.x = 0.18;
  frontTarp.castShadow = true;
  g.add(frontTarp);

  // Inner draped under-canopy cloth slung beneath the tie beams (Ref 1 white/blue catenary tarp)
  const underCanopyMat = seed % 2 === 1 ? mats.tarpWhiteBlue : tarpMat;
  const underCanopy = new THREE.Mesh(geos.drapedFrontTarpGeo, underCanopyMat);
  underCanopy.position.set(0, 2.03, 0.22);
  underCanopy.rotation.x = Math.PI / 2;
  underCanopy.scale.set(0.92, 1.85, 1.15);
  g.add(underCanopy);

  // Side draped shade tarp wing (alternating left/right side for organic variation)
  const sideDir = seed % 2 === 0 ? 1 : -1;
  const sideFlap = new THREE.Mesh(geos.sideFlapTarpGeo, tarpMat);
  sideFlap.position.set(sideDir * 1.10, 1.85, 0);
  sideFlap.rotation.y = sideDir * (Math.PI / 2);
  sideFlap.rotation.x = 0.12;
  sideFlap.castShadow = true;
  g.add(sideFlap);

  for (const cx of [-0.95, 0, 0.95]) {
    const cord = new THREE.Mesh(geos.tarpTieCordGeo, mats.twineCordMat);
    cord.position.set(cx, 2.06, 0.63);
    cord.rotation.x = 0.25;
    g.add(cord);
  }

  // =========================================================================
  // 3. STEPPED SLATTED WOODEN DISPLAY BENCH & LOWER STORAGE RACK
  // =========================================================================
  for (const lx of [-1.02, 0, 1.02]) {
    for (const lz of [-0.52, 0.52]) {
      const leg = new THREE.Mesh(geos.tableLegGeo, mats.timberPole);
      leg.position.set(lx, 0.42, lz);
      leg.castShadow = true;
      g.add(leg);
    }
    const sideRail = new THREE.Mesh(geos.tableRailSideGeo, mats.timberPole);
    sideRail.position.set(lx, 0.71, 0);
    g.add(sideRail);

    const lowSideRail = new THREE.Mesh(geos.tableRailSideGeo, mats.timberPole);
    lowSideRail.position.set(lx, 0.21, 0);
    g.add(lowSideRail);
  }

  for (const rz of [-0.52, 0.04, 0.52]) {
    const apron = new THREE.Mesh(geos.tableRailLongGeo, mats.timberPole);
    apron.position.set(0, 0.71, rz);
    g.add(apron);
  }

  // Lower front slatted display tier (3 wooden planks)
  for (const sz of [0.16, 0.32, 0.48]) {
    const slat = new THREE.Mesh(geos.slatPlankGeo, mats.timberMarket);
    slat.position.set(0, 0.74, sz);
    slat.rotation.x = 0.06;
    slat.castShadow = true;
    slat.receiveShadow = true;
    g.add(slat);
  }
  const frontCurb = new THREE.Mesh(geos.curbStripGeo, mats.timberPole);
  frontCurb.position.set(0, 0.76, 0.55);
  g.add(frontCurb);

  // Upper raised rear slatted display tier (3 wooden planks tilted forward)
  for (const sz of [-0.40, -0.24, -0.08]) {
    const slat = new THREE.Mesh(geos.slatPlankGeo, mats.timberMarket);
    slat.position.set(0, 0.90, sz);
    slat.rotation.x = 0.11;
    slat.castShadow = true;
    slat.receiveShadow = true;
    g.add(slat);
  }
  const tierRiser = new THREE.Mesh(geos.curbStripGeo, mats.timberPole);
  tierRiser.position.set(0, 0.85, 0.02);
  g.add(tierRiser);

  // Under-table slatted storage shelf
  for (const sz of [-0.34, -0.14, 0.06]) {
    const lowSlat = new THREE.Mesh(geos.slatPlankGeo, mats.timberMarket);
    lowSlat.position.set(0, 0.24, sz);
    lowSlat.receiveShadow = true;
    g.add(lowSlat);
  }

  // =========================================================================
  // 4. KARAI BASINS, WOVEN BASKETS, CRATES, SACKS & UGANDAN PRODUCE
  // =========================================================================
  const basinMats = [mats.basinBlue, mats.basinGreen, mats.basinPink, mats.basinYellow];

  const addKaraiBasin = (bx: number, by: number, bz: number, tiltX: number, bMat: THREE.MeshStandardMaterial) => {
    const bGroup = new THREE.Group();
    bGroup.position.set(bx, by, bz);
    bGroup.rotation.x = tiltX;

    const bowl = new THREE.Mesh(geos.basinGeo, bMat);
    bowl.castShadow = true;
    bowl.receiveShadow = true;
    bGroup.add(bowl);

    const rim = new THREE.Mesh(geos.basinRimGeo, bMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.05;
    bGroup.add(rim);

    g.add(bGroup);
  };

  // Helper: Tomato pyramid inside a basin (11 glossy red tomatoes in 3 layers)
  const addTomatoPyramid = (cx: number, cy: number, cz: number, tiltX: number) => {
    const sinT = Math.sin(tiltX);
    const cosT = Math.cos(tiltX);
    const placeT = (dx: number, dy: number, dz: number, s = 1) => {
      const wy = cy + dy * cosT - dz * sinT;
      const wz = cz + dy * sinT + dz * cosT;
      pushInstance(tomatoesOut, cx + dx, wy, wz, 0, dx * 7, 0, 1.05 * s, 0.84 * s, 1.05 * s);
    };
    // Bottom ring of 6 + center
    placeT(0, 0.032, 0, 1.02);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      placeT(Math.cos(a) * 0.095, 0.028, Math.sin(a) * 0.095, 0.98);
    }
    // Mid ring of 3
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.4;
      placeT(Math.cos(a) * 0.048, 0.078, Math.sin(a) * 0.048, 0.94);
    }
    // Apex tomato
    placeT(0, 0.122, 0, 0.92);
  };

  // Helper: Heaped purple/red onions in a basin (10 bulbs)
  const addOnionHeap = (cx: number, cy: number, cz: number, tiltX: number) => {
    const sinT = Math.sin(tiltX);
    const cosT = Math.cos(tiltX);
    const placeO = (dx: number, dy: number, dz: number, s = 1) => {
      const wy = cy + dy * cosT - dz * sinT;
      const wz = cz + dy * sinT + dz * cosT;
      pushInstance(onionsOut, cx + dx, wy, wz, dx * 3, dz * 5, 0, 1.0 * s, 0.9 * s, 1.0 * s);
    };
    placeO(0, 0.035, 0, 1.05);
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + 0.2;
      placeO(Math.cos(a) * 0.09, 0.025, Math.sin(a) * 0.09, 0.95);
    }
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      placeO(Math.cos(a) * 0.042, 0.072, Math.sin(a) * 0.042, 0.92);
    }
  };

  // Helper: Cabbages / green avocados in a woven basket or basin
  const addCabbagePile = (cx: number, cy: number, cz: number, count: number) => {
    for (let k = 0; k < count; k++) {
      const a = (k / Math.max(1, count)) * Math.PI * 2 + seed * 0.5;
      const r = k === 0 ? 0 : 0.088;
      const dy = k === 0 ? 0.072 : 0.042;
      pushInstance(
        cabbagesOut,
        cx + Math.cos(a) * r,
        cy + dy,
        cz + Math.sin(a) * r,
        k * 0.4,
        a,
        0,
        1.05,
        0.9,
        1.05,
      );
    }
  };

  // Helper: Pineapples / ripe papayas in a basket or basin
  const addPineapplePile = (cx: number, cy: number, cz: number) => {
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + 0.4;
      const px = cx + Math.cos(a) * 0.075;
      const pz = cz + Math.sin(a) * 0.075;
      pushInstance(pineapplesOut, px, cy + 0.065, pz, 0.28 * Math.sin(a), a, -0.25 * Math.cos(a), 0.92, 1.35, 0.92);
      // Leafy green pineapple crown
      pushInstance(cabbagesOut, px + Math.cos(a) * 0.02, cy + 0.155, pz + Math.sin(a) * 0.02, 0, a, 0, 0.46, 0.42, 0.46);
    }
  };

  // Populate Upper Raised Bench Tier (5 slots across x = -0.80 .. +0.80, z = -0.23, y = 0.96)
  const upperSlots = [-0.78, -0.39, 0.0, 0.39, 0.78];
  for (let s = 0; s < upperSlots.length; s++) {
    const bx = upperSlots[s];
    const kind = (seed + s) % 4;
    if (kind === 2) {
      // Woven basket with green cabbages
      const basket = new THREE.Mesh(geos.basketGeo, mats.wovenBasketMat);
      basket.position.set(bx, 0.97, -0.23);
      basket.rotation.x = 0.11;
      basket.castShadow = true;
      g.add(basket);
      addCabbagePile(bx, 0.99, -0.23, 4);
    } else {
      const bMat = basinMats[(seed + s) % basinMats.length];
      addKaraiBasin(bx, 0.96, -0.23, 0.11, bMat);
      if (kind === 0 || kind === 1) {
        addTomatoPyramid(bx, 0.98, -0.23, 0.11);
      } else {
        addOnionHeap(bx, 0.98, -0.23, 0.11);
      }
    }
  }

  // Populate Lower Front Bench Tier (5 slots across x = -0.78 .. +0.78, z = +0.32, y = 0.79)
  const lowerSlots = [-0.78, -0.39, 0.0, 0.39, 0.78];
  for (let s = 0; s < lowerSlots.length; s++) {
    const bx = lowerSlots[s];
    const kind = (seed + s + 1) % 4;
    if (kind === 3) {
      const basket = new THREE.Mesh(geos.basketGeo, mats.wovenBasketMat);
      basket.position.set(bx, 0.80, 0.32);
      basket.rotation.x = 0.06;
      basket.castShadow = true;
      g.add(basket);
      addPineapplePile(bx, 0.82, 0.32);
    } else {
      const bMat = basinMats[(seed + s + 2) % basinMats.length];
      addKaraiBasin(bx, 0.79, 0.32, 0.06, bMat);
      if (kind === 0) {
        addTomatoPyramid(bx, 0.81, 0.32, 0.06);
      } else if (kind === 1) {
        addOnionHeap(bx, 0.81, 0.32, 0.06);
      } else {
        addCabbagePile(bx, 0.81, 0.32, 3);
      }
    }
  }

  // =========================================================================
  // 5. HANGING & STACKED MATOOKE BUNCHES + HANGING ONION BRAIDS (Ref 2!)
  // =========================================================================
  const upVec = new THREE.Vector3(0, 1, 0);
  const zAxis = new THREE.Vector3(0, 0, 1);
  const fingerDir = new THREE.Vector3();
  const fingerQuat = new THREE.Quaternion();
  const stalkQuat = new THREE.Quaternion();
  const eulerHelper = new THREE.Euler();

  const addMatookeBunch = (mx: number, my: number, mz: number, rotZ = 0, hanging = true) => {
    if (hanging) {
      const twine = new THREE.Mesh(geos.twineLongGeo, mats.twineCordMat);
      twine.position.set(mx, my + 0.28, mz);
      g.add(twine);
    }

    const stalk = new THREE.Mesh(geos.matookeStalkGeo, mats.produceMatookeStalk);
    stalk.position.set(mx, my, mz);
    stalk.rotation.z = rotZ;
    stalk.castShadow = true;
    g.add(stalk);

    const cosZ = Math.cos(rotZ);
    const sinZ = Math.sin(rotZ);
    stalkQuat.setFromAxisAngle(zAxis, rotZ);

    // 3 radial tiers of 7 curved green plantain fingers (21 fingers per bunch)
    const tiers = [
      { dy: 0.13, rad: 0.072, yBias: -0.34, scale: 0.98 },
      { dy: 0.01, rad: 0.068, yBias: -0.42, scale: 0.92 },
      { dy: -0.11, rad: 0.056, yBias: -0.48, scale: 0.82 },
    ];
    for (let tIdx = 0; tIdx < tiers.length; tIdx++) {
      const tier = tiers[tIdx];
      for (let f = 0; f < 7; f++) {
        const ang = (f / 7) * Math.PI * 2 + tIdx * 0.42;
        const lx = Math.cos(ang) * tier.rad;
        const lz = Math.sin(ang) * tier.rad;
        const ly = tier.dy;
        const wx = mx + lx * cosZ - ly * sinZ;
        const wy = my + lx * sinZ + ly * cosZ;
        const wz = mz + lz;

        fingerDir.set(Math.cos(ang), tier.yBias, Math.sin(ang)).normalize();
        fingerQuat.setFromUnitVectors(upVec, fingerDir);
        fingerQuat.premultiply(stalkQuat);
        eulerHelper.setFromQuaternion(fingerQuat, 'XYZ');

        pushInstance(
          fingersOut,
          wx,
          wy,
          wz,
          eulerHelper.x,
          eulerHelper.y,
          eulerHelper.z,
          tier.scale,
          tier.scale,
          tier.scale,
        );
      }
    }
  };

  // Two signature hanging matooke bunches suspended from front eave beam
  addMatookeBunch(-0.76, 1.72 + (seed % 2) * 0.08, 0.58, 0.04, true);
  addMatookeBunch(0.76, 1.66 + ((seed + 1) % 2) * 0.1, 0.58, -0.05, true);
  if (seed % 2 === 0) {
    addMatookeBunch(0.02, 1.78, 0.58, 0.02, true);
  }

  // Hanging braided purple/red onion cluster tied to front-left or front-right post (Ref 2!)
  const onionPostX = seed % 2 === 0 ? -1.04 : 1.04;
  const braidCore = new THREE.Mesh(geos.onionBraidCoreGeo, mats.twineCordMat);
  braidCore.position.set(onionPostX, 1.44, 0.67);
  g.add(braidCore);

  for (let row = 0; row < 4; row++) {
    const ry = 1.32 + row * 0.068;
    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + row * 0.65;
      pushInstance(
        onionsOut,
        onionPostX + Math.cos(ang) * 0.038,
        ry,
        0.67 + Math.sin(ang) * 0.038,
        0.2,
        ang,
        0,
        0.92,
        0.86,
        0.92,
      );
    }
  }

  // =========================================================================
  // 6. UNDER-TABLE CRATES, BURLAP SACKS & GROUND MATOOKE BUNCH
  // =========================================================================
  const crateMats = [mats.crateGreen, mats.crateYellow, mats.crateBlue, mats.crateRed];
  for (let c = 0; c < 2; c++) {
    const cx = -0.62 + c * 1.24;
    const cMat = crateMats[(seed + c) % crateMats.length];
    const crate = new THREE.Mesh(geos.crateGeo, cMat);
    crate.position.set(cx, 0.115, 0.24);
    crate.rotation.y = (c === 0 ? 1 : -1) * 0.08;
    crate.castShadow = true;
    crate.receiveShadow = true;
    g.add(crate);

    const crateRim = new THREE.Mesh(geos.crateRimGeo, cMat);
    crateRim.position.set(cx, 0.22, 0.24);
    crateRim.rotation.y = (c === 0 ? 1 : -1) * 0.08;
    g.add(crateRim);
  }

  // Tied burlap produce sack resting beside/under bench
  const sackX = seed % 2 === 0 ? -0.22 : 0.22;
  const sack = new THREE.Mesh(geos.sackGeo, mats.burlapSackMat);
  sack.position.set(sackX, 0.20, -0.14);
  sack.rotation.z = seed % 2 === 0 ? 0.06 : -0.06;
  sack.castShadow = true;
  sack.receiveShadow = true;
  g.add(sack);

  const sackNeck = new THREE.Mesh(geos.sackNeckGeo, mats.burlapSackMat);
  sackNeck.position.set(sackX + (seed % 2 === 0 ? -0.02 : 0.02), 0.43, -0.14);
  g.add(sackNeck);

  // Ground matooke bunch leaning on lower shelf front edge
  addMatookeBunch(-sackX, 0.22, 0.36, 0.92, false);

  // If no external batch collector was supplied, emit local InstancedMeshes on this group
  if (!collector) {
    const emitLocalInstances = (
      matrices: THREE.Matrix4[],
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
    ) => {
      if (matrices.length === 0) return;
      const im = new THREE.InstancedMesh(geo, mat, matrices.length);
      for (let idx = 0; idx < matrices.length; idx++) {
        im.setMatrixAt(idx, matrices[idx]);
      }
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingSphere();
      im.castShadow = true;
      im.receiveShadow = true;
      g.add(im);
    };
    emitLocalInstances(tomatoesOut, geos.tomatoGeo, mats.produceTomatoRed);
    emitLocalInstances(onionsOut, geos.onionGeo, mats.produceOnionPurple);
    emitLocalInstances(fingersOut, geos.matookeFingerGeo, mats.produceMatookeGreen);
    emitLocalInstances(cabbagesOut, geos.cabbageGeo, mats.produceCabbageGreen);
    emitLocalInstances(pineapplesOut, geos.pineappleGeo, mats.producePineappleYellow);
  }

  return g;
}

function createMarketUmbrella(
  mats: EnvironmentMaterialSet,
  withSeatedVendor = false,
): THREE.Group {
  const g = new THREE.Group();

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 2.3, 8), mats.chromeTrim);
  pole.position.y = 1.15;
  pole.castShadow = true;
  g.add(pole);

  const canopy = new THREE.Mesh(
    new THREE.ConeGeometry(1.48, 0.56, 8, 1, true),
    mats.umbrellaStriped,
  );
  canopy.position.y = 2.28;
  canopy.castShadow = true;
  g.add(canopy);

  // Produce basket beneath umbrella
  const basket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.22, 0.22, 10),
    mats.timberPole,
  );
  basket.position.set(0.42, 0.11, 0.25);
  g.add(basket);

  const tomatoes = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mats.crateRed,
  );
  tomatoes.position.set(0.42, 0.2, 0.25);
  g.add(tomatoes);

  if (withSeatedVendor) {
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.4, 10), mats.crateBlue);
    stool.position.set(-0.32, 0.2, -0.1);
    g.add(stool);

    const skirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.24, 0.46, 10),
      mats.kitengeSkirtMat,
    );
    skirt.position.set(-0.32, 0.42, 0.05);
    g.add(skirt);

    const torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.14, 0.42, 8),
      mats.crateYellow,
    );
    torso.position.set(-0.32, 0.82, -0.04);
    torso.castShadow = true;
    g.add(torso);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.125, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x4a2c1d, roughness: 0.65 }),
    );
    head.position.set(-0.32, 1.14, -0.04);
    g.add(head);
  }

  return g;
}

interface SharedMarketHallGeos {
  pedestalGeo: THREE.BoxGeometry;
  baseplateGeo: THREE.BoxGeometry;
  columnGeo: THREE.CylinderGeometry;
  haunchGeo: THREE.BoxGeometry;
  trussVertStrutGeo: THREE.BoxGeometry;
  trussDiagStrutGeo: THREE.BoxGeometry;
  roofDiagStrutGeo: THREE.BoxGeometry;
  kingPostGeo: THREE.BoxGeometry;
  downpipeGeo: THREE.CylinderGeometry;
  signBracketGeo: THREE.BoxGeometry;
  bayWallTallGeo: THREE.BoxGeometry;
  bayWallStepGeo: THREE.BoxGeometry;
  bayBackRailGeo: THREE.BoxGeometry;
  bayCounterSlatGeo: THREE.BoxGeometry;
  bayPostGeo: THREE.BoxGeometry;
  sackHorizontalGeo: THREE.CylinderGeometry;
  sackUprightGeo: THREE.CylinderGeometry;
  watermelonGeo: THREE.SphereGeometry;
  bananaFingerGeo: THREE.BufferGeometry;
  clayPotBodyGeo: THREE.CylinderGeometry;
  basketGeo: THREE.CylinderGeometry;
  crateGeo: THREE.BoxGeometry;
  tarpCoverGeo: THREE.BoxGeometry;
}

function createSharedMarketHallGeos(
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
): SharedMarketHallGeos {
  return {
    pedestalGeo: trackGeo(new THREE.BoxGeometry(0.32, 0.22, 0.32)),
    baseplateGeo: trackGeo(new THREE.BoxGeometry(0.28, 0.04, 0.28)),
    columnGeo: trackGeo(new THREE.CylinderGeometry(0.105, 0.115, 4.10, 10)),
    haunchGeo: trackGeo(new THREE.BoxGeometry(0.16, 0.34, 0.34)),
    trussVertStrutGeo: trackGeo(new THREE.BoxGeometry(0.055, 0.62, 0.055)),
    trussDiagStrutGeo: trackGeo(new THREE.BoxGeometry(1.12, 0.048, 0.048)),
    roofDiagStrutGeo: trackGeo(new THREE.BoxGeometry(0.052, 0.052, 1.38)),
    kingPostGeo: trackGeo(new THREE.BoxGeometry(0.075, 1.14, 0.075)),
    downpipeGeo: trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 4.16, 8)),
    signBracketGeo: trackGeo(new THREE.BoxGeometry(0.06, 0.06, 0.34)),
    bayWallTallGeo: trackGeo(new THREE.BoxGeometry(0.09, 0.94, 0.78)),
    bayWallStepGeo: trackGeo(new THREE.BoxGeometry(0.09, 0.58, 0.78)),
    bayBackRailGeo: trackGeo(new THREE.BoxGeometry(1.88, 0.06, 0.06)),
    bayCounterSlatGeo: trackGeo(new THREE.BoxGeometry(1.84, 0.036, 0.24)),
    bayPostGeo: trackGeo(new THREE.BoxGeometry(0.065, 1.05, 0.065)),
    sackHorizontalGeo: trackGeo(new THREE.CylinderGeometry(0.19, 0.20, 0.66, 8)),
    sackUprightGeo: trackGeo(new THREE.CylinderGeometry(0.20, 0.23, 0.62, 9)),
    watermelonGeo: trackGeo(new THREE.SphereGeometry(0.115, 8, 6)),
    bananaFingerGeo: trackGeo(createCurvedMatookeFingerGeometry()),
    clayPotBodyGeo: trackGeo(new THREE.CylinderGeometry(0.085, 0.125, 0.24, 9)),
    basketGeo: trackGeo(new THREE.CylinderGeometry(0.22, 0.15, 0.18, 10)),
    crateGeo: trackGeo(new THREE.BoxGeometry(0.48, 0.24, 0.36)),
    tarpCoverGeo: trackGeo(new THREE.BoxGeometry(0.95, 0.06, 0.68)),
  };
}

function buildKirekaMarketShed(
  mats: EnvironmentMaterialSet,
  geos: SharedMarketHallGeos,
  trackGeo: <T extends THREE.BufferGeometry>(g: T) => T,
  trackMat: <T extends THREE.Material>(m: T) => T,
  bannerTex: THREE.Texture,
  roofMat: THREE.MeshStandardMaterial,
  width = 13.5,
  depth = 6.2,
  withBanner = false,
): THREE.Group {
  const g = new THREE.Group();
  g.name = withBanner ? 'kireka_main_market_west' : 'kireka_main_market_east';

  const floorH = 0.16;
  const colH = 4.10;
  const eaveY = floorH + colH; // 4.26
  const ridgeY = eaveY + 1.14; // 5.40
  const halfW = width / 2;
  const halfD = depth / 2;
  const frontColZ = halfD - 0.36;
  const rearColZ = -halfD + 0.36;
  const roofPitch = Math.atan2(1.14, halfD);

  const dummy = new THREE.Object3D();
  const addInstanced = (
    matrices: THREE.Matrix4[],
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    castShadow = true,
    receiveShadow = true,
  ) => {
    if (matrices.length === 0) return;
    const im = new THREE.InstancedMesh(geo, mat, matrices.length);
    for (let i = 0; i < matrices.length; i++) {
      im.setMatrixAt(i, matrices[i]);
    }
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
    im.castShadow = castShadow;
    im.receiveShadow = receiveShadow;
    g.add(im);
  };

  // =========================================================================
  // 1. WEATHERED CONCRETE FLOOR SLAB, PERIMETER CURB & ENTRY RAMP
  // =========================================================================
  const floor = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width, floorH, depth)),
    mats.marketFloorConcreteMat,
  );
  floor.position.y = floorH / 2;
  floor.receiveShadow = true;
  g.add(floor);

  const frontCurb = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.16, 0.08, 0.14)),
    mats.concreteCurb,
  );
  frontCurb.position.set(0, 0.04, halfD + 0.05);
  frontCurb.receiveShadow = true;
  g.add(frontCurb);

  const entryRamp = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(3.4, 0.12, 0.56)),
    mats.concreteCurb,
  );
  entryRamp.position.set(0, 0.04, halfD + 0.24);
  entryRamp.rotation.x = 0.18;
  entryRamp.receiveShadow = true;
  g.add(entryRamp);

  // =========================================================================
  // 2. STRUCTURAL COLUMNS, FOOTINGS, STEEL ROOF TRUSSES & PURLINS
  // =========================================================================
  const colXs = [
    -halfW + 0.55,
    (-halfW + 0.55) * 0.5,
    0,
    (halfW - 0.55) * 0.5,
    halfW - 0.55,
  ];

  const pedestalMats: THREE.Matrix4[] = [];
  const baseplateMats: THREE.Matrix4[] = [];
  const columnMats: THREE.Matrix4[] = [];
  const haunchMats: THREE.Matrix4[] = [];
  const kingPostMats: THREE.Matrix4[] = [];
  const roofDiagMats: THREE.Matrix4[] = [];

  for (const px of colXs) {
    for (const pz of [rearColZ, frontColZ]) {
      dummy.position.set(px, floorH + 0.11, pz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      pedestalMats.push(dummy.matrix.clone());

      dummy.position.set(px, floorH + 0.24, pz);
      dummy.updateMatrix();
      baseplateMats.push(dummy.matrix.clone());

      dummy.position.set(px, floorH + colH / 2, pz);
      dummy.updateMatrix();
      columnMats.push(dummy.matrix.clone());

      dummy.position.set(px, eaveY - 0.14, pz);
      dummy.updateMatrix();
      haunchMats.push(dummy.matrix.clone());
    }

    // Transverse tie chord + sloped rafters + king-post + diagonal truss webs
    const tieBeam = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.08, 0.085, depth - 0.52)),
      mats.trussSteel,
    );
    tieBeam.position.set(px, eaveY, 0);
    g.add(tieBeam);

    dummy.position.set(px, eaveY + 0.57, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    kingPostMats.push(dummy.matrix.clone());

    const rafterLen = Math.hypot(halfD + 0.42, 1.14);
    const rafterGeo = trackGeo(new THREE.BoxGeometry(0.075, 0.08, rafterLen));
    for (const side of [-1, 1]) {
      const rafter = new THREE.Mesh(rafterGeo, mats.trussSteel);
      rafter.position.set(px, eaveY + 0.54, side * (halfD * 0.5 + 0.12));
      rafter.rotation.x = side * roofPitch;
      g.add(rafter);

      // Two diagonal truss web struts per half-truss (bounded cleanly below rafter)
      dummy.position.set(px, eaveY + 0.38, side * (halfD * 0.28));
      dummy.rotation.set(-side * 0.56, 0, 0);
      dummy.scale.set(1, 1, 0.92);
      dummy.updateMatrix();
      roofDiagMats.push(dummy.matrix.clone());

      dummy.position.set(px, eaveY + 0.26, side * (halfD * 0.56));
      dummy.rotation.set(side * 0.44, 0, 0);
      dummy.scale.set(1, 1, 0.72);
      dummy.updateMatrix();
      roofDiagMats.push(dummy.matrix.clone());
    }
  }

  addInstanced(pedestalMats, geos.pedestalGeo, mats.concreteCurb, true, true);
  addInstanced(baseplateMats, geos.baseplateGeo, mats.darkSteel, false, true);
  addInstanced(columnMats, geos.columnGeo, mats.marketSteelColumnMat, true, true);
  addInstanced(haunchMats, geos.haunchGeo, mats.trussSteel, false, false);
  addInstanced(kingPostMats, geos.kingPostGeo, mats.trussSteel, false, false);
  addInstanced(roofDiagMats, geos.roofDiagStrutGeo, mats.trussSteel, false, false);

  // Longitudinal top & bottom truss chords along front & rear elevations (open Warren lattice)
  const chordGeo = trackGeo(new THREE.BoxGeometry(width - 0.85, 0.075, 0.075));
  const lowerEaveY = eaveY - 0.62; // 3.64
  const vertStrutMats: THREE.Matrix4[] = [];
  const diagStrutMats: THREE.Matrix4[] = [];

  for (const ez of [rearColZ, frontColZ]) {
    const topChord = new THREE.Mesh(chordGeo, mats.trussSteel);
    topChord.position.set(0, eaveY, ez);
    g.add(topChord);

    const bottomChord = new THREE.Mesh(chordGeo, mats.trussSteel);
    bottomChord.position.set(0, lowerEaveY, ez);
    g.add(bottomChord);

    const segStep = (width - 1.2) / 10;
    const diagLen = Math.hypot(segStep, 0.62);
    const diagAngle = Math.atan2(0.62, segStep);
    for (let s = 0; s <= 10; s++) {
      const sx = -halfW + 0.6 + s * segStep;
      dummy.position.set(sx, (eaveY + lowerEaveY) / 2, ez);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      vertStrutMats.push(dummy.matrix.clone());

      if (s < 10) {
        dummy.position.set(sx + segStep * 0.5, (eaveY + lowerEaveY) / 2, ez);
        dummy.rotation.set(0, 0, s % 2 === 0 ? diagAngle : -diagAngle);
        dummy.scale.set(diagLen / 1.12, 1, 1);
        dummy.updateMatrix();
        diagStrutMats.push(dummy.matrix.clone());
      }
    }
  }
  addInstanced(vertStrutMats, geos.trussVertStrutGeo, mats.trussSteel, false, false);
  addInstanced(diagStrutMats, geos.trussDiagStrutGeo, mats.trussSteel, false, false);

  // Longitudinal steel roof purlins underneath mabati sheets
  const purlinGeo = trackGeo(new THREE.BoxGeometry(width + 0.72, 0.045, 0.055));
  for (const side of [-1, 1]) {
    for (const frac of [0.22, 0.54, 0.86]) {
      const pz = side * (halfD * frac + 0.12);
      const py = ridgeY - frac * 1.12;
      const purlin = new THREE.Mesh(purlinGeo, mats.trussSteel);
      purlin.position.set(0, py, pz);
      purlin.rotation.x = side * roofPitch;
      g.add(purlin);
    }
  }

  // =========================================================================
  // 3. CORRUGATED MABATI ROOF, CLERESTORY RIDGE VENT, GUTTERS & DOWNPIPES
  // =========================================================================
  const slopeLen = Math.hypot(halfD + 0.55, 1.14);
  const slopeGeo = trackGeo(new THREE.BoxGeometry(width + 0.94, 0.065, slopeLen));
  for (const side of [-1, 1]) {
    const slope = new THREE.Mesh(slopeGeo, roofMat);
    slope.position.set(0, eaveY + 0.56, side * (halfD * 0.5 + 0.16));
    slope.rotation.x = side * roofPitch;
    slope.castShadow = true;
    slope.receiveShadow = true;
    g.add(slope);
  }

  // Galvanized ridge vent cap + flashing
  const ridgeCap = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(width + 0.98, 0.06, 0.42)),
    mats.marketGutterSteelMat,
  );
  ridgeCap.position.set(0, ridgeY + 0.10, 0);
  ridgeCap.castShadow = true;
  g.add(ridgeCap);

  // Left & right gable bargeboard fascia flashing
  const bargeGeo = trackGeo(new THREE.BoxGeometry(0.06, 0.13, slopeLen));
  for (const gx of [-halfW - 0.46, halfW + 0.46]) {
    for (const side of [-1, 1]) {
      const barge = new THREE.Mesh(bargeGeo, mats.shutterGrey);
      barge.position.set(gx, eaveY + 0.55, side * (halfD * 0.5 + 0.16));
      barge.rotation.x = side * roofPitch;
      g.add(barge);
    }
  }

  // Half-round galvanized rainwater gutters along eaves + 4 corner downpipes
  const gutterGeo = trackGeo(new THREE.BoxGeometry(width + 0.94, 0.085, 0.11));
  const eaveDropZ = halfD + 0.48;
  const eaveDropY = eaveY - 0.04;
  for (const side of [-1, 1]) {
    const gutter = new THREE.Mesh(gutterGeo, mats.marketGutterSteelMat);
    gutter.position.set(0, eaveDropY, side * eaveDropZ);
    gutter.castShadow = true;
    g.add(gutter);
  }

  const downpipeMats: THREE.Matrix4[] = [];
  for (const dx of [-halfW + 0.44, halfW - 0.44]) {
    for (const dz of [rearColZ - 0.12, frontColZ + 0.12]) {
      dummy.position.set(dx, floorH + 2.08, dz);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      downpipeMats.push(dummy.matrix.clone());
    }
  }
  addInstanced(downpipeMats, geos.downpipeGeo, mats.marketGutterSteelMat, true, false);

  // =========================================================================
  // 4. KIREKA MAIN MARKET FASCIA SIGNBOARD & STEEL MOUNTING FRAME
  // =========================================================================
  if (withBanner) {
    const signW = 9.1;
    const signH = 0.96;
    const signZ = frontColZ + 0.28;
    const signY = (eaveY + lowerEaveY) / 2 + 0.12;

    const signFrame = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(signW + 0.14, signH + 0.12, 0.08)),
      mats.trussSteel,
    );
    signFrame.position.set(0, signY, signZ);
    signFrame.castShadow = true;
    g.add(signFrame);

    const signMat = trackMat(
      new THREE.MeshStandardMaterial({ map: bannerTex, roughness: 0.42, metalness: 0.06 }),
    );
    const signFace = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(signW, signH)),
      signMat,
    );
    signFace.position.set(0, signY, signZ + 0.045);
    g.add(signFace);

    const bracketMats: THREE.Matrix4[] = [];
    for (const bx of [-3.6, -1.8, 0, 1.8, 3.6]) {
      for (const by of [signY - 0.28, signY + 0.28]) {
        dummy.position.set(bx, by, signZ - 0.16);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        bracketMats.push(dummy.matrix.clone());
      }
    }
    addInstanced(bracketMats, geos.signBracketGeo, mats.darkSteel, false, false);
  }

  // =========================================================================
  // 5. OPEN-SIDED STEPPED TRADING BAYS, PARTITIONS & MODEST MARKET STOCK
  // =========================================================================
  // 4 column-aligned bays along X, split by central walking aisle (z = -0.58 .. +0.58)
  const bayWallTallMats: THREE.Matrix4[] = [];
  const bayWallStepMats: THREE.Matrix4[] = [];
  const bayRailMats: THREE.Matrix4[] = [];
  const baySlatMats: THREE.Matrix4[] = [];
  const bayPostMats: THREE.Matrix4[] = [];
  const pinkSackMats: THREE.Matrix4[] = [];
  const burlapSackMats: THREE.Matrix4[] = [];
  const watermelonMats: THREE.Matrix4[] = [];
  const bananaFingerMats: THREE.Matrix4[] = [];
  const clayPotMats: THREE.Matrix4[] = [];
  const basketMats: THREE.Matrix4[] = [];
  const crateMats: THREE.Matrix4[] = [];
  const tarpCoverMats: THREE.Matrix4[] = [];

  const upVec = new THREE.Vector3(0, 1, 0);
  const fingerDir = new THREE.Vector3();
  const fingerQuat = new THREE.Quaternion();
  const fingerEuler = new THREE.Euler();

  const bayCentersX = [
    -halfW + 1.85,
    -halfW + 4.35,
    halfW - 4.35,
    halfW - 1.85,
  ];
  const rows: Array<{ zCenter: number; dirToAisle: number }> = [
    { zCenter: 1.56, dirToAisle: -1 },
    { zCenter: -1.56, dirToAisle: 1 },
  ];

  let bayIdx = 0;
  for (const row of rows) {
    for (const bx of bayCentersX) {
      const bz = row.zCenter;
      const d = row.dirToAisle; // points toward central aisle

      // Stepped sand-ochre masonry partition walls on left & right of bay (Ref 2!)
      for (const sideX of [-0.98, 0.98]) {
        dummy.position.set(bx + sideX, floorH + 0.47, bz - d * 0.36);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        bayWallTallMats.push(dummy.matrix.clone());

        dummy.position.set(bx + sideX, floorH + 0.29, bz + d * 0.40);
        dummy.updateMatrix();
        bayWallStepMats.push(dummy.matrix.clone());

        // Corner timber uprights
        dummy.position.set(bx + sideX * 0.92, floorH + 0.525, bz - d * 0.72);
        dummy.updateMatrix();
        bayPostMats.push(dummy.matrix.clone());
      }

      // Low rear divider rail keeping perimeter sides completely open to daylight
      dummy.position.set(bx, floorH + 0.86, bz - d * 0.72);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      bayRailMats.push(dummy.matrix.clone());

      // Stepped slatted wooden market counter (2 display planks + under-counter storage shelf)
      dummy.position.set(bx, floorH + 0.64, bz + d * 0.16);
      dummy.rotation.set(d * -0.1, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      baySlatMats.push(dummy.matrix.clone());

      dummy.position.set(bx, floorH + 0.72, bz - d * 0.16);
      dummy.rotation.set(d * -0.12, 0, 0);
      dummy.updateMatrix();
      baySlatMats.push(dummy.matrix.clone());

      dummy.position.set(bx, floorH + 0.28, bz - d * 0.24);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      baySlatMats.push(dummy.matrix.clone());

      // Modest, believable East African market bay stock (varied per bay, non-repetitive)
      const stockType = (bayIdx + (withBanner ? 0 : 2)) % 4;
      if (stockType === 0) {
        // Green watermelons lined on counter + stacked pink polypropylene sacks beside wall
        for (let m = -2; m <= 2; m++) {
          dummy.position.set(bx + m * 0.30, floorH + 0.78, bz + d * 0.14);
          dummy.rotation.set(0, m * 0.6, 0);
          dummy.scale.set(1.08, 0.96, 1.0);
          dummy.updateMatrix();
          watermelonMats.push(dummy.matrix.clone());
        }
        for (let s = 0; s < 2; s++) {
          dummy.position.set(bx - 0.56, floorH + 0.18 + s * 0.28, bz - d * 0.44);
          dummy.rotation.set(0, 0.12 * s, Math.PI / 2);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          pinkSackMats.push(dummy.matrix.clone());
        }
      } else if (stockType === 1) {
        // Yellow sweet banana hands + woven baskets on counter + burlap sack
        for (let h = -1; h <= 1; h++) {
          const cx = bx + h * 0.50;
          const cy = floorH + 0.77;
          const cz = bz + d * 0.10;
          for (let f = 0; f < 6; f++) {
            const ang = -0.7 + f * 0.28;
            fingerDir.set(Math.sin(ang) * 0.7, 0.45, d * 0.6).normalize();
            fingerQuat.setFromUnitVectors(upVec, fingerDir);
            fingerEuler.setFromQuaternion(fingerQuat, 'XYZ');
            dummy.position.set(cx + (f - 2.5) * 0.036, cy, cz);
            dummy.rotation.copy(fingerEuler);
            dummy.scale.set(0.86, 0.86, 0.86);
            dummy.updateMatrix();
            bananaFingerMats.push(dummy.matrix.clone());
          }
        }
        dummy.position.set(bx + 0.54, floorH + 0.31, bz - d * 0.32);
        dummy.rotation.set(0, 0.3, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        burlapSackMats.push(dummy.matrix.clone());
      } else if (stockType === 2) {
        // Traditional terracotta clay pots (ensuwa) + woven baskets (seen in center of Ref 2)
        for (let p = -2; p <= 2; p++) {
          dummy.position.set(bx + p * 0.32, floorH + 0.79, bz - d * 0.08);
          dummy.rotation.set(0, p * 0.5, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          clayPotMats.push(dummy.matrix.clone());
        }
        for (let b = -1; b <= 1; b += 2) {
          dummy.position.set(bx + b * 0.42, floorH + 0.12, bz + d * 0.48);
          dummy.rotation.set(0, b * 0.2, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          basketMats.push(dummy.matrix.clone());
        }
      } else {
        // Crates, woven baskets & folded blue tarpaulin stock cover
        dummy.position.set(bx - 0.36, floorH + 0.76, bz - d * 0.04);
        dummy.rotation.set(0, 0.08, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        tarpCoverMats.push(dummy.matrix.clone());

        dummy.position.set(bx + 0.46, floorH + 0.77, bz + d * 0.14);
        dummy.rotation.set(0, -0.15, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        basketMats.push(dummy.matrix.clone());

        dummy.position.set(bx + 0.42, floorH + 0.12, bz + d * 0.42);
        dummy.rotation.set(0, 0.12, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        crateMats.push(dummy.matrix.clone());

        dummy.position.set(bx - 0.48, floorH + 0.31, bz - d * 0.34);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        pinkSackMats.push(dummy.matrix.clone());
      }

      bayIdx += 1;
    }
  }

  addInstanced(bayWallTallMats, geos.bayWallTallGeo, mats.marketPlasterBayMat, true, true);
  addInstanced(bayWallStepMats, geos.bayWallStepGeo, mats.marketPlasterBayMat, true, true);
  addInstanced(bayRailMats, geos.bayBackRailGeo, mats.timberPole, true, false);
  addInstanced(baySlatMats, geos.bayCounterSlatGeo, mats.timberMarket, true, true);
  addInstanced(bayPostMats, geos.bayPostGeo, mats.timberPole, true, false);
  addInstanced(pinkSackMats, geos.sackHorizontalGeo, mats.marketPolySackPinkMat, true, true);
  addInstanced(burlapSackMats, geos.sackUprightGeo, mats.burlapSackMat, true, true);
  addInstanced(watermelonMats, geos.watermelonGeo, mats.marketWatermelonMat, true, true);
  addInstanced(bananaFingerMats, geos.bananaFingerGeo, mats.marketBananaYellowMat, true, false);
  addInstanced(clayPotMats, geos.clayPotBodyGeo, mats.marketClayPotMat, true, true);
  addInstanced(basketMats, geos.basketGeo, mats.wovenBasketMat, true, true);
  addInstanced(crateMats, geos.crateGeo, mats.crateGreen, true, true);
  addInstanced(tarpCoverMats, geos.tarpCoverGeo, mats.tarpBlue, false, true);

  return g;
}

function createHighwayDirectionSign(
  mats: EnvironmentMaterialSet,
  signTex: THREE.Texture,
): THREE.Group {
  const g = new THREE.Group();

  // Dual steel mounting posts
  for (const px of [-0.66, 0.66]) {
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.075, 3.8, 10),
      mats.chromeTrim,
    );
    post.position.set(px, 1.9, 0);
    post.castShadow = true;
    g.add(post);

    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.12, 0.18, 10),
      mats.concreteCurb,
    );
    collar.position.set(px, 0.09, 0);
    g.add(collar);
  }

  // Backing plate + crisp green Ugandan highway sign face
  const backing = new THREE.Mesh(new THREE.BoxGeometry(2.48, 1.56, 0.06), mats.darkSteel);
  backing.position.set(0, 3.25, 0.04);
  backing.castShadow = true;
  g.add(backing);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(2.42, 1.5),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.38 }),
  );
  face.position.set(0, 3.25, 0.075);
  g.add(face);

  return g;
}

function createTelecomMast(mats: EnvironmentMaterialSet): THREE.Group {
  const g = new THREE.Group();
  const segCount = 6;
  const segH = 2.1;

  for (let i = 0; i < segCount; i++) {
    const t0 = i / segCount;
    const t1 = (i + 1) / segCount;
    const r0 = THREE.MathUtils.lerp(0.85, 0.22, t0);
    const r1 = THREE.MathUtils.lerp(0.85, 0.22, t1);
    const mat = i % 2 === 0 ? mats.telecomRed : mats.telecomWhite;
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(r1, r0, segH, 4, 1, true),
      new THREE.MeshStandardMaterial({
        color: mat.color,
        roughness: 0.48,
        metalness: 0.45,
        wireframe: true,
      }),
    );
    seg.position.y = i * segH + segH / 2;
    g.add(seg);
  }

  // Top microwave drum & warning beacon
  const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.24, 10), mats.telecomWhite);
  dish.rotation.x = Math.PI / 2;
  dish.position.set(0.24, segCount * segH - 0.8, 0);
  g.add(dish);

  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 1.4, 6), mats.telecomRed);
  spire.position.y = segCount * segH + 0.7;
  g.add(spire);

  return g;
}

function createRockClusterMesh(mats: EnvironmentMaterialSet): THREE.Group {
  const g = new THREE.Group();
  const specs: Array<[number, number, number, number, number]> = [
    [0, 0, 0, 0.24, 0.3],
    [0.24, 0, 0.14, 0.16, 1.1],
    [-0.19, 0, 0.16, 0.14, 2.2],
  ];
  for (const [rx, _ry, rz, rad, rot] of specs) {
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rad, 0),
      mats.lateriteSoil,
    );
    rock.scale.set(1.25, 0.68, 0.95);
    rock.position.set(rx, rad * 0.42, rz);
    rock.rotation.set(rot * 0.2, rot, 0);
    rock.castShadow = true;
    rock.receiveShadow = true;
    g.add(rock);
  }
  return g;
}

function createVerandaTableMesh(mats: EnvironmentMaterialSet): THREE.Group {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.6), mats.timberMarket);
  top.position.y = 0.74;
  top.castShadow = true;
  top.receiveShadow = true;
  g.add(top);
  for (const lx of [-0.36, 0.36]) {
    for (const lz of [-0.22, 0.22]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.72, 0.06), mats.timberMarket);
      leg.position.set(lx, 0.36, lz);
      g.add(leg);
    }
  }
  return g;
}

function createUmemePole(mats: EnvironmentMaterialSet): THREE.Group {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 6.2, 8), mats.timberPole);
  pole.position.y = 3.1;
  pole.castShadow = true;
  g.add(pole);

  const crossArm = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.1, 0.1), mats.darkSteel);
  crossArm.position.y = 5.75;
  g.add(crossArm);

  const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 0.08), mats.darkSteel);
  lowerArm.position.y = 5.25;
  g.add(lowerArm);

  for (const ix of [-0.58, 0, 0.58]) {
    const ins = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.14, 6), mats.chromeTrim);
    ins.position.set(ix, 5.87, 0);
    g.add(ins);
  }
  return g;
}

export async function buildKirekaDistrict(
  assetManager: AssetManager,
  textures: ProceduralTextureSet,
): Promise<DistrictHandle> {
  const root = new THREE.Group();
  root.name = 'kireka_district_root';
  const mats = createEnvironmentMaterials(textures);
  const ownedGeometries: THREE.BufferGeometry[] = [];
  const ownedMaterials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    ownedGeometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    ownedMaterials.push(m);
    return m;
  };

  // =========================================================================
  // 1. TERRAIN & KIREKA HILL BACKDROP (Natural open terrain horizon, no walls)
  // =========================================================================
  const groundGeo = trackGeo(new THREE.PlaneGeometry(180, 160));
  const soilGround = new THREE.Mesh(groundGeo, mats.lateriteSoil);
  soilGround.rotation.x = -Math.PI / 2;
  soilGround.position.set(0, 0, -10);
  soilGround.receiveShadow = true;
  root.add(soilGround);

  // Kireka Hill rising north of the railway & market (Z = -26..-78)
  const hillGeo = trackGeo(new THREE.PlaneGeometry(180, 56, 48, 16));
  const posAttr = hillGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const vx = posAttr.getX(i);
    const vy = posAttr.getY(i);
    const tNorth = THREE.MathUtils.clamp((vy + 28) / 56, 0, 1);
    const undulation =
      Math.sin(vx * 0.065) * 2.1 + Math.cos(vx * 0.13 + 1.1) * 1.1 + Math.sin(vy * 0.12) * 0.8;
    const height = Math.pow(tNorth, 1.35) * 12.2 + tNorth * undulation;
    posAttr.setZ(i, Math.max(0, height));
  }
  hillGeo.computeVertexNormals();
  const kirekaHill = new THREE.Mesh(hillGeo, mats.hillGrass);
  kirekaHill.rotation.x = -Math.PI / 2;
  kirekaHill.position.set(0, -0.05, -52);
  kirekaHill.receiveShadow = true;
  root.add(kirekaHill);

  // Distant Kireka Hill residential houses (pitched roofs & terracotta/cream walls)
  const hillHouses = [
    { x: -32, z: -38, y: 2.4, w: 4.8, h: 2.3, d: 3.8, mat: mats.plasterCream },
    { x: -24, z: -42, y: 3.5, w: 5.5, h: 2.6, d: 4.2, mat: mats.plasterCream },
    { x: -16, z: -39, y: 2.7, w: 4.6, h: 2.2, d: 3.6, mat: mats.plasterTerracotta },
    { x: -11, z: -47, y: 5.0, w: 6.2, h: 2.8, d: 4.5, mat: mats.plasterOchre },
    { x: -3, z: -41, y: 3.1, w: 5.0, h: 2.4, d: 3.9, mat: mats.plasterCream },
    { x: 4, z: -45, y: 4.4, w: 7.2, h: 3.2, d: 4.8, mat: mats.plasterCream },
    { x: 11, z: -38, y: 2.5, w: 4.6, h: 2.2, d: 3.6, mat: mats.plasterOchre },
    { x: 18, z: -42, y: 3.6, w: 5.2, h: 2.5, d: 4.0, mat: mats.plasterTerracotta },
    { x: 25, z: -48, y: 5.1, w: 5.8, h: 2.6, d: 4.2, mat: mats.plasterCream },
    { x: 30, z: -43, y: 3.8, w: 5.4, h: 2.5, d: 4.0, mat: mats.plasterConcrete },
  ];
  for (const hh of hillHouses) {
    const house = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(hh.w, hh.h, hh.d)), hh.mat);
    house.position.set(hh.x, hh.y + hh.h / 2, hh.z);
    root.add(house);
    const hRoof = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(Math.max(hh.w, hh.d) * 0.74, 1.2, 4)),
      mats.mabatiRust,
    );
    hRoof.rotation.y = Math.PI / 4;
    hRoof.position.set(hh.x, hh.y + hh.h + 0.58, hh.z);
    root.add(hRoof);
  }

  // Red-and-white lattice telecom tower on Kireka Hill (iconic skyline landmark)
  const telecomTower = createTelecomMast(mats);
  telecomTower.position.set(13.5, 4.6, -46);
  root.add(telecomTower);

  // =========================================================================
  // 2. KAMPALA-JINJA HIGHWAY, BLACK-WHITE CURBS, STORM DRAIN & WARM PAVERS
  // =========================================================================
  const highway = await assetManager.loadOrBuild('kireka_highway_segment', () => {
    const g = new THREE.Group();
    const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(120, 5.9), mats.jinjaHighway);
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.position.set(0, 0.025, 6.18);
    roadMesh.receiveShadow = true;
    g.add(roadMesh);

    const farShoulder = new THREE.Mesh(new THREE.PlaneGeometry(120, 1.4), mats.lateriteSoil);
    farShoulder.rotation.x = -Math.PI / 2;
    farShoulder.position.set(0, 0.014, 9.8);
    g.add(farShoulder);
    return g;
  });
  root.add(highway);

  // Wide Warm Terracotta-Ochre Interlocking Paver Walkway along Kireka frontage
  const sidewalk = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(52, 6.2)),
    mats.paverWalkway,
  );
  sidewalk.rotation.x = -Math.PI / 2;
  sidewalk.position.set(0, 0.018, -0.55);
  sidewalk.receiveShadow = true;
  root.add(sidewalk);

  // Roadside Concrete Storm Drainage Channel (Z = 2.55..3.20) with Black/White Curbs & Crossover Slabs
  const drainGroup = await assetManager.loadOrBuild('kireka_drain_channel', () => {
    const g = new THREE.Group();

    // Inner black-and-white painted curb lip (Z = 2.52)
    const innerCurb = new THREE.Mesh(new THREE.BoxGeometry(72, 0.16, 0.18), mats.curbBlackWhite);
    innerCurb.position.set(0, 0.06, 2.52);
    innerCurb.receiveShadow = true;
    innerCurb.castShadow = true;
    g.add(innerCurb);

    // Outer highway-edge black-and-white curb (Z = 3.22)
    const outerCurb = new THREE.Mesh(new THREE.BoxGeometry(72, 0.16, 0.18), mats.curbBlackWhite);
    outerCurb.position.set(0, 0.05, 3.22);
    outerCurb.receiveShadow = true;
    outerCurb.castShadow = true;
    g.add(outerCurb);

    // Weathered concrete retaining walls inside drain trench
    for (const wz of [2.59, 3.15]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(72, 0.34, 0.06), mats.drainConcrete);
      wall.position.set(0, -0.06, wz);
      g.add(wall);
    }

    // Recessed drain channel bed + dark water strip
    const bed = new THREE.Mesh(new THREE.BoxGeometry(72, 0.08, 0.56), mats.drainBed);
    bed.position.set(0, -0.22, 2.87);
    g.add(bed);

    const water = new THREE.Mesh(new THREE.PlaneGeometry(72, 0.42), mats.drainWater);
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -0.17, 2.87);
    g.add(water);

    // Pedestrian/boda concrete bridge slabs over the drain
    const slabConfigs: Array<[number, number]> = [
      [0, 4.8], // Hero Rolex Stall frontage crossing
      [-5.8, 2.6], // Kireka Market Access Lane entrance
      [7.2, 3.2], // Kireka Boda & Matatu Stage crossing
      [-13.5, 2.4], // West shopfront crossing
      [15.0, 2.4], // East shopfront crossing
    ];
    for (const [sx, sw] of slabConfigs) {
      const slab = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.12, 0.9), mats.drainConcrete);
      slab.position.set(sx, 0.08, 2.87);
      slab.receiveShadow = true;
      slab.castShadow = true;
      g.add(slab);
    }
    return g;
  });
  root.add(drainGroup);

  // Iconic Green Ugandan Highway Signboard (Kampala / Jinja / Kireka Trading Centre)
  const hwSign = createHighwayDirectionSign(mats, textures.signHighwayKireka);
  hwSign.position.set(-8.6, 0, 3.38);
  hwSign.rotation.y = 0.24;
  root.add(hwSign);

  // =========================================================================
  // 3. UGANDA RAILWAYS METER-GAUGE TRACK RESERVE (Z = -13.6)
  // =========================================================================
  const railway = await assetManager.loadOrBuild('kireka_railway_track', () => {
    const g = new THREE.Group();

    const ballast = new THREE.Mesh(new THREE.BoxGeometry(116, 0.16, 2.8), mats.ballastStone);
    ballast.position.set(0, 0.06, -13.6);
    ballast.receiveShadow = true;
    g.add(ballast);

    const sleeperGeo = new THREE.BoxGeometry(0.22, 0.12, 1.85);
    const sleeperCount = 116;
    const sleepers = new THREE.InstancedMesh(sleeperGeo, mats.railwaySleeper, sleeperCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < sleeperCount; i++) {
      dummy.position.set(-57.5 + i * 1.0, 0.14, -13.6);
      dummy.rotation.set(0, Math.sin(i * 1.7) * 0.015, 0);
      dummy.updateMatrix();
      sleepers.setMatrixAt(i, dummy.matrix);
    }
    sleepers.instanceMatrix.needsUpdate = true;
    sleepers.computeBoundingSphere();
    g.add(sleepers);

    for (const rz of [-13.1, -14.1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(116, 0.09, 0.07), mats.railwaySteel);
      rail.position.set(0, 0.24, rz);
      g.add(rail);
    }

    const crossing = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 2.4), mats.timberMarket);
    crossing.position.set(-5.8, 0.21, -13.6);
    g.add(crossing);

    return g;
  });
  root.add(railway);

  // =========================================================================
  // 4. KIREKA COMMERCIAL SHOPFRONTS & MAIN MARKET STEEL-TRUSS HALLS
  // =========================================================================
  // Central 2-Storey Mukwano Super Duka + Kireka Hardware & Kampala Tech & Salon (X = +2.8, Z = -7.8)
  const centralBlock = await assetManager.loadOrBuild('kireka_shop_building_a', () =>
    buildMukwanoSuperDukaBuilding(mats, textures, trackGeo, trackMat, 9.4, 4.6),
  );
  centralBlock.position.set(2.8, 0, -7.8);
  root.add(centralBlock);

  const commercialGeos = createSharedCommercialGeos(trackGeo);

  // East Hardware & Paints shopfront (X = +11.6, Z = -7.4)
  const eastHardware = await assetManager.loadOrBuild('kireka_shop_building_b', () =>
    buildDetailedSingleStoreyShop(
      mats,
      commercialGeos,
      trackMat,
      textures.signHardware,
      mats.weatheredCreamPlaster,
      mats.mabatiRust,
      mats.hardwareNavy,
      7.2,
      4.4,
      'hardware',
      false,
    ),
  );
  eastHardware.position.set(11.6, 0, -7.4);
  root.add(eastHardware);

  // West Kampala Tech & Salon 2-Storey block across the Market Lane (X = -12.8, Z = -7.8)
  const westBlock = buildKampalaTechTwoStoreyBuilding(
    mats,
    textures,
    commercialGeos,
    trackMat,
    8.2,
    4.6,
  );
  westBlock.position.set(-12.8, 0, -7.8);
  root.add(westBlock);

  // Outer wing Jinja Road commercial shopfronts (East & West)
  const farEastShop = buildDetailedSingleStoreyShop(
    mats,
    commercialGeos,
    trackMat,
    textures.signWholesaleStore,
    mats.weatheredTerracottaPlaster,
    mats.mabatiBlue,
    mats.mukwanoOrange,
    7.6,
    4.4,
    'wholesale',
    false,
  );
  farEastShop.position.set(19.8, 0, -7.4);
  root.add(farEastShop);

  const farWestShop = buildDetailedSingleStoreyShop(
    mats,
    commercialGeos,
    trackMat,
    textures.signAutoSpares,
    mats.weatheredOchrePlaster,
    mats.mabatiSilver,
    mats.darkSteel,
    7.6,
    4.4,
    'auto',
    true,
  );
  farWestShop.position.set(-21.8, 0, -7.4);
  root.add(farWestShop);

  // Southern opposite-side Jinja Road commercial buildings (preserving distinct identities)
  const southBlocks: Array<{
    x: number;
    z: number;
    wallMat: THREE.MeshStandardMaterial;
    roofMat: THREE.MeshStandardMaterial;
    trimMat: THREE.MeshStandardMaterial;
    signTex: THREE.Texture;
    variant: SingleStoreyPropVariant;
    mirror: boolean;
  }> = [
    {
      x: -16.5,
      z: 14.8,
      wallMat: mats.weatheredCreamPlaster,
      roofMat: mats.mabatiRust,
      trimMat: mats.hardwareNavy,
      signTex: textures.signPharmacy,
      variant: 'pharmacy',
      mirror: false,
    },
    {
      x: -8.8,
      z: 14.8,
      wallMat: mats.weatheredTerracottaPlaster,
      roofMat: mats.mabatiBlue,
      trimMat: mats.darkSteel,
      signTex: textures.signAutoSpares,
      variant: 'auto',
      mirror: true,
    },
    {
      x: 10.2,
      z: 14.8,
      wallMat: mats.weatheredOchrePlaster,
      roofMat: mats.mabatiRust,
      trimMat: mats.mukwanoOrange,
      signTex: textures.signWholesaleStore,
      variant: 'wholesale',
      mirror: false,
    },
    {
      x: 18.5,
      z: 14.8,
      wallMat: mats.plasterConcrete,
      roofMat: mats.mabatiSilver,
      trimMat: mats.hardwareNavy,
      signTex: textures.signHardware,
      variant: 'hardware',
      mirror: true,
    },
  ];
  for (const cfg of southBlocks) {
    const sb = buildDetailedSingleStoreyShop(
      mats,
      commercialGeos,
      trackMat,
      cfg.signTex,
      cfg.wallMat,
      cfg.roofMat,
      cfg.trimMat,
      6.6,
      4.2,
      cfg.variant,
      cfg.mirror,
    );
    sb.position.set(cfg.x, 0, cfg.z);
    sb.rotation.y = Math.PI;
    root.add(sb);
  }

  // Kireka Main Market Open-Truss Mabati Hall (blue gable roof + KIREKA MAIN MARKET fascia)
  const marketHallGeos = createSharedMarketHallGeos(trackGeo);
  const marketWestShed = await assetManager.loadOrBuild('kireka_market_shed', () =>
    buildKirekaMarketShed(
      mats,
      marketHallGeos,
      trackGeo,
      trackMat,
      textures.signKirekaMarket,
      mats.mabatiBlue,
      13.8,
      6.2,
      true,
    ),
  );
  marketWestShed.position.set(-6.4, 0, -20.2);
  root.add(marketWestShed);

  const marketEastShed = buildKirekaMarketShed(
    mats,
    marketHallGeos,
    trackGeo,
    trackMat,
    textures.signKirekaMarket,
    mats.mabatiRust,
    12.0,
    5.8,
    false,
  );
  marketEastShed.position.set(7.4, 0, -20.2);
  root.add(marketEastShed);

  // =========================================================================
  // 5. KIREKA NEIGHBORING KIOSK, MARKET ACCESS LANE & BODA/MATATU STAGE
  // =========================================================================
  // Iconic Yellow MTN Mobile Money Kiosk just West of the Rolex stall (X = -3.75, Z = -0.85)
  const mmKiosk = await assetManager.loadOrBuild('kireka_mobile_money_kiosk', () =>
    buildMobileMoneyKiosk(mats, textures.signMobileMoney),
  );
  mmKiosk.position.set(-3.75, 0, -0.85);
  mmKiosk.rotation.y = 0.16;
  root.add(mmKiosk);

  // Kireka Market Access Lane (compacted red murram lane X = -7.6..-4.4, Z = -22..+2.4)
  const marketLane = new THREE.Mesh(
    trackGeo(new THREE.PlaneGeometry(3.2, 23.5)),
    mats.lateriteSoil,
  );
  marketLane.rotation.x = -Math.PI / 2;
  marketLane.position.set(-5.8, 0.022, -9.2);
  marketLane.receiveShadow = true;
  root.add(marketLane);

  // Roadside Informal Produce Stalls with mabati roofs, draped tarps, stepped benches & Ugandan produce
  const produceStallGeos = createSharedProduceStallGeos(trackGeo);
  const producePositions: Array<[number, number, number, THREE.MeshStandardMaterial]> = [
    [-8.1, -3.1, Math.PI / 2, mats.tarpBeige],
    [-8.1, -6.7, Math.PI / 2, mats.tarpBlue],
    [-3.5, -4.4, -Math.PI / 2, mats.tarpWhiteBlue],
    [-3.5, -8.2, -Math.PI / 2, mats.tarpOrange],
    [4.4, -2.9, -0.25, mats.tarpBeige],
    [7.1, -2.9, -0.12, mats.tarpWhiteBlue],
  ];

  const hasProduceGlb = assetManager.hasActiveGlb('kireka_produce_stall');
  const produceCollector: ProduceInstanceCollector = {
    tomatoes: [],
    onions: [],
    matookeFingers: [],
    cabbages: [],
    pineapples: [],
    worldMatrix: new THREE.Matrix4(),
  };

  for (let i = 0; i < producePositions.length; i++) {
    const [px, pz, rotY, tMat] = producePositions[i];
    if (hasProduceGlb) {
      const stall = await assetManager.loadOrBuild('kireka_produce_stall', () =>
        buildProduceStall(mats, produceStallGeos, tMat, i),
      );
      stall.position.set(px, 0, pz);
      stall.rotation.y = rotY;
      root.add(stall);
    } else {
      produceCollector.worldMatrix.makeRotationY(rotY).setPosition(px, 0, pz);
      const stall = buildProduceStall(mats, produceStallGeos, tMat, i, produceCollector);
      stall.position.set(px, 0, pz);
      stall.rotation.y = rotY;
      root.add(stall);
    }
  }

  if (!hasProduceGlb) {
    const addProduceBatch = (
      matrices: THREE.Matrix4[],
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      name: string,
    ) => {
      if (matrices.length === 0) return;
      const im = new THREE.InstancedMesh(geo, mat, matrices.length);
      im.name = name;
      for (let idx = 0; idx < matrices.length; idx++) {
        im.setMatrixAt(idx, matrices[idx]);
      }
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingSphere();
      im.castShadow = true;
      im.receiveShadow = true;
      root.add(im);
    };

    addProduceBatch(
      produceCollector.tomatoes,
      produceStallGeos.tomatoGeo,
      mats.produceTomatoRed,
      'kireka_produce_tomatoes_instanced',
    );
    addProduceBatch(
      produceCollector.onions,
      produceStallGeos.onionGeo,
      mats.produceOnionPurple,
      'kireka_produce_onions_instanced',
    );
    addProduceBatch(
      produceCollector.matookeFingers,
      produceStallGeos.matookeFingerGeo,
      mats.produceMatookeGreen,
      'kireka_produce_matooke_instanced',
    );
    addProduceBatch(
      produceCollector.cabbages,
      produceStallGeos.cabbageGeo,
      mats.produceCabbageGreen,
      'kireka_produce_cabbages_instanced',
    );
    addProduceBatch(
      produceCollector.pineapples,
      produceStallGeos.pineappleGeo,
      mats.producePineappleYellow,
      'kireka_produce_pineapples_instanced',
    );
  }

  // Colorful striped market umbrellas with seated vendors along the market corridor & plaza
  const umbrellaSpots: Array<[number, number, number, boolean]> = [
    [-4.35, -3.05, 0.4, true],
    [-7.3, -9.6, -0.3, false],
    [3.55, -2.55, -0.5, true],
    [-1.4, -10.8, 0.2, false],
  ];
  for (const [ux, uz, urot, hasVendor] of umbrellaSpots) {
    const umb = createMarketUmbrella(mats, hasVendor);
    umb.position.set(ux, 0, uz);
    umb.rotation.y = urot;
    root.add(umb);
  }

  // East-Side Kireka Boda-Boda & Matatu Stage (X = +4.55..+11.5)
  const parkedBoda1 = await assetManager.loadOrBuild('env_boda_motorbike', () =>
    createParkedBodaMesh(mats, 0xdc2626),
  );
  parkedBoda1.position.set(4.55, 0, 2.05);
  parkedBoda1.rotation.y = -0.52;
  root.add(parkedBoda1);

  const parkedBoda2 = assetManager.hasActiveGlb('env_boda_motorbike')
    ? await assetManager.loadOrBuild('env_boda_motorbike', () =>
        createParkedBodaMesh(mats, 0x1d4ed8),
      )
    : createParkedBodaMesh(mats, 0x1d4ed8);
  parkedBoda2.position.set(6.15, 0, 2.08);
  parkedBoda2.rotation.y = -0.78;
  root.add(parkedBoda2);

  // Kireka Shopfront Veranda Wooden Tables (swappable via furn_wooden_table)
  const verandaTableCoords: Array<[number, number, number]> = [
    [1.6, -4.45, 0.05],
    [10.2, -4.45, -0.08],
  ];
  for (const [vx, vz, vrot] of verandaTableCoords) {
    const vTable = await assetManager.loadOrBuild('furn_wooden_table', () =>
      createVerandaTableMesh(mats),
    );
    vTable.position.set(vx, 0.18, vz);
    vTable.rotation.y = vrot;
    root.add(vTable);
  }

  // Roadside Laterite & Granite Rock Clusters along Drain Shoulder & Market Lane
  const rockCoords: Array<[number, number, number, number]> = [
    [-9.2, 2.32, 0.4, 0.9],
    [-4.1, 2.32, 1.8, 0.85],
    [3.8, 2.32, 2.6, 0.95],
    [-7.4, -10.8, 1.1, 1.05],
    [-4.2, -11.4, 0.2, 0.9],
  ];
  for (const [rx, rz, rrot, rsc] of rockCoords) {
    const rockCluster = await assetManager.loadOrBuild('env_rock_cluster', () =>
      createRockClusterMesh(mats),
    );
    rockCluster.position.set(rx, 0, rz);
    rockCluster.rotation.y = rrot;
    rockCluster.scale.setScalar(rsc);
    root.add(rockCluster);
  }

  // Stage signpost
  const stagePole = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.05, 0.05, 2.35, 8)),
    mats.darkSteel,
  );
  stagePole.position.set(5.4, 1.175, 2.2);
  root.add(stagePole);
  const stagePlate = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.78, 0.44, 0.05)),
    mats.kioskYellow,
  );
  stagePlate.position.set(5.4, 2.15, 2.2);
  root.add(stagePlate);

  // Waiting Kampala Matatu parked along East Stage edge (X = 10.6, Z = 3.78)
  const parkedMatatu = await assetManager.loadOrBuild('env_matatu_taxi', () =>
    createParkedMatatuMesh(mats),
  );
  parkedMatatu.position.set(10.6, 0, 3.78);
  parkedMatatu.rotation.y = Math.PI; // Facing -X toward Kampala city
  root.add(parkedMatatu);

  // =========================================================================
  // 6. UMEME UTILITY POLES, OVERHEAD CABLES & MULTI-LAYERED TROPICAL TREES
  // =========================================================================
  const poleCoords: Array<[number, number]> = [
    [-22, -4.1],
    [-11.5, -4.1],
    [-3.2, -4.1],
    [7.2, -4.1],
    [15.4, -4.1],
    [24.0, -4.1],
    [-20, 9.9],
    [-10, 9.9],
    [1.5, 9.9],
    [12.5, 9.9],
    [22.5, 9.9],
  ];

  for (const [px, pz] of poleCoords) {
    const pole = await assetManager.loadOrBuild('env_umeme_pole', () => createUmemePole(mats));
    pole.position.set(px, 0, pz);
    root.add(pole);
  }

  const cableMat = new THREE.LineBasicMaterial({ color: 0x18181b });
  ownedMaterials.push(cableMat);
  const addCableSpan = (rowIndices: number[], zOffset: number) => {
    for (let i = 0; i < rowIndices.length - 1; i++) {
      const [x1, z1] = poleCoords[rowIndices[i]];
      const [x2, z2] = poleCoords[rowIndices[i + 1]];
      for (const armX of [-0.55, 0.55]) {
        const pts: THREE.Vector3[] = [];
        for (let s = 0; s <= 6; s++) {
          const t = s / 6;
          const sag = Math.sin(t * Math.PI) * 0.34;
          pts.push(
            new THREE.Vector3(
              THREE.MathUtils.lerp(x1, x2, t),
              5.82 - sag,
              THREE.MathUtils.lerp(z1, z2, t) + armX * zOffset,
            ),
          );
        }
        const geo = trackGeo(new THREE.BufferGeometry().setFromPoints(pts));
        root.add(new THREE.Line(geo, cableMat));
      }
    }
  };
  addCableSpan([0, 1, 2, 3, 4, 5], 0.25);
  addCableSpan([6, 7, 8, 9, 10], 0.25);

  // Layered Ugandan Shade Trees (2-draw-call InstancedMesh with natural color tint variation)
  const treeCoords: Array<[number, number, number]> = [
    [-9.4, -1.7, 1.25],
    [8.6, -2.0, 1.15],
    [-17.2, -1.6, 1.28],
    [16.8, -1.8, 1.2],
    [-25.5, 1.4, 1.3],
    [25.0, 1.2, 1.25],
    [-18.0, -16.8, 1.35],
    [17.0, -16.5, 1.3],
    [-26.0, -29.0, 1.5],
    [-14.0, -32.0, 1.55],
    [-2.0, -30.5, 1.45],
    [11.5, -31.5, 1.6],
    [24.0, -29.5, 1.5],
    [-21.0, 11.8, 1.25],
    [14.5, 11.6, 1.2],
  ];

  const dummy = new THREE.Object3D();

  if (assetManager.hasActiveGlb('env_acacia_tree')) {
    for (let idx = 0; idx < treeCoords.length; idx++) {
      const [tx, tz, sc] = treeCoords[idx];
      const hillLift = tz < -26 ? ((-tz - 26) / 56) * 2.4 : 0;
      const tree = await assetManager.loadOrBuild('env_acacia_tree', () => new THREE.Group());
      tree.position.set(tx, hillLift, tz);
      tree.rotation.y = idx * 0.7;
      tree.scale.setScalar(sc);
      root.add(tree);
    }
  } else {
    const trunkGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.24, 3.2, 8));
    const canopyGeo = trackGeo(new THREE.DodecahedronGeometry(1.38, 1));
    const trunkInst = new THREE.InstancedMesh(trunkGeo, mats.treeBark, treeCoords.length);
    const canopyInst = new THREE.InstancedMesh(
      canopyGeo,
      mats.foliageGreen,
      treeCoords.length * 3,
    );
    trunkInst.castShadow = true;
    canopyInst.castShadow = true;

    const leafShades = [
      new THREE.Color(0x4b771a),
      new THREE.Color(0x3f6614),
      new THREE.Color(0x578722),
      new THREE.Color(0x355812),
    ];

    treeCoords.forEach(([tx, tz, sc], idx) => {
      const hillLift = tz < -26 ? ((-tz - 26) / 56) * 2.4 : 0;
      dummy.position.set(tx, hillLift + 1.6 * sc, tz);
      dummy.rotation.set(0, idx * 0.7, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(idx, dummy.matrix);

      // 3 overlapping layered tropical crown puffs
      const puffs: Array<[number, number, number, number, number]> = [
        [0, 3.45, 0, 1.28, 0.52],
        [-0.65, 3.15, 0.35, 0.92, 0.44],
        [0.62, 3.3, -0.3, 0.96, 0.46],
      ];
      puffs.forEach(([ox, oy, oz, sxz, sy], pIdx) => {
        dummy.position.set(tx + ox * sc, hillLift + oy * sc, tz + oz * sc);
        dummy.rotation.set(0, idx * 0.8 + pIdx * 1.1, 0);
        dummy.scale.set(sc * sxz, sc * sy, sc * sxz);
        dummy.updateMatrix();
        const instanceIndex = idx * 3 + pIdx;
        canopyInst.setMatrixAt(instanceIndex, dummy.matrix);
        canopyInst.setColorAt(instanceIndex, leafShades[(idx + pIdx) % leafShades.length]);
      });
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    canopyInst.instanceMatrix.needsUpdate = true;
    if (canopyInst.instanceColor) canopyInst.instanceColor.needsUpdate = true;
    trunkInst.computeBoundingSphere();
    canopyInst.computeBoundingSphere();
    root.add(trunkInst, canopyInst);
  }

  // Roadside shrubs & grass tufts along railway reserve & murram verges
  const shrubCount = 48;
  if (assetManager.hasActiveGlb('env_roadside_shrub')) {
    for (let i = 0; i < shrubCount; i += 2) {
      const sx = -28 + (i / shrubCount) * 56 + Math.sin(i * 3.1) * 0.6;
      const sz = i % 2 === 0 ? -11.9 + Math.cos(i) * 0.35 : 9.8 + Math.sin(i) * 0.4;
      const s = 0.7 + (i % 4) * 0.25;
      const shrub = await assetManager.loadOrBuild('env_roadside_shrub', () => new THREE.Group());
      shrub.position.set(sx, 0, sz);
      shrub.rotation.y = i * 0.9;
      shrub.scale.setScalar(s);
      root.add(shrub);
    }
  } else {
    const shrubGeo = trackGeo(new THREE.DodecahedronGeometry(0.32, 0));
    const shrubs = new THREE.InstancedMesh(shrubGeo, mats.foliageDark, shrubCount);
    for (let i = 0; i < shrubCount; i++) {
      const sx = -28 + (i / shrubCount) * 56 + Math.sin(i * 3.1) * 0.6;
      const sz = i % 2 === 0 ? -11.9 + Math.cos(i) * 0.35 : 9.8 + Math.sin(i) * 0.4;
      const s = 0.7 + (i % 4) * 0.25;
      dummy.position.set(sx, 0.16 * s, sz);
      dummy.rotation.set(0, i * 0.9, 0);
      dummy.scale.set(s * 1.3, s * 0.75, s);
      dummy.updateMatrix();
      shrubs.setMatrixAt(i, dummy.matrix);
    }
    shrubs.instanceMatrix.needsUpdate = true;
    shrubs.computeBoundingSphere();
    root.add(shrubs);
  }

  return {
    root,
    materials: mats,
    setEveningFactor: (t: number) => {
      const clamped = THREE.MathUtils.clamp(t, 0, 1);
      mats.warmInteriorEmissive.emissiveIntensity = 0.35 + clamped * 1.35;
      mats.mukwanoInteriorWall.emissiveIntensity = 0.28 + clamped * 0.72;
      mats.mukwanoShelves.emissiveIntensity = 0.24 + clamped * 0.56;
      mats.downlightGlow.emissiveIntensity = 1.05 + clamped * 1.25;
    },
    dispose: () => {
      ownedGeometries.forEach((g) => g.dispose());
      ownedMaterials.forEach((m) => m.dispose());
      mats.dispose();
    },
  };
}
