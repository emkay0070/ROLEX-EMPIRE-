import * as THREE from 'three';
import { AssetManager } from './AssetManager';
import { EnvironmentMaterialSet } from './EnvironmentMaterials';

interface VehicleAgent {
  group: THREE.Object3D;
  wheels: THREE.Object3D[];
  laneZ: number;
  dirX: 1 | -1;
  speed: number;
  baseY: number;
  phase: number;
  kind: 'boda' | 'matatu' | 'saloon';
}

interface PedAgent {
  group: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  axis: 'x' | 'z';
  minPos: number;
  maxPos: number;
  fixedCoord: number;
  dir: 1 | -1;
  speed: number;
  phase: number;
}

export class TrafficSystem {
  public readonly root = new THREE.Group();
  private readonly vehicles: VehicleAgent[] = [];
  private readonly pedestrians: PedAgent[] = [];
  private readonly ownedGeos: THREE.BufferGeometry[] = [];
  private readonly ownedMats: THREE.Material[] = [];

  constructor(private readonly mats: EnvironmentMaterialSet) {
    this.root.name = 'kireka_traffic_system';
  }

  public async initialize(assetManager?: AssetManager): Promise<void> {
    await this.spawnVehicles(assetManager);
    this.spawnBackgroundPedestrians();
  }

  private trackGeo<T extends THREE.BufferGeometry>(g: T): T {
    this.ownedGeos.push(g);
    return g;
  }

  private trackMat<T extends THREE.Material>(m: T): T {
    this.ownedMats.push(m);
    return m;
  }

