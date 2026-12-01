import * as THREE from 'three';

export interface ProceduralTextureSet {
  lateriteSoil: THREE.CanvasTexture;
  kampalaTarmac: THREE.CanvasTexture;
  jinjaHighwayTarmac: THREE.CanvasTexture;
  paverTiles: THREE.CanvasTexture;
  blackWhiteCurb: THREE.CanvasTexture;
  concreteDrain: THREE.CanvasTexture;
  mabatiRoof: THREE.CanvasTexture;
  woodCounter: THREE.CanvasTexture;
  castIronTava: THREE.CanvasTexture;
  menuBoard: THREE.CanvasTexture;
  kitengePattern: THREE.CanvasTexture;
  kitengeSkirt: THREE.CanvasTexture;
  chapatiSurface: THREE.CanvasTexture;
  omeletteSurface: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  ugandaSignBanner: THREE.CanvasTexture;
  signHardware: THREE.CanvasTexture;
  signWholesaleDuka: THREE.CanvasTexture;
  signElectronicsSalon: THREE.CanvasTexture;
  signMobileMoney: THREE.CanvasTexture;
  signKirekaMarket: THREE.CanvasTexture;
  signHighwayKireka: THREE.CanvasTexture;
  matatuLivery: THREE.CanvasTexture;
  matatuWindshieldBanner: THREE.CanvasTexture;
  stripedUmbrella: THREE.CanvasTexture;
  skyDome: THREE.CanvasTexture;
  smokeSprite: THREE.CanvasTexture;
  plasterWeathered: THREE.CanvasTexture;
  concreteBlockWall: THREE.CanvasTexture;
  shopInteriorShelves: THREE.CanvasTexture;
  signMukwanoCrown: THREE.CanvasTexture;
  signMukwanoSidePlaque: THREE.CanvasTexture;
  plasterWeatheredCream: THREE.CanvasTexture;
  plasterWeatheredMint: THREE.CanvasTexture;
  plasterWeatheredTerracotta: THREE.CanvasTexture;
  signWholesaleStore: THREE.CanvasTexture;
  signPharmacy: THREE.CanvasTexture;
  signAutoSpares: THREE.CanvasTexture;
  signTechCrown: THREE.CanvasTexture;
  wovenBasket: THREE.CanvasTexture;
  burlapSack: THREE.CanvasTexture;
  whiteBlueTarp: THREE.CanvasTexture;
  marketConcreteFloor: THREE.CanvasTexture;
  marketPolySackPink: THREE.CanvasTexture;
  charSkinDetail: THREE.CanvasTexture;
  charHairCoils: THREE.CanvasTexture;
  charFabricOvershirt: THREE.CanvasTexture;
  charFabricHenley: THREE.CanvasTexture;
  charFabricCargo: THREE.CanvasTexture;
  charSneakerCanvas: THREE.CanvasTexture;
}

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
  isColor = true,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function makeSignTexture(
  maxAnisotropy: number,
  bgHex: string,
  stripeHex: string,
  accentHex: string,
  title: string,
  subtitle: string,
  titleColor = '#ffffff',
  badge?: { bg: string; text: string; textColor: string },
): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 160);
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 160);

  ctx.fillStyle = stripeHex;
  ctx.fillRect(0, 0, 512, 16);
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 142, 512, 18);

  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 20, 500, 118);

  let textCenterX = 256;
  if (badge) {
    ctx.fillStyle = badge.bg;
    ctx.beginPath();
    ctx.ellipse(68, 80, 44, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = badge.textColor;
    ctx.font = '800 17px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(badge.text, 68, 86);
    textCenterX = 304;
  }

  ctx.fillStyle = titleColor;
  ctx.font = badge ? '800 32px sans-serif' : '800 36px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, textCenterX, 76);

  ctx.fillStyle = accentHex;
  ctx.font = '700 17px sans-serif';
  ctx.fillText(subtitle, textCenterX, 112);

  return finalizeTexture(c, maxAnisotropy, 1, 1);
}

export function createProceduralTextures(maxAnisotropy: number): ProceduralTextureSet {
  // 1. Kampala red-brown laterite soil (murram)
  const [soilC, soilCtx] = makeCanvas(512, 512);
  soilCtx.fillStyle = '#925130';
  soilCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 1 + Math.random() * 4;
    soilCtx.fillStyle =
      Math.random() > 0.5 ? 'rgba(116, 57, 30, 0.35)' : 'rgba(182, 108, 64, 0.28)';
    soilCtx.beginPath();
    soilCtx.arc(x, y, r, 0, Math.PI * 2);
    soilCtx.fill();
  }
  const lateriteSoil = finalizeTexture(soilC, maxAnisotropy, 10, 10);

  // 2. Kampala weathered tarmac road (fallback)
  const [roadC, roadCtx] = makeCanvas(512, 512);
  roadCtx.fillStyle = '#383a3d';
  roadCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 7000; i++) {
    const v = 42 + Math.floor(Math.random() * 34);
    roadCtx.fillStyle = `rgb(${v},${v},${v + 2})`;
    roadCtx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  roadCtx.fillStyle = 'rgba(145, 86, 52, 0.24)';
  roadCtx.fillRect(0, 0, 512, 28);
  roadCtx.fillRect(0, 484, 512, 28);
  roadCtx.fillStyle = 'rgba(235, 200, 95, 0.72)';
  roadCtx.fillRect(40, 248, 170, 16);
  roadCtx.fillRect(295, 248, 170, 16);
  const kampalaTarmac = finalizeTexture(roadC, maxAnisotropy, 4, 1);

  // 2b. Kampala-Jinja Highway weathered 2-lane tarmac with tire wear, crisp white lane dashes & red dust shoulders
  const [hwC, hwCtx] = makeCanvas(1024, 512);
  hwCtx.fillStyle = '#37393d';
  hwCtx.fillRect(0, 0, 1024, 512);

  // Darker worn wheel tracks in both carriageways
  hwCtx.fillStyle = 'rgba(22, 24, 28, 0.36)';
  hwCtx.fillRect(0, 86, 1024, 48);
  hwCtx.fillRect(0, 162, 1024, 48);
  hwCtx.fillRect(0, 304, 1024, 48);
  hwCtx.fillRect(0, 380, 1024, 48);

  // Aggregate stone speckle
  for (let i = 0; i < 13000; i++) {
    const v = 42 + Math.floor(Math.random() * 40);
    hwCtx.fillStyle = `rgb(${v},${v},${v + 2})`;
    hwCtx.fillRect(Math.random() * 1024, Math.random() * 512, 2, 2);
  }

  // Subtle bitumen patch repairs
  const patches = [
    [120, 96, 84, 40],
    [470, 340, 110, 48],
    [760, 140, 92, 36],
    [290, 405, 68, 32],
  ];
  for (const [px, py, pw, ph] of patches) {
    hwCtx.fillStyle = 'rgba(24, 26, 30, 0.5)';
    hwCtx.fillRect(px, py, pw, ph);
  }

  // Warm sun-baked murram dust blown onto road margins (matches reference image)
  const edgeTop = hwCtx.createLinearGradient(0, 0, 0, 62);
  edgeTop.addColorStop(0, 'rgba(170, 108, 68, 0.85)');
  edgeTop.addColorStop(0.55, 'rgba(150, 94, 58, 0.36)');
  edgeTop.addColorStop(1, 'rgba(139, 74, 43, 0)');
  hwCtx.fillStyle = edgeTop;
  hwCtx.fillRect(0, 0, 1024, 62);

  const edgeBot = hwCtx.createLinearGradient(0, 450, 0, 512);
  edgeBot.addColorStop(0, 'rgba(139, 74, 43, 0)');
  edgeBot.addColorStop(0.45, 'rgba(150, 94, 58, 0.36)');
  edgeBot.addColorStop(1, 'rgba(170, 108, 68, 0.85)');
  hwCtx.fillStyle = edgeBot;
  hwCtx.fillRect(0, 450, 1024, 62);

  // Crisp edge lines + white dashed highway centerline (like Kampala-Jinja Rd)
  hwCtx.fillStyle = 'rgba(245, 245, 244, 0.72)';
  hwCtx.fillRect(0, 38, 1024, 8);
  hwCtx.fillRect(0, 466, 1024, 8);

  hwCtx.fillStyle = 'rgba(248, 250, 252, 0.88)';
  for (let sx = 24; sx < 1024; sx += 150) {
    hwCtx.fillRect(sx, 250, 86, 12);
  }
  const jinjaHighwayTarmac = finalizeTexture(hwC, maxAnisotropy, 6, 1);

  // 2c. Warm Sun-Baked Terracotta-Ochre Interlocking Concrete Pavers (Reference Walkway)
  const [pavC, pavCtx] = makeCanvas(256, 256);
  pavCtx.fillStyle = '#c48f68';
  pavCtx.fillRect(0, 0, 256, 256);
  const tones = ['#d29f77', '#c58f67', '#dcab84', '#b8825b'];
  const rowH = 24;
  const colW = 48;
  for (let row = 0; row < 11; row++) {
    const offset = row % 2 === 0 ? 0 : colW / 2;
    for (let col = -1; col < 7; col++) {
      const x = col * colW + offset;
      const y = row * rowH;
      pavCtx.fillStyle = tones[(row * 5 + col + 8) % tones.length];
      pavCtx.fillRect(x + 2, y + 2, colW - 3, rowH - 3);
    }
  }
  for (let i = 0; i < 1400; i++) {
    pavCtx.fillStyle = Math.random() > 0.5 ? 'rgba(139, 74, 43, 0.16)' : 'rgba(255, 232, 205, 0.12)';
    pavCtx.fillRect(Math.random() * 256, Math.random() * 256, 3, 2);
  }
  const paverTiles = finalizeTexture(pavC, maxAnisotropy, 9, 3);

  // 2d. Alternating Black-and-White Ugandan Highway Curb Stones
  const [curbC, curbCtx] = makeCanvas(256, 64);
  for (let i = 0; i < 4; i++) {
    curbCtx.fillStyle = i % 2 === 0 ? '#e7e5e4' : '#1c1917';
    curbCtx.fillRect(i * 64, 0, 64, 64);
    curbCtx.fillStyle = 'rgba(0,0,0,0.22)';
    curbCtx.fillRect(i * 64, 0, 3, 64);
  }
  for (let i = 0; i < 380; i++) {
    curbCtx.fillStyle = 'rgba(146, 81, 48, 0.22)';
    curbCtx.fillRect(Math.random() * 256, 36 + Math.random() * 28, 4, 3);
  }
  const blackWhiteCurb = finalizeTexture(curbC, maxAnisotropy, 18, 1);

  // 2e. Weathered Concrete Storm Drain Wall Texture
  const [drC, drCtx] = makeCanvas(256, 128);
  drCtx.fillStyle = '#9c8c7c';
  drCtx.fillRect(0, 0, 256, 128);
  for (let x = 0; x < 256; x += 64) {
    drCtx.fillStyle = 'rgba(55, 48, 42, 0.45)';
    drCtx.fillRect(x, 0, 3, 128);
  }
  const waterGrad = drCtx.createLinearGradient(0, 72, 0, 128);
  waterGrad.addColorStop(0, 'rgba(68, 56, 44, 0)');
  waterGrad.addColorStop(1, 'rgba(54, 44, 34, 0.65)');
  drCtx.fillStyle = waterGrad;
  drCtx.fillRect(0, 72, 256, 56);
  for (let i = 0; i < 650; i++) {
    drCtx.fillStyle = 'rgba(120, 72, 42, 0.18)';
    drCtx.fillRect(Math.random() * 256, Math.random() * 128, 3, 2);
  }
  const concreteDrain = finalizeTexture(drC, maxAnisotropy, 16, 1);

  // 3. Corrugated galvanized iron sheet (Mabati)
  const [mabatiC, mabatiCtx] = makeCanvas(512, 512);
  for (let x = 0; x < 512; x += 16) {
    const grad = mabatiCtx.createLinearGradient(x, 0, x + 16, 0);
    grad.addColorStop(0, '#6a737d');
    grad.addColorStop(0.5, '#adb6bf');
    grad.addColorStop(1, '#586069');
    mabatiCtx.fillStyle = grad;
    mabatiCtx.fillRect(x, 0, 16, 512);
  }
  for (let i = 0; i < 55; i++) {
    mabatiCtx.fillStyle = 'rgba(136, 67, 32, 0.22)';
    mabatiCtx.fillRect(
      Math.random() * 512,
      Math.random() * 512,
      6 + Math.random() * 24,
      30 + Math.random() * 80,
    );
  }
  const mabatiRoof = finalizeTexture(mabatiC, maxAnisotropy, 2, 1);

  // 4. Timber counter wood grain
  const [woodC, woodCtx] = makeCanvas(512, 512);
  woodCtx.fillStyle = '#734b2a';
  woodCtx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 6) {
    woodCtx.fillStyle = y % 12 === 0 ? 'rgba(54, 32, 16, 0.25)' : 'rgba(138, 92, 54, 0.18)';
    woodCtx.fillRect(0, y, 512, 4);
  }
  for (let y = 0; y < 512; y += 128) {
    woodCtx.fillStyle = 'rgba(32, 18, 8, 0.55)';
    woodCtx.fillRect(0, y, 512, 3);
  }
  const woodCounter = finalizeTexture(woodC, maxAnisotropy, 2, 2);

  // 5. Seasoned Cast-Iron Tava Pan with radial oil sheen
  const [tavaC, tavaCtx] = makeCanvas(512, 512);
  const tavaGrad = tavaCtx.createRadialGradient(256, 256, 20, 256, 256, 256);
  tavaGrad.addColorStop(0, '#1e2022');
  tavaGrad.addColorStop(0.65, '#2b2d30');
  tavaGrad.addColorStop(1, '#151618');
  tavaCtx.fillStyle = tavaGrad;
  tavaCtx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2000; i++) {
    tavaCtx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.12)';
    tavaCtx.fillRect(Math.random() * 512, Math.random() * 512, 3, 2);
  }
  const castIronTava = finalizeTexture(tavaC, maxAnisotropy, 1, 1);

  // 6. Hand-painted Kampala Roadside Menu Signboard
  const [menuC, menuCtx] = makeCanvas(512, 512);
  menuCtx.fillStyle = '#181412';
  menuCtx.fillRect(0, 0, 512, 512);
  menuCtx.fillStyle = '#111111';
  menuCtx.fillRect(16, 16, 480, 14);
  menuCtx.fillStyle = '#fcdc04';
  menuCtx.fillRect(16, 30, 480, 14);
  menuCtx.fillStyle = '#d90000';
  menuCtx.fillRect(16, 44, 480, 14);

  menuCtx.strokeStyle = '#fcdc04';
  menuCtx.lineWidth = 6;
  menuCtx.strokeRect(14, 14, 484, 484);

  menuCtx.fillStyle = '#fcdc04';
  menuCtx.font = 'bold 46px sans-serif';
  menuCtx.textAlign = 'center';
  menuCtx.fillText('KIREKA ROLEX', 256, 114);

  menuCtx.fillStyle = '#f6efe2';
  menuCtx.font = '600 22px sans-serif';
  menuCtx.fillText('FRESH CHAPATI & EGGS · JINJA RD', 256, 148);

  menuCtx.textAlign = 'left';
  const menuLines = [
    ['QUICK ROLEX (1 EGG)', '2,000 UGX'],
    ['CLASSIC KAMPALA', '3,000 UGX'],
    ['WANDEGEYA SPECIAL', '4,000 UGX'],
    ['SPICED BEEF ROLEX', '5,500 UGX'],
    ['KOLOLO AVOCADO', '6,000 UGX'],
    ['EMPIRE SUPREME', '8,500 UGX'],
  ];
  let rowY = 212;
  for (const [label, price] of menuLines) {
    menuCtx.fillStyle = '#f7f1e3';
    menuCtx.font = 'bold 23px sans-serif';
    menuCtx.fillText(label, 38, rowY);
    menuCtx.fillStyle = '#fcdc04';
    menuCtx.textAlign = 'right';
    menuCtx.fillText(price, 474, rowY);
    menuCtx.textAlign = 'left';
    menuCtx.fillStyle = 'rgba(255,255,255,0.14)';
    menuCtx.fillRect(38, rowY + 11, 436, 2);
    rowY += 46;
  }
  const menuBoard = finalizeTexture(menuC, maxAnisotropy, 1, 1);

  // 7. Stall Banner Signboard
  const [banC, banCtx] = makeCanvas(1024, 256);
  banCtx.fillStyle = '#b91c1c';
  banCtx.fillRect(0, 0, 1024, 256);
  banCtx.fillStyle = '#141414';
  banCtx.fillRect(0, 0, 1024, 34);
  banCtx.fillStyle = '#fcdc04';
  banCtx.fillRect(0, 34, 1024, 24);
  banCtx.fillStyle = '#fcdc04';
  banCtx.fillRect(0, 224, 1024, 32);
  banCtx.fillStyle = '#ffffff';
  banCtx.font = '800 80px sans-serif';
  banCtx.textAlign = 'center';
  banCtx.fillText('ROLEX EMPIRE · KIREKA', 512, 146);
  banCtx.fillStyle = '#fef3c7';
  banCtx.font = '600 30px sans-serif';
  banCtx.fillText('JINJA ROAD · FRESH CHAPATI & ROLLED EGGS DAILY', 512, 198);
  const ugandaSignBanner = finalizeTexture(banC, maxAnisotropy, 1, 1);

  // 8. East African Kitenge print fabric (stall apron)
  const [kitC, kitCtx] = makeCanvas(256, 256);
  kitCtx.fillStyle = '#991b1b';
  kitCtx.fillRect(0, 0, 256, 256);
  for (let gx = 0; gx < 256; gx += 64) {
    for (let gy = 0; gy < 256; gy += 64) {
      kitCtx.strokeStyle = '#f59e0b';
      kitCtx.lineWidth = 4;
      kitCtx.beginPath();
      kitCtx.arc(gx + 32, gy + 32, 22, 0, Math.PI * 2);
      kitCtx.stroke();
      kitCtx.fillStyle = '#111827';
      kitCtx.beginPath();
      kitCtx.arc(gx + 32, gy + 32, 9, 0, Math.PI * 2);
      kitCtx.fill();
      kitCtx.fillStyle = '#fef08a';
      kitCtx.fillRect(gx + 2, gy + 2, 10, 10);
    }
  }
  const kitengePattern = finalizeTexture(kitC, maxAnisotropy, 3, 1);

  // 8b. Vibrant Kitenge Wrap Skirt Pattern for market pedestrians
  const [ksC, ksCtx] = makeCanvas(256, 256);
  ksCtx.fillStyle = '#c2410c';
  ksCtx.fillRect(0, 0, 256, 256);
  for (let gx = 0; gx < 256; gx += 42) {
    for (let gy = 0; gy < 256; gy += 42) {
      ksCtx.fillStyle = '#facc15';
      ksCtx.beginPath();
      ksCtx.arc(gx + 21, gy + 21, 13, 0, Math.PI * 2);
      ksCtx.fill();
      ksCtx.fillStyle = '#0f766e';
      ksCtx.beginPath();
      ksCtx.arc(gx + 21, gy + 21, 6, 0, Math.PI * 2);
      ksCtx.fill();
      ksCtx.fillStyle = '#fef3c7';
      ksCtx.fillRect(gx + 3, gy + 3, 6, 6);
    }
  }
  const kitengeSkirt = finalizeTexture(ksC, maxAnisotropy, 2, 1);

  // 9. Chapati golden blistered flatbread
  const [chapC, chapCtx] = makeCanvas(256, 256);
  const chapGrad = chapCtx.createRadialGradient(128, 128, 16, 128, 128, 128);
  chapGrad.addColorStop(0, '#e5b869');
  chapGrad.addColorStop(0.8, '#cf9440');
  chapGrad.addColorStop(1, '#b67829');
  chapCtx.fillStyle = chapGrad;
  chapCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    chapCtx.fillStyle = 'rgba(105, 54, 16, 0.42)';
    chapCtx.beginPath();
    chapCtx.ellipse(
      30 + Math.random() * 196,
      30 + Math.random() * 196,
      4 + Math.random() * 11,
      3 + Math.random() * 8,
      Math.random() * Math.PI,
      0,
      Math.PI * 2,
    );
    chapCtx.fill();
  }
  const chapatiSurface = finalizeTexture(chapC, maxAnisotropy, 1, 1);

  // 10. Omelette egg + veggies texture
  const [omeC, omeCtx] = makeCanvas(256, 256);
  omeCtx.fillStyle = '#f4be37';
  omeCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 55; i++) {
    omeCtx.fillStyle = i % 3 === 0 ? '#d93829' : i % 3 === 1 ? '#558b2f' : '#9c27b0';
    omeCtx.fillRect(24 + Math.random() * 208, 24 + Math.random() * 208, 7, 5);
  }
  const omeletteSurface = finalizeTexture(omeC, maxAnisotropy, 1, 1);

  // 11. Radial contact shadow
  const [shC, shCtx] = makeCanvas(256, 256);
  const shGrad = shCtx.createRadialGradient(128, 128, 14, 128, 128, 128);
  shGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  shGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
  shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  shCtx.fillStyle = shGrad;
  shCtx.fillRect(0, 0, 256, 256);
  const contactShadow = finalizeTexture(shC, maxAnisotropy, 1, 1);

  // 12. Authentic Kireka Commercial Signboards matching reference palette
  const signHardware = makeSignTexture(
    maxAnisotropy,
    '#facc15',
    '#1e3a8a',
    '#172554',
    'Kireka Hardware',
    'Tools · Paints · Building Materials',
    '#1e3a8a',
  );
  const signWholesaleDuka = makeSignTexture(
    maxAnisotropy,
    '#1d4ed8',
    '#ea580c',
    '#ffffff',
    'Mukwano Super Duka',
    'Wholesale · Cold Sodas · More for You',
    '#ffffff',
    { bg: '#dc2626', text: 'Mukwano', textColor: '#ffffff' },
  );
  const signElectronicsSalon = makeSignTexture(
    maxAnisotropy,
    '#7e22ce',
    '#581c87',
    '#fef08a',
    'Kampala Tech & Salon',
    'Phones · Accessories · Salon',
    '#ffffff',
  );
  const signMobileMoney = makeSignTexture(
    maxAnisotropy,
    '#facc15',
    '#111827',
    '#111827',
    'Mobile Money',
    'DEPOSIT · WITHDRAW · AIRTIME',
    '#111827',
    { bg: '#1e3a8a', text: 'MTN', textColor: '#facc15' },
  );
  // 12a. Iconic Kireka Main Market Fascia Signboard (crisp off-white & navy matching street reference)
  const [kmC, kmCtx] = makeCanvas(1024, 192);
  kmCtx.fillStyle = '#eef2f6';
  kmCtx.fillRect(0, 0, 1024, 192);
  // Subtle sheet-metal vertical panel seams + light dust weathering
  for (let x = 128; x < 1024; x += 128) {
    kmCtx.fillStyle = 'rgba(100, 116, 139, 0.16)';
    kmCtx.fillRect(x, 0, 2, 192);
  }
  const kmDust = kmCtx.createLinearGradient(0, 146, 0, 192);
  kmDust.addColorStop(0, 'rgba(120, 92, 66, 0)');
  kmDust.addColorStop(1, 'rgba(120, 92, 66, 0.14)');
  kmCtx.fillStyle = kmDust;
  kmCtx.fillRect(0, 146, 1024, 46);
  // Navy top & bottom structural band
  kmCtx.fillStyle = '#172e5c';
  kmCtx.fillRect(0, 0, 1024, 18);
  kmCtx.fillRect(0, 174, 1024, 18);
  kmCtx.strokeStyle = '#1e3a8a';
  kmCtx.lineWidth = 4;
  kmCtx.strokeRect(10, 24, 1004, 144);
  // Bold navy main title
  kmCtx.fillStyle = 'rgba(15, 23, 42, 0.14)';
  kmCtx.font = '900 74px sans-serif';
  kmCtx.textAlign = 'center';
  kmCtx.fillText('KIREKA MAIN MARKET', 514, 114);
  kmCtx.fillStyle = '#0f294a';
  kmCtx.fillText('KIREKA MAIN MARKET', 512, 112);
  kmCtx.fillStyle = '#334155';
  kmCtx.font = '700 22px sans-serif';
  kmCtx.fillText('WAKISO TRADING CENTRE · FRESH PRODUCE · MATOOKE · PROVISIONS', 512, 152);
  const signKirekaMarket = finalizeTexture(kmC, maxAnisotropy, 1, 1);

  // 12b. Ugandan Green Highway Directional Signboard (↑ Kampala / Jinja → / Kireka Trading Centre)
  const [hwSignC, hwSignCtx] = makeCanvas(512, 320);
  hwSignCtx.fillStyle = '#06603b';
  hwSignCtx.fillRect(0, 0, 512, 320);
  hwSignCtx.strokeStyle = '#ffffff';
  hwSignCtx.lineWidth = 10;
  hwSignCtx.strokeRect(12, 12, 488, 296);

  // Divider line
  hwSignCtx.fillStyle = '#ffffff';
  hwSignCtx.fillRect(24, 174, 464, 5);

  // Up arrow (Kampala)
  hwSignCtx.beginPath();
  hwSignCtx.moveTo(64, 44);
  hwSignCtx.lineTo(84, 72);
  hwSignCtx.lineTo(72, 72);
  hwSignCtx.lineTo(72, 128);
  hwSignCtx.lineTo(56, 128);
  hwSignCtx.lineTo(56, 72);
  hwSignCtx.lineTo(44, 72);
  hwSignCtx.closePath();
  hwSignCtx.fill();

  // Right arrow (Jinja)
  hwSignCtx.beginPath();
  hwSignCtx.moveTo(466, 132);
  hwSignCtx.lineTo(436, 114);
  hwSignCtx.lineTo(436, 125);
  hwSignCtx.lineTo(382, 125);
  hwSignCtx.lineTo(382, 139);
  hwSignCtx.lineTo(436, 139);
  hwSignCtx.lineTo(436, 150);
  hwSignCtx.closePath();
  hwSignCtx.fill();

  hwSignCtx.textAlign = 'center';
  hwSignCtx.font = '700 48px sans-serif';
  hwSignCtx.fillText('Kampala', 256, 92);
  hwSignCtx.font = '700 44px sans-serif';
  hwSignCtx.fillText('Jinja', 256, 150);
  hwSignCtx.font = '800 46px sans-serif';
  hwSignCtx.fillText('Kireka', 256, 234);
  hwSignCtx.font = '600 34px sans-serif';
  hwSignCtx.fillText('Trading Centre', 256, 282);
  const signHighwayKireka = finalizeTexture(hwSignC, maxAnisotropy, 1, 1);

  // 13. Kampala Matatu Side Livery (White body + blue checkered waist band + sliding door seams)
  const [matC, matCtx] = makeCanvas(512, 256);
  matCtx.fillStyle = '#f1f5f9';
  matCtx.fillRect(0, 0, 512, 256);
  // Iconic blue belt
  matCtx.fillStyle = '#1d4ed8';
  matCtx.fillRect(0, 108, 512, 52);
  // White checkerboard pattern inside blue belt
  matCtx.fillStyle = '#ffffff';
  for (let x = 0; x < 512; x += 24) {
    matCtx.fillRect(x, 112, 12, 10);
    matCtx.fillRect(x + 12, 122, 12, 10);
  }
  // Red/gold pin-stripe
  matCtx.fillStyle = '#dc2626';
  matCtx.fillRect(0, 156, 512, 5);
  // Subtle lower rocker trim & sliding door line
  matCtx.fillStyle = '#cbd5e1';
  matCtx.fillRect(0, 232, 512, 24);
  matCtx.fillStyle = 'rgba(30,41,59,0.35)';
  matCtx.fillRect(218, 22, 3, 212);
  matCtx.fillRect(365, 22, 3, 212);
  const matatuLivery = finalizeTexture(matC, maxAnisotropy, 1, 1);

  // 13b. Matatu Windshield "KAMPALA - JINJA" Sunstrip Banner
  const [mwsC, mwsCtx] = makeCanvas(256, 64);
  mwsCtx.fillStyle = '#1e40af';
  mwsCtx.fillRect(0, 0, 256, 64);
  mwsCtx.fillStyle = '#ffffff';
  mwsCtx.font = '800 24px sans-serif';
  mwsCtx.textAlign = 'center';
  mwsCtx.fillText('KAMPALA  JINJA', 128, 42);
  const matatuWindshieldBanner = finalizeTexture(mwsC, maxAnisotropy, 1, 1);

  // 14. Colorful Striped Market Umbrella Texture
  const [umbC, umbCtx] = makeCanvas(256, 128);
  const sliceColors = ['#dc2626', '#facc15', '#16a34a', '#ffffff', '#ea580c', '#facc15'];
  const sliceW = 256 / sliceColors.length;
  for (let i = 0; i < sliceColors.length; i++) {
    umbCtx.fillStyle = sliceColors[i];
    umbCtx.fillRect(i * sliceW, 0, sliceW + 1, 128);
  }
  umbCtx.fillStyle = 'rgba(0,0,0,0.12)';
  umbCtx.fillRect(0, 114, 256, 14);
  const stripedUmbrella = finalizeTexture(umbC, maxAnisotropy, 1, 1);

  // 15. Sunny Ugandan Sky Dome Texture (Cerulean zenith -> sunlit horizon + soft clouds)
  const [skyC, skyCtx] = makeCanvas(512, 256);
  const skyGrad = skyCtx.createLinearGradient(0, 0, 0, 256);
  skyGrad.addColorStop(0, '#1d6ce0');
  skyGrad.addColorStop(0.32, '#4a98ea');
  skyGrad.addColorStop(0.55, '#9ed0f5');
  skyGrad.addColorStop(0.7, '#d8ecfb');
  skyGrad.addColorStop(1, '#d8ecfb');
  skyCtx.fillStyle = skyGrad;
  skyCtx.fillRect(0, 0, 512, 256);

  // Soft white cumulus cloud banks along mid-sky
  for (let i = 0; i < 24; i++) {
    const cx = (i * 47 + 20) % 512;
    const cy = 86 + (i % 4) * 14;
    const rw = 26 + (i % 3) * 16;
    const rh = 10 + (i % 2) * 6;
    const cGrad = skyCtx.createRadialGradient(cx, cy, 2, cx, cy, rw);
    cGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    cGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.42)');
    cGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    skyCtx.fillStyle = cGrad;
    skyCtx.beginPath();
    skyCtx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
    skyCtx.fill();
  }
  const skyDome = finalizeTexture(skyC, maxAnisotropy, 1, 1);
  skyDome.wrapS = THREE.RepeatWrapping;
  skyDome.wrapT = THREE.ClampToEdgeWrapping;

  // 16. Soft radial steam/smoke sprite texture
  const [smC, smCtx] = makeCanvas(128, 128);
  const smGrad = smCtx.createRadialGradient(64, 64, 6, 64, 64, 60);
  smGrad.addColorStop(0, 'rgba(255, 250, 240, 0.9)');
  smGrad.addColorStop(0.5, 'rgba(255, 248, 235, 0.4)');
  smGrad.addColorStop(1, 'rgba(255, 248, 235, 0)');
  smCtx.fillStyle = smGrad;
  smCtx.fillRect(0, 0, 128, 128);
  const smokeSprite = finalizeTexture(smC, maxAnisotropy, 1, 1);
  smokeSprite.wrapS = THREE.ClampToEdgeWrapping;
  smokeSprite.wrapT = THREE.ClampToEdgeWrapping;

  // 17. Mukwano Super Duka: Weathered Sun-Baked Warm Cream/Ochre Plaster
  const [wpC, wpCtx] = makeCanvas(256, 256);
  wpCtx.fillStyle = '#e5b16f';
  wpCtx.fillRect(0, 0, 256, 256);
  // Subtle stucco mottling
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    wpCtx.fillStyle =
      Math.random() > 0.5 ? 'rgba(255, 238, 208, 0.16)' : 'rgba(176, 114, 58, 0.14)';
    wpCtx.fillRect(x, y, 2 + Math.random() * 5, 2 + Math.random() * 4);
  }
  // Faint vertical rainwater weathering streaks under ledges
  for (let i = 0; i < 18; i++) {
    const sx = (i * 15 + 6) % 252;
    const sh = 42 + (i % 5) * 28;
    const streak = wpCtx.createLinearGradient(0, 0, 0, sh);
    streak.addColorStop(0, 'rgba(110, 70, 38, 0.22)');
    streak.addColorStop(1, 'rgba(110, 70, 38, 0)');
    wpCtx.fillStyle = streak;
    wpCtx.fillRect(sx, 0, 3 + (i % 3), sh);
  }
  // Subtle lower murram dust gradient near ground
  const dustGrad = wpCtx.createLinearGradient(0, 200, 0, 256);
  dustGrad.addColorStop(0, 'rgba(146, 81, 48, 0)');
  dustGrad.addColorStop(1, 'rgba(146, 81, 48, 0.22)');
  wpCtx.fillStyle = dustGrad;
  wpCtx.fillRect(0, 200, 256, 56);
  const plasterWeathered = finalizeTexture(wpC, maxAnisotropy, 2, 2);

  // 18. Mukwano Super Duka: Exposed Grey Concrete Blockwork (CMU Flank Wall)
  const [cbC, cbCtx] = makeCanvas(256, 256);
  cbCtx.fillStyle = '#9aa0a6';
  cbCtx.fillRect(0, 0, 256, 256);
  const blockH = 32;
  const blockW = 64;
  for (let row = 0; row < 8; row++) {
    const xOff = row % 2 === 0 ? 0 : blockW / 2;
    for (let col = -1; col < 5; col++) {
      const bx = col * blockW + xOff;
      const by = row * blockH;
      const shade = 142 + ((row * 13 + col * 29) % 24);
      cbCtx.fillStyle = `rgb(${shade},${shade + 2},${shade + 4})`;
      cbCtx.fillRect(bx + 2, by + 2, blockW - 4, blockH - 4);
      // Mortar joint shadow
      cbCtx.strokeStyle = 'rgba(72, 76, 82, 0.55)';
      cbCtx.lineWidth = 2;
      cbCtx.strokeRect(bx + 1, by + 1, blockW - 2, blockH - 2);
    }
  }
  for (let i = 0; i < 1600; i++) {
    cbCtx.fillStyle = Math.random() > 0.5 ? 'rgba(60, 64, 70, 0.14)' : 'rgba(235, 238, 242, 0.1)';
    cbCtx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const concreteBlockWall = finalizeTexture(cbC, maxAnisotropy, 2, 2);

  // 19. Mukwano Super Duka: Stocked Retail Interior Shelving Backdrop
  const [shfC, shfCtx] = makeCanvas(256, 256);
  shfCtx.fillStyle = '#3b2c20';
  shfCtx.fillRect(0, 0, 256, 256);
  // Warm upper wall glow
  const wallGlow = shfCtx.createLinearGradient(0, 0, 0, 256);
  wallGlow.addColorStop(0, '#785636');
  wallGlow.addColorStop(0.5, '#593f28');
  wallGlow.addColorStop(1, '#2b1e15');
  shfCtx.fillStyle = wallGlow;
  shfCtx.fillRect(0, 0, 256, 256);
  const itemColors = ['#facc15', '#dc2626', '#2563eb', '#f8fafc', '#16a34a', '#ea580c', '#cbd5e1'];
  for (let sy = 26; sy < 236; sy += 44) {
    // Stocked tins, boxes & packets on shelf
    for (let sx = 10; sx < 246; sx += 16) {
      const h = 16 + ((sx * 7 + sy) % 14);
      const w = 11 + ((sx + sy) % 4);
      shfCtx.fillStyle = itemColors[(sx + sy) % itemColors.length];
      shfCtx.fillRect(sx, sy + (30 - h), w, h);
      shfCtx.fillStyle = 'rgba(255,255,255,0.28)';
      shfCtx.fillRect(sx + 2, sy + (32 - h), w - 4, 4);
    }
    // Steel shelf ledge
    shfCtx.fillStyle = '#cbd5e1';
    shfCtx.fillRect(0, sy + 30, 256, 5);
    shfCtx.fillStyle = 'rgba(0,0,0,0.45)';
    shfCtx.fillRect(0, sy + 35, 256, 4);
  }
  // Vertical shelf uprights
  shfCtx.fillStyle = '#1e293b';
  for (const ux of [4, 125, 246]) {
    shfCtx.fillRect(ux, 0, 6, 256);
  }
  const shopInteriorShelves = finalizeTexture(shfC, maxAnisotropy, 1, 1);

  // 20. Mukwano Super Duka Crown Fascia Sign (Royal blue + white frame + Red/White Oval + "More for You")
  const [mkC, mkCtx] = makeCanvas(1024, 256);
  const blueGrad = mkCtx.createLinearGradient(0, 0, 1024, 256);
  blueGrad.addColorStop(0, '#163ba3');
  blueGrad.addColorStop(0.55, '#1d4ed8');
  blueGrad.addColorStop(1, '#173ca8');
  mkCtx.fillStyle = blueGrad;
  mkCtx.fillRect(0, 0, 1024, 256);

  // Crisp inner white border trim
  mkCtx.strokeStyle = '#f8fafc';
  mkCtx.lineWidth = 8;
  mkCtx.strokeRect(8, 8, 1008, 240);

  // Red & white Mukwano oval emblem on the left
  mkCtx.fillStyle = '#dc2626';
  mkCtx.beginPath();
  mkCtx.ellipse(166, 128, 118, 72, 0, 0, Math.PI * 2);
  mkCtx.fill();
  mkCtx.strokeStyle = '#ffffff';
  mkCtx.lineWidth = 7;
  mkCtx.stroke();

  // Inner white pill highlight inside oval
  mkCtx.fillStyle = '#ffffff';
  mkCtx.beginPath();
  mkCtx.ellipse(166, 128, 96, 48, 0, 0, Math.PI * 2);
  mkCtx.fill();

  // Red smile swoosh under Mukwano wordmark
  mkCtx.strokeStyle = '#dc2626';
  mkCtx.lineWidth = 6;
  mkCtx.beginPath();
  mkCtx.arc(166, 118, 52, 0.25 * Math.PI, 0.75 * Math.PI);
  mkCtx.stroke();

  mkCtx.fillStyle = '#1e3a8a';
  mkCtx.font = 'italic 900 36px sans-serif';
  mkCtx.textAlign = 'center';
  mkCtx.fillText('Mukwano', 166, 136);

  // Main title: Mukwano Super Duka
  mkCtx.fillStyle = 'rgba(0,0,0,0.28)';
  mkCtx.font = 'italic 900 66px sans-serif';
  mkCtx.textAlign = 'left';
  mkCtx.fillText('Mukwano Super Duka', 314, 138);
  mkCtx.fillStyle = '#ffffff';
  mkCtx.fillText('Mukwano Super Duka', 310, 134);

  // Tagline: More for You (warm yellow on right)
  mkCtx.fillStyle = '#facc15';
  mkCtx.font = 'italic 800 34px sans-serif';
  mkCtx.textAlign = 'right';
  mkCtx.fillText('More for You', 964, 196);
  const signMukwanoCrown = finalizeTexture(mkC, maxAnisotropy, 1, 1);

  // 21. Mukwano Side Flank Oval Wall Plaque
  const [spC, spCtx] = makeCanvas(256, 256);
  spCtx.fillStyle = '#ffffff';
  spCtx.fillRect(0, 0, 256, 256);
  spCtx.fillStyle = '#dc2626';
  spCtx.beginPath();
  spCtx.arc(128, 128, 116, 0, Math.PI * 2);
  spCtx.fill();
  spCtx.fillStyle = '#ffffff';
  spCtx.beginPath();
  spCtx.arc(128, 128, 98, 0, Math.PI * 2);
  spCtx.fill();
  spCtx.strokeStyle = '#1d4ed8';
  spCtx.lineWidth = 8;
  spCtx.beginPath();
  spCtx.arc(128, 128, 86, 0, Math.PI * 2);
  spCtx.stroke();
  spCtx.fillStyle = '#1e3a8a';
  spCtx.font = 'italic 900 34px sans-serif';
  spCtx.textAlign = 'center';
  spCtx.fillText('Mukwano', 128, 134);
  spCtx.fillStyle = '#dc2626';
  spCtx.font = '700 16px sans-serif';
  spCtx.fillText('SUPER DUKA', 128, 162);
  const signMukwanoSidePlaque = finalizeTexture(spC, maxAnisotropy, 1, 1);

  // 22. Weathered Plaster Variants for Remaining Commercial Buildings (Cream, Mint, Terracotta)
  const makeWeatheredPlasterTex = (
    baseHex: string,
    lightRgba: string,
    darkRgba: string,
  ): THREE.CanvasTexture => {
    const [c, ctx] = makeCanvas(256, 256);
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? lightRgba : darkRgba;
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 5, 2 + Math.random() * 4);
    }
    for (let i = 0; i < 16; i++) {
      const sx = (i * 17 + 4) % 250;
      const sh = 38 + (i % 4) * 26;
      const streak = ctx.createLinearGradient(0, 0, 0, sh);
      streak.addColorStop(0, 'rgba(65, 55, 45, 0.2)');
      streak.addColorStop(1, 'rgba(65, 55, 45, 0)');
      ctx.fillStyle = streak;
      ctx.fillRect(sx, 0, 2 + (i % 3), sh);
    }
    const dust = ctx.createLinearGradient(0, 202, 0, 256);
    dust.addColorStop(0, 'rgba(138, 78, 44, 0)');
    dust.addColorStop(1, 'rgba(138, 78, 44, 0.22)');
    ctx.fillStyle = dust;
    ctx.fillRect(0, 202, 256, 54);
    return finalizeTexture(c, maxAnisotropy, 2, 2);
  };

  const plasterWeatheredCream = makeWeatheredPlasterTex(
    '#edd9b7',
    'rgba(255, 250, 240, 0.18)',
    'rgba(165, 136, 98, 0.14)',
  );
  const plasterWeatheredMint = makeWeatheredPlasterTex(
    '#b5cfc1',
    'rgba(225, 244, 234, 0.16)',
    'rgba(78, 108, 92, 0.16)',
  );
  const plasterWeatheredTerracotta = makeWeatheredPlasterTex(
    '#c87c5d',
    'rgba(235, 165, 132, 0.16)',
    'rgba(122, 56, 34, 0.18)',
  );

  // 23. Business-specific Signboards for Remaining Kireka Shops
  const signWholesaleStore = makeSignTexture(
    maxAnisotropy,
    '#14532d',
    '#facc15',
    '#fde047',
    'Kireka General Stores',
    'Wholesale · Sugar · Cooking Oil · Cold Sodas',
    '#ffffff',
    { bg: '#dc2626', text: 'DUKA', textColor: '#ffffff' },
  );

  const signPharmacy = makeSignTexture(
    maxAnisotropy,
    '#f8fafc',
    '#047857',
    '#065f46',
    'Jinja Rd Pharmacy',
    'Medicines · First Aid · Health for All',
    '#064e3b',
    { bg: '#10b981', text: '+', textColor: '#ffffff' },
  );

  const signAutoSpares = makeSignTexture(
    maxAnisotropy,
    '#1e293b',
    '#ea580c',
    '#fbbf24',
    'Kireka Auto Spares',
    'Tyres · Engine Oils · Boda & Car Parts',
    '#ffffff',
    { bg: '#ea580c', text: 'PARTS', textColor: '#ffffff' },
  );

  const signTechCrown = makeSignTexture(
    maxAnisotropy,
    '#4c1d95',
    '#a855f7',
    '#fde047',
    'Kampala Tech & Salon',
    'Smartphones · Repair · Barber & Beauty',
    '#ffffff',
  );

  // 24. Woven Reed/Bamboo Basket Texture (128x128) for Ugandan market produce baskets
  const [wbC, wbCtx] = makeCanvas(128, 128);
  wbCtx.fillStyle = '#a47543';
  wbCtx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 8) {
    for (let x = 0; x < 128; x += 16) {
      const offset = ((y / 8) % 2) * 8;
      wbCtx.fillStyle = '#c4935a';
      wbCtx.fillRect((x + offset) % 128, y + 1, 13, 6);
      wbCtx.fillStyle = '#7c5228';
      wbCtx.fillRect((x + offset + 13) % 128, y, 3, 8);
      wbCtx.fillStyle = 'rgba(56, 35, 16, 0.35)';
      wbCtx.fillRect(0, y + 7, 128, 1);
    }
  }
  const wovenBasket = finalizeTexture(wbC, maxAnisotropy, 2, 1);

  // 25. Coarse Burlap / Sisal Produce Sack Texture (128x128) with market stripe
  const [bsC, bsCtx] = makeCanvas(128, 128);
  bsCtx.fillStyle = '#b7976b';
  bsCtx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    bsCtx.fillStyle = y % 8 === 0 ? 'rgba(92, 68, 38, 0.22)' : 'rgba(225, 200, 160, 0.16)';
    bsCtx.fillRect(0, y, 128, 2);
  }
  for (let x = 0; x < 128; x += 4) {
    bsCtx.fillStyle = x % 8 === 0 ? 'rgba(84, 62, 34, 0.2)' : 'rgba(220, 195, 155, 0.14)';
    bsCtx.fillRect(x, 0, 2, 128);
  }
  // Classic East African produce sack red & green woven stripe
  bsCtx.fillStyle = 'rgba(185, 28, 28, 0.65)';
  bsCtx.fillRect(54, 0, 7, 128);
  bsCtx.fillStyle = 'rgba(21, 128, 61, 0.6)';
  bsCtx.fillRect(65, 0, 6, 128);
  const burlapSack = finalizeTexture(bsC, maxAnisotropy, 1, 1);

  // 26. Two-tone White & Blue Poly Tarpaulin Texture (128x128) matching Ugandan market canopies
  const [wtC, wtCtx] = makeCanvas(128, 128);
  wtCtx.fillStyle = '#e7e5de';
  wtCtx.fillRect(0, 0, 128, 96);
  wtCtx.fillStyle = '#3b74c4';
  wtCtx.fillRect(0, 96, 128, 32);
  // Subtle poly-weave grid + fold creases + stitched seam
  wtCtx.fillStyle = 'rgba(120, 114, 102, 0.14)';
  for (let i = 0; i < 128; i += 8) {
    wtCtx.fillRect(i, 0, 1, 128);
    wtCtx.fillRect(0, i, 128, 1);
  }
  wtCtx.fillStyle = 'rgba(30, 58, 138, 0.35)';
  wtCtx.fillRect(0, 94, 128, 4);
  for (let i = 0; i < 18; i++) {
    wtCtx.fillStyle = 'rgba(110, 96, 76, 0.16)';
    wtCtx.fillRect((i * 19) % 120, (i * 23) % 116, 12, 8);
  }
  const whiteBlueTarp = finalizeTexture(wtC, maxAnisotropy, 1, 1);

  // 27. Weathered Market Concrete Slab Texture (256x256) with expansion joints & dust patina
  const [mcC, mcCtx] = makeCanvas(256, 256);
  mcCtx.fillStyle = '#8b8781';
  mcCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    mcCtx.fillStyle = i % 2 === 0 ? 'rgba(180, 174, 165, 0.14)' : 'rgba(65, 60, 54, 0.15)';
    mcCtx.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 4, 2 + Math.random() * 4);
  }
  // Laterite red-dust foot-traffic patina
  for (let i = 0; i < 420; i++) {
    mcCtx.fillStyle = 'rgba(148, 86, 48, 0.14)';
    mcCtx.fillRect(Math.random() * 256, Math.random() * 256, 5 + Math.random() * 10, 3 + Math.random() * 7);
  }
  // Concrete slab expansion joints
  mcCtx.fillStyle = 'rgba(42, 40, 38, 0.45)';
  mcCtx.fillRect(0, 127, 256, 2);
  mcCtx.fillRect(127, 0, 2, 256);
  const marketConcreteFloor = finalizeTexture(mcC, maxAnisotropy, 4, 2);

  // 28. Woven Pink Polypropylene Produce Sack Texture (128x128) matching market hall stock
  const [mpC, mpCtx] = makeCanvas(128, 128);
  mpCtx.fillStyle = '#b9386b';
  mpCtx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    mpCtx.fillStyle = y % 8 === 0 ? 'rgba(255, 228, 240, 0.16)' : 'rgba(92, 18, 48, 0.22)';
    mpCtx.fillRect(0, y, 128, 2);
  }
  for (let x = 0; x < 128; x += 4) {
    mpCtx.fillStyle = x % 8 === 0 ? 'rgba(255, 220, 236, 0.14)' : 'rgba(84, 14, 42, 0.2)';
    mpCtx.fillRect(x, 0, 2, 128);
  }
  mpCtx.fillStyle = 'rgba(248, 250, 252, 0.55)';
  mpCtx.fillRect(0, 14, 128, 6);
  const marketPolySackPink = finalizeTexture(mpC, maxAnisotropy, 1, 1);

  // 29. Subtle Warm Deep Skin Micro-Detail Texture (128x128) for forearms, neck, head, hands
  const [skC, skCtx] = makeCanvas(128, 128);
  const skGrad = skCtx.createLinearGradient(0, 0, 0, 128);
  skGrad.addColorStop(0, '#613721');
  skGrad.addColorStop(0.5, '#59311d');
  skGrad.addColorStop(1, '#4f2a18');
  skCtx.fillStyle = skGrad;
  skCtx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 650; i++) {
    skCtx.fillStyle = i % 2 === 0 ? 'rgba(138, 86, 54, 0.08)' : 'rgba(42, 20, 10, 0.09)';
    skCtx.fillRect((i * 37) % 126, (i * 53) % 126, 2, 2);
  }
  const charSkinDetail = finalizeTexture(skC, maxAnisotropy, 1, 1);

  // 30. Tight Coiled Afro Fade Hair Texture (128x128)
  const [hcC, hcCtx] = makeCanvas(128, 128);
  hcCtx.fillStyle = '#171516';
  hcCtx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 900; i++) {
    const cx = (i * 29 + (i % 7) * 5) % 128;
    const cy = (i * 43 + (i % 5) * 3) % 128;
    hcCtx.fillStyle = i % 3 === 0 ? '#272426' : '#0d0c0d';
    hcCtx.beginPath();
    hcCtx.arc(cx, cy, 1.8 + (i % 2) * 0.7, 0, Math.PI * 2);
    hcCtx.fill();
  }
  const charHairCoils = finalizeTexture(hcC, maxAnisotropy, 2, 2);

  // 31. Olive-Charcoal Cotton Overshirt Twill Texture (256x256)
  const [osC, osCtx] = makeCanvas(256, 256);
  osCtx.fillStyle = '#4e5049';
  osCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    osCtx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(18,20,17,0.075)';
    osCtx.fillRect(0, y, 256, 1);
  }
  for (let x = 0; x < 256; x += 4) {
    osCtx.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(18,20,17,0.05)';
    osCtx.fillRect(x, 0, 1, 256);
  }
  // Subtle woven creases & hem stitching
  osCtx.strokeStyle = 'rgba(28, 30, 26, 0.35)';
  osCtx.lineWidth = 2;
  osCtx.strokeRect(4, 4, 248, 248);
  const charFabricOvershirt = finalizeTexture(osC, maxAnisotropy, 2, 2);

  // 32. Navy Ribbed Henley Cotton Jersey Texture (128x128)
  const [hnC, hnCtx] = makeCanvas(128, 128);
  hnCtx.fillStyle = '#242b3b';
  hnCtx.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 4) {
    hnCtx.fillStyle = x % 8 === 0 ? 'rgba(148, 163, 184, 0.08)' : 'rgba(10, 14, 24, 0.14)';
    hnCtx.fillRect(x, 0, 2, 128);
  }
  const charFabricHenley = finalizeTexture(hnC, maxAnisotropy, 2, 2);

  // 33. Charcoal Cargo Trouser Heavy Canvas/Denim Texture (256x256)
  const [cgC, cgCtx] = makeCanvas(256, 256);
  cgCtx.fillStyle = '#26282b';
  cgCtx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    cgCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(8,9,11,0.12)';
    cgCtx.fillRect((i * 17) % 254, (i * 31) % 254, 3, 1);
  }
  // Subtle knee & side-seam stitch accents
  cgCtx.fillStyle = 'rgba(16, 17, 19, 0.45)';
  cgCtx.fillRect(0, 126, 256, 3);
  cgCtx.fillStyle = 'rgba(148, 163, 184, 0.12)';
  cgCtx.fillRect(0, 124, 256, 1);
  const charFabricCargo = finalizeTexture(cgC, maxAnisotropy, 2, 2);

  // 34. High-Top Canvas Sneaker & Lacing Texture (256x256)
  const [snC, snCtx] = makeCanvas(256, 256);
  snCtx.fillStyle = '#1f2023';
  snCtx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    snCtx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.14)';
    snCtx.fillRect(0, y, 256, 2);
  }
  // Top-of-vamp lace tongue & crisp off-white criss-cross laces
  snCtx.fillStyle = '#161719';
  snCtx.fillRect(92, 16, 72, 210);
  snCtx.strokeStyle = '#d6d1c7';
  snCtx.lineWidth = 6;
  for (let ly = 36; ly <= 186; ly += 28) {
    snCtx.beginPath();
    snCtx.moveTo(96, ly);
    snCtx.lineTo(160, ly + 22);
    snCtx.moveTo(160, ly);
    snCtx.lineTo(96, ly + 22);
    snCtx.stroke();
    // Metal eyelets
    snCtx.fillStyle = '#9ca3af';
    snCtx.beginPath();
    snCtx.arc(94, ly, 4.5, 0, Math.PI * 2);
    snCtx.arc(162, ly, 4.5, 0, Math.PI * 2);
    snCtx.fill();
  }
  const charSneakerCanvas = finalizeTexture(snC, maxAnisotropy, 1, 1);

  return {
    lateriteSoil,
    kampalaTarmac,
    jinjaHighwayTarmac,
    paverTiles,
    blackWhiteCurb,
    concreteDrain,
    mabatiRoof,
    woodCounter,
    castIronTava,
    menuBoard,
    kitengePattern,
    kitengeSkirt,
    chapatiSurface,
    omeletteSurface,
    contactShadow,
    ugandaSignBanner,
    signHardware,
    signWholesaleDuka,
    signElectronicsSalon,
    signMobileMoney,
    signKirekaMarket,
    signHighwayKireka,
    matatuLivery,
    matatuWindshieldBanner,
    stripedUmbrella,
    skyDome,
    smokeSprite,
    plasterWeathered,
    concreteBlockWall,
    shopInteriorShelves,
    signMukwanoCrown,
    signMukwanoSidePlaque,
    plasterWeatheredCream,
    plasterWeatheredMint,
    plasterWeatheredTerracotta,
    signWholesaleStore,
    signPharmacy,
    signAutoSpares,
    signTechCrown,
    wovenBasket,
    burlapSack,
    whiteBlueTarp,
    marketConcreteFloor,
    marketPolySackPink,
    charSkinDetail,
    charHairCoils,
    charFabricOvershirt,
    charFabricHenley,
    charFabricCargo,
    charSneakerCanvas,
  };
}