  private buildMovingBoda(
    tankColor: number,
    vestColor: number,
    withPassenger = false,
  ): {
    group: THREE.Group;
    wheels: THREE.Object3D[];
  } {
    const g = new THREE.Group();
    const wheels: THREE.Object3D[] = [];
    const bodyMat = this.trackMat(
      new THREE.MeshStandardMaterial({ color: tankColor, roughness: 0.3, metalness: 0.34 }),
    );
    const vestMat = this.trackMat(new THREE.MeshStandardMaterial({ color: vestColor, roughness: 0.45 }));
    const skinMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x4a2c1d, roughness: 0.65 }));
    const jeansMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.85 }));

    const tireGeo = this.trackGeo(new THREE.TorusGeometry(0.24, 0.065, 8, 16));
    const rimRingGeo = this.trackGeo(new THREE.TorusGeometry(0.18, 0.015, 6, 14));
    const hubGeo = this.trackGeo(new THREE.CylinderGeometry(0.065, 0.065, 0.09, 10));
    const spokeGeo = this.trackGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 10));

    for (const wx of [-0.54, 0.54]) {
      const wheelPivot = new THREE.Group();
      wheelPivot.position.set(wx, 0.305, 0);
      const tire = new THREE.Mesh(tireGeo, this.mats.tireRubber);
      tire.castShadow = true;
      wheelPivot.add(tire);
      const rim = new THREE.Mesh(rimRingGeo, this.mats.chromeTrim);
      wheelPivot.add(rim);
      const hub = new THREE.Mesh(hubGeo, this.mats.chromeTrim);
      hub.rotation.x = Math.PI / 2;
      wheelPivot.add(hub);
      const spokes = new THREE.Mesh(spokeGeo, this.mats.chromeTrim);
      spokes.rotation.x = Math.PI / 2;
      wheelPivot.add(spokes);
      g.add(wheelPivot);
      wheels.push(wheelPivot);
    }

    // Fenders, engine, exhaust & fuel tank
    const frontFender = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 10, 1, true, -0.7, 1.4)),
      bodyMat,
    );
    frontFender.position.set(0.54, 0.33, 0);
    g.add(frontFender);

    const engine = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.34, 0.24, 0.22)), this.mats.chromeTrim);
    engine.position.set(0.04, 0.43, 0);
    g.add(engine);

    const exhaust = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.032, 0.04, 0.62, 8)),
      this.mats.chromeTrim,
    );
    exhaust.rotation.z = Math.PI / 2 - 0.06;
    exhaust.position.set(-0.24, 0.34, 0.13);
    g.add(exhaust);

    const chassis = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.92, 0.16, 0.22)), this.mats.darkSteel);
    chassis.position.set(-0.02, 0.56, 0);
    chassis.castShadow = true;
    g.add(chassis);

    const tank = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.36, 0.18, 0.25)), bodyMat);
    tank.position.set(0.22, 0.72, 0);
    tank.castShadow = true;
    g.add(tank);

    const seat = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.62, 0.11, 0.25)), this.mats.tireRubber);
    seat.position.set(-0.24, 0.7, 0);
    g.add(seat);

    for (const fz of [-0.06, 0.06]) {
      const fork = new THREE.Mesh(
        this.trackGeo(new THREE.CylinderGeometry(0.024, 0.026, 0.65, 8)),
        this.mats.chromeTrim,
      );
      fork.position.set(0.44, 0.59, fz);
      fork.rotation.z = 0.28;
      g.add(fork);
    }

    const handlebar = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.016, 0.016, 0.6, 8)),
      this.mats.chromeTrim,
    );
    handlebar.rotation.x = Math.PI / 2;
    handlebar.position.set(0.37, 0.89, 0);
    g.add(handlebar);

    const headlamp = new THREE.Mesh(
      this.trackGeo(new THREE.SphereGeometry(0.062, 8, 8)),
      this.mats.headlightGlow,
    );
    headlamp.position.set(0.57, 0.78, 0);
    g.add(headlamp);

    for (const iz of [-0.13, 0.13]) {
      const ind = new THREE.Mesh(
        this.trackGeo(new THREE.SphereGeometry(0.022, 6, 6)),
        this.mats.indicatorAmber,
      );
      ind.position.set(0.53, 0.79, iz);
      g.add(ind);
    }

    // Boda rider (orange/lime safety vest, blue jeans, red helmet)
    const torso = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.17, 0.15, 0.52, 10)),
      vestMat,
    );
    torso.position.set(-0.04, 1.04, 0);
    torso.rotation.z = -0.2;
    torso.castShadow = true;
    g.add(torso);

    const helmet = new THREE.Mesh(
      this.trackGeo(new THREE.SphereGeometry(0.145, 10, 8)),
      this.mats.crateRed,
    );
    helmet.position.set(0.06, 1.4, 0);
    g.add(helmet);

    const riderLeg = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.18, 0.44, 0.36)),
      jeansMat,
    );
    riderLeg.position.set(-0.02, 0.65, 0);
    g.add(riderLeg);

    const arms = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.38, 0.09, 0.4)),
      skinMat,
    );
    arms.position.set(0.18, 1.03, 0);
    arms.rotation.z = -0.24;
    g.add(arms);

    // Optional pillion passenger behind rider (matches hero boda in reference)
    if (withPassenger) {
      const passShirt = this.trackMat(
        new THREE.MeshStandardMaterial({ color: 0xe7d7be, roughness: 0.82 }),
      );
      const passTorso = new THREE.Mesh(
        this.trackGeo(new THREE.CylinderGeometry(0.15, 0.14, 0.48, 10)),
        passShirt,
      );
      passTorso.position.set(-0.4, 1.04, 0);
      passTorso.rotation.z = -0.08;
      passTorso.castShadow = true;
      g.add(passTorso);

      const passSkirt = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.22, 0.42, 0.34)),
        this.mats.kitengeSkirtMat,
      );
      passSkirt.position.set(-0.4, 0.66, 0);
      g.add(passSkirt);

      const passHelmet = new THREE.Mesh(
        this.trackGeo(new THREE.SphereGeometry(0.135, 10, 8)),
        this.mats.kioskYellow,
      );
      passHelmet.position.set(-0.36, 1.38, 0);
      g.add(passHelmet);
    }

    return { group: g, wheels };
  }

  private buildMovingMatatu(): { group: THREE.Group; wheels: THREE.Object3D[] } {
    const g = new THREE.Group();
    const wheels: THREE.Object3D[] = [];

    const lower = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(4.25, 0.92, 1.7)),
      this.mats.matatuLivery,
    );
    lower.position.y = 0.72;
    lower.castShadow = true;
    g.add(lower);

    const cabin = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(3.9, 0.68, 1.62)),
      this.mats.matatuWhite,
    );
    cabin.position.set(-0.14, 1.48, 0);
    cabin.castShadow = true;
    g.add(cabin);

    const frontCab = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.44, 0.62, 1.58)),
      this.mats.matatuWhite,
    );
    frontCab.position.set(1.84, 1.44, 0);
    frontCab.rotation.z = -0.22;
    g.add(frontCab);

    const windshield = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.08, 0.5, 1.44)),
      this.mats.windowGlass,
    );
    windshield.position.set(2.02, 1.44, 0);
    windshield.rotation.z = -0.22;
    g.add(windshield);

    const sunstrip = new THREE.Mesh(
      this.trackGeo(new THREE.PlaneGeometry(1.38, 0.14)),
      this.mats.matatuBanner,
    );
    sunstrip.rotation.y = Math.PI / 2;
    sunstrip.rotation.x = 0.22;
    sunstrip.position.set(2.01, 1.62, 0);
    g.add(sunstrip);

    const windows = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(3.38, 0.42, 1.65)),
      this.mats.windowGlass,
    );
    windows.position.set(-0.14, 1.46, 0);
    g.add(windows);

    // Roof luggage rack
    const rack = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(2.75, 0.06, 1.3)),
      this.mats.darkSteel,
    );
    rack.position.set(-0.22, 1.85, 0);
    g.add(rack);

    // Bumpers & yellow plates
    const frontBumper = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.16, 0.2, 1.72)),
      this.mats.darkSteel,
    );
    frontBumper.position.set(2.14, 0.35, 0);
    g.add(frontBumper);

    const frontPlate = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.03, 0.1, 0.4)),
      this.mats.licensePlateYellow,
    );
    frontPlate.position.set(2.22, 0.37, 0);
    g.add(frontPlate);

    // Side mirrors
    for (const mz of [-0.9, 0.9]) {
      const mirror = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.11, 0.16, 0.07)),
        this.mats.darkSteel,
      );
      mirror.position.set(1.85, 1.2, mz);
      g.add(mirror);
    }

    const wheelGeo = this.trackGeo(new THREE.CylinderGeometry(0.31, 0.31, 0.2, 12));
    const rimGeo = this.trackGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.22, 10));
    for (const wx of [-1.25, 1.28]) {
      for (const wz of [-0.78, 0.78]) {
        const pivot = new THREE.Group();
        pivot.position.set(wx, 0.31, wz);
        const w = new THREE.Mesh(wheelGeo, this.mats.tireRubber);
        w.rotation.x = Math.PI / 2;
        pivot.add(w);
        const rim = new THREE.Mesh(rimGeo, this.mats.chromeTrim);
        rim.rotation.x = Math.PI / 2;
        pivot.add(rim);
        g.add(pivot);
        wheels.push(pivot);
      }
    }

    for (const lz of [-0.56, 0.56]) {
      const hl = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.06, 0.14, 0.22)),
        this.mats.headlightGlow,
      );
      hl.position.set(2.14, 0.64, lz);
      g.add(hl);
      const tl = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.06, 0.16, 0.16)),
        this.mats.taillightGlow,
      );
      tl.position.set(-2.14, 0.7, lz);
      g.add(tl);
    }

    return { group: g, wheels };
  }

  private buildMovingSaloon(bodyColor: number): {
    group: THREE.Group;
    wheels: THREE.Object3D[];
  } {
    const g = new THREE.Group();
    const wheels: THREE.Object3D[] = [];
    const paint = this.trackMat(
      new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.28, metalness: 0.38 }),
    );

    const chassis = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(3.75, 0.54, 1.56)),
      paint,
    );
    chassis.position.y = 0.52;
    chassis.castShadow = true;
    g.add(chassis);

    const cabin = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(1.95, 0.48, 1.4)),
      paint,
    );
    cabin.position.set(-0.18, 1.0, 0);
    cabin.castShadow = true;
    g.add(cabin);

    const glass = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(1.82, 0.36, 1.44)),
      this.mats.windowGlass,
    );
    glass.position.set(-0.18, 0.99, 0);
    g.add(glass);

    const frontBumper = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.12, 0.18, 1.58)),
      this.mats.darkSteel,
    );
    frontBumper.position.set(1.88, 0.34, 0);
    g.add(frontBumper);

    const plate = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(0.03, 0.09, 0.38)),
      this.mats.licensePlateYellow,
    );
    plate.position.set(1.94, 0.36, 0);
    g.add(plate);

    const wheelGeo = this.trackGeo(new THREE.CylinderGeometry(0.28, 0.28, 0.18, 12));
    const rimGeo = this.trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 10));
    for (const wx of [-1.12, 1.12]) {
      for (const wz of [-0.74, 0.74]) {
        const pivot = new THREE.Group();
        pivot.position.set(wx, 0.28, wz);
        const w = new THREE.Mesh(wheelGeo, this.mats.tireRubber);
        w.rotation.x = Math.PI / 2;
        pivot.add(w);
        const rim = new THREE.Mesh(rimGeo, this.mats.chromeTrim);
        rim.rotation.x = Math.PI / 2;
        pivot.add(rim);
        g.add(pivot);
        wheels.push(pivot);
      }
    }

    for (const lz of [-0.52, 0.52]) {
      const hl = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.06, 0.12, 0.18)),
        this.mats.headlightGlow,
      );
      hl.position.set(1.89, 0.56, lz);
      g.add(hl);
    }

    return { group: g, wheels };
  }

  private async spawnVehicles(assetManager?: AssetManager): Promise<void> {
    const specs: Array<{
      kind: 'boda' | 'matatu' | 'saloon';
      x: number;
      z: number;
      dirX: 1 | -1;
      speed: number;
      c1: number;
      c2: number;
      passenger?: boolean;
    }> = [
      // Westbound lane (Z = 4.35..4.75, dirX = -1, towards Kampala city)
      { kind: 'boda', x: -16, z: 4.35, dirX: -1, speed: 6.4, c1: 0xdc2626, c2: 0xf97316, passenger: true },
      { kind: 'boda', x: 14, z: 4.55, dirX: -1, speed: 7.2, c1: 0x1d4ed8, c2: 0xfacc15, passenger: false },
      { kind: 'saloon', x: 34, z: 4.7, dirX: -1, speed: 5.4, c1: 0x94a3b8, c2: 0 },
      { kind: 'boda', x: 42, z: 4.35, dirX: -1, speed: 6.8, c1: 0x16a34a, c2: 0xf97316, passenger: true },
      // Eastbound lane (Z = 7.45..7.75, dirX = +1, towards Jinja)
      { kind: 'matatu', x: -24, z: 7.45, dirX: 1, speed: 4.9, c1: 0, c2: 0 },
      { kind: 'boda', x: -8, z: 7.75, dirX: 1, speed: 7.5, c1: 0xb91c1c, c2: 0xa3e635, passenger: false },
      { kind: 'saloon', x: 12, z: 7.45, dirX: 1, speed: 5.8, c1: 0x1e293b, c2: 0 },
      { kind: 'matatu', x: 32, z: 7.45, dirX: 1, speed: 4.6, c1: 0, c2: 0 },
    ];

    for (const s of specs) {
      let group: THREE.Object3D;
      let wheels: THREE.Object3D[] = [];

      const assetId =
        s.kind === 'boda'
          ? 'env_boda_motorbike'
          : s.kind === 'matatu'
            ? 'env_matatu_taxi'
            : 'env_saloon_car';

      if (assetManager?.hasActiveGlb(assetId)) {
        group = await assetManager.loadOrBuild(assetId, () => new THREE.Group());
      } else {
        const built =
          s.kind === 'boda'
            ? this.buildMovingBoda(s.c1, s.c2, Boolean(s.passenger))
            : s.kind === 'matatu'
              ? this.buildMovingMatatu()
              : this.buildMovingSaloon(s.c1);
        group = built.group;
        wheels = built.wheels;
      }

      group.position.set(s.x, 0.02, s.z);
      group.rotation.y = s.dirX === 1 ? 0 : Math.PI;
      this.root.add(group);

      this.vehicles.push({
        group,
        wheels,
        laneZ: s.z,
        dirX: s.dirX,
        speed: s.speed,
        baseY: 0.02,
        phase: Math.random() * Math.PI * 2,
        kind: s.kind,
      });
    }
  }

  private spawnBackgroundPedestrians(): void {
    const shirtColors = [
      0xd97706, // Saffron amber
      0x1d4ed8, // Royal blue
      0xe7e5e4, // Crisp office white/cream
      0xb91c1c, // Crimson red
      0x15803d, // Leaf green
      0x2563eb, // Sky blue
      0x7c3aed, // Plum
      0x0f766e, // Teal
    ];
    const legGeo = this.trackGeo(new THREE.CylinderGeometry(0.075, 0.065, 0.72, 8));
    const torsoGeo = this.trackGeo(new THREE.CylinderGeometry(0.19, 0.16, 0.58, 10));
    const skirtGeo = this.trackGeo(new THREE.CylinderGeometry(0.17, 0.23, 0.62, 10));
    const headGeo = this.trackGeo(new THREE.SphereGeometry(0.145, 10, 8));
    const armGeo = this.trackGeo(new THREE.CylinderGeometry(0.052, 0.045, 0.5, 8));
    const bagGeo = this.trackGeo(new THREE.BoxGeometry(0.08, 0.24, 0.3));
    const skinMat = this.trackMat(new THREE.MeshStandardMaterial({ color: 0x4a2c1d, roughness: 0.65 }));

    const pedRoutes: Array<{
      axis: 'x' | 'z';
      pos: number;
      minPos: number;
      maxPos: number;
      fixedCoord: number;
      dir: 1 | -1;
      speed: number;
      woman?: boolean;
      briefcase?: boolean;
    }> = [
      // Shopfront veranda & terracotta plaza behind stall
      { axis: 'x', pos: -16, minPos: -22, maxPos: 16, fixedCoord: -4.8, dir: 1, speed: 1.35, briefcase: true },
      { axis: 'x', pos: 10, minPos: -18, maxPos: 18, fixedCoord: -5.1, dir: -1, speed: 1.2, woman: true },
      { axis: 'x', pos: -3, minPos: -16, maxPos: 14, fixedCoord: -4.4, dir: 1, speed: 1.42 },
      { axis: 'x', pos: 6.5, minPos: 3.4, maxPos: 14, fixedCoord: -1.8, dir: -1, speed: 1.1, woman: true },
      // Market Access Lane shoppers (walking north/south along Z at X = -5.8!)
      { axis: 'z', pos: -3.5, minPos: -18.5, maxPos: 1.2, fixedCoord: -5.6, dir: -1, speed: 1.18, woman: true },
      { axis: 'z', pos: -11.5, minPos: -19.0, maxPos: -1.2, fixedCoord: -6.2, dir: 1, speed: 1.28, briefcase: true },
      { axis: 'z', pos: -15.5, minPos: -21.0, maxPos: -6.0, fixedCoord: -5.4, dir: 1, speed: 1.05 },
      // Far highway side pavement (Z = +9.6)
      { axis: 'x', pos: -14, minPos: -24, maxPos: 22, fixedCoord: 9.6, dir: 1, speed: 1.3 },
      { axis: 'x', pos: 11, minPos: -22, maxPos: 24, fixedCoord: 9.9, dir: -1, speed: 1.25, woman: true },
      // Inside Kireka Main Market promenade
      { axis: 'x', pos: -8, minPos: -14, maxPos: 10, fixedCoord: -17.2, dir: 1, speed: 1.12, woman: true },
      { axis: 'x', pos: 4.5, minPos: -10, maxPos: 12, fixedCoord: -16.6, dir: -1, speed: 1.22 },
    ];

    pedRoutes.forEach((r, idx) => {
      const g = new THREE.Group();
      const shirtMat = this.trackMat(
        new THREE.MeshStandardMaterial({
          color: shirtColors[idx % shirtColors.length],
          roughness: 0.82,
        }),
      );

      const leftLeg = new THREE.Mesh(legGeo, this.mats.darkSteel);
      leftLeg.position.set(-0.09, 0.36, 0);
      g.add(leftLeg);

      const rightLeg = new THREE.Mesh(legGeo, this.mats.darkSteel);
      rightLeg.position.set(0.09, 0.36, 0);
      g.add(rightLeg);

      if (r.woman) {
        const skirt = new THREE.Mesh(skirtGeo, this.mats.kitengeSkirtMat);
        skirt.position.y = 0.56;
        skirt.castShadow = true;
        g.add(skirt);
      }

      const torso = new THREE.Mesh(torsoGeo, shirtMat);
      torso.position.y = 1.04;
      torso.castShadow = true;
      g.add(torso);

      const head = new THREE.Mesh(headGeo, skinMat);
      head.position.y = 1.49;
      g.add(head);

      const leftArm = new THREE.Mesh(armGeo, skinMat);
      leftArm.position.set(-0.24, 1.02, 0);
      g.add(leftArm);

      const rightArm = new THREE.Mesh(armGeo, skinMat);
      rightArm.position.set(0.24, 1.02, 0);
      if (r.briefcase) {
        const bag = new THREE.Mesh(bagGeo, this.mats.darkSteel);
        bag.position.set(0.02, -0.32, 0.04);
        rightArm.add(bag);
      }
      g.add(rightArm);

      if (r.axis === 'x') {
        g.position.set(r.pos, 0, r.fixedCoord);
        g.rotation.y = r.dir === 1 ? -Math.PI / 2 : Math.PI / 2;
      } else {
        g.position.set(r.fixedCoord, 0, r.pos);
        g.rotation.y = r.dir === 1 ? Math.PI : 0;
      }
      this.root.add(g);

      this.pedestrians.push({
        group: g,
        leftLeg,
        rightLeg,
        leftArm,
        rightArm,
        axis: r.axis,
        minPos: r.minPos,
        maxPos: r.maxPos,
        fixedCoord: r.fixedCoord,
        dir: r.dir,
        speed: r.speed,
        phase: idx * 1.1,
      });
    });
  }

  public update(dt: number, elapsed: number): void {
    const wrapHalfWidth = 52;
    for (const v of this.vehicles) {
      v.group.position.x += v.dirX * v.speed * dt;
      if (v.dirX === 1 && v.group.position.x > wrapHalfWidth) {
        v.group.position.x = -wrapHalfWidth;
      } else if (v.dirX === -1 && v.group.position.x < -wrapHalfWidth) {
        v.group.position.x = wrapHalfWidth;
      }

      if (v.kind === 'boda') {
        v.group.position.y = v.baseY + Math.abs(Math.sin(elapsed * 9 + v.phase)) * 0.014;
      }

      const wheelSpin = (v.speed * dt) / 0.28;
      for (const w of v.wheels) {
        w.rotation.z -= wheelSpin;
      }
    }

    for (const p of this.pedestrians) {
      if (p.axis === 'x') {
        p.group.position.x += p.dir * p.speed * dt;
        if (p.dir === 1 && p.group.position.x >= p.maxPos) {
          p.dir = -1;
          p.group.rotation.y = Math.PI / 2;
        } else if (p.dir === -1 && p.group.position.x <= p.minPos) {
          p.dir = 1;
          p.group.rotation.y = -Math.PI / 2;
        }
      } else {
        p.group.position.z += p.dir * p.speed * dt;
        if (p.dir === 1 && p.group.position.z >= p.maxPos) {
          p.dir = -1;
          p.group.rotation.y = 0;
        } else if (p.dir === -1 && p.group.position.z <= p.minPos) {
          p.dir = 1;
          p.group.rotation.y = Math.PI;
        }
      }

      p.phase += dt * 7.5 * p.speed;
      const swing = Math.sin(p.phase) * 0.38;
      p.leftLeg.rotation.x = swing;
      p.rightLeg.rotation.x = -swing;
      p.leftArm.rotation.x = -swing * 0.65;
      p.rightArm.rotation.x = swing * 0.65;
    }
  }

  public dispose(): void {
    this.ownedGeos.forEach((g) => g.dispose());
    this.ownedMats.forEach((m) => m.dispose());
  }
}
