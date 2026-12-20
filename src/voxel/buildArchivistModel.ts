import * as THREE from 'three';

export interface ArchivistRig {
  root: THREE.Group;
  body: THREE.Group;
  head: THREE.Group;
  eyes: THREE.Group;
  armL: THREE.Group;
  armR: THREE.Group;
  legL: THREE.Group;
  legR: THREE.Group;
  baseY: {
    body: number;
    head: number;
    armL: number;
    armR: number;
    legL: number;
    legR: number;
  };
  applyTheme: (isDark: boolean) => void;
}

/**
 * Helper to create a crisp voxel block centered at (x, y, z)
 * with dimensions (w, h, d) in voxel units.
 */
function makeVoxelBox(
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  return mesh;
}

/**
 * Builds an original procedural 3D voxel "studio scholar" character
 * styled around the portfolio's Paper & Prussian Ink palette.
 * All parts pivot around natural anatomical joints for walking, waving, and head-look.
 */
export function buildArchivistModel(): ArchivistRig {
  const root = new THREE.Group();

  // Materials (unlit eyes stay crisp; Lambert shading gives clear voxel facets)
  const skinMat = new THREE.MeshLambertMaterial({ color: '#e6b89c' });
  const hairMat = new THREE.MeshLambertMaterial({ color: '#211f1d' });
  const coatMat = new THREE.MeshLambertMaterial({ color: '#1d3b53' }); // Prussian Ink
  const collarMat = new THREE.MeshLambertMaterial({ color: '#f2f0ec' }); // Archival Paper
  const badgeMat = new THREE.MeshLambertMaterial({ color: '#82a8c9' });
  const trouserMat = new THREE.MeshLambertMaterial({ color: '#2b2e33' });
  const shoeMat = new THREE.MeshLambertMaterial({ color: '#e3dfd7' });
  const glassesMat = new THREE.MeshLambertMaterial({ color: '#161615' });
  const eyeWhiteMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const eyePupilMat = new THREE.MeshBasicMaterial({ color: '#161615' });

  // Dimensions in voxel units (total character height ~ 21 units)
  const legHeight = 6.5;
  const torsoHeight = 7.0;
  const headSize = 7.5;

  // --- Legs (pivoted at hip y = 6.5) ---
  const legL = new THREE.Group();
  legL.position.set(-1.6, legHeight, 0);
  legL.add(makeVoxelBox(2.5, 4.8, 2.6, trouserMat, 0, -2.4, 0));
  legL.add(makeVoxelBox(2.6, 1.7, 3.3, shoeMat, 0, -5.65, 0.35));

  const legR = new THREE.Group();
  legR.position.set(1.6, legHeight, 0);
  legR.add(makeVoxelBox(2.5, 4.8, 2.6, trouserMat, 0, -2.4, 0));
  legR.add(makeVoxelBox(2.6, 1.7, 3.3, shoeMat, 0, -5.65, 0.35));

  // --- Torso (origin at hip/waist y = 6.5) ---
  const body = new THREE.Group();
  body.position.set(0, legHeight, 0);
  // Prussian Ink studio sweater/jacket
  body.add(makeVoxelBox(6.6, torsoHeight, 3.6, coatMat, 0, torsoHeight / 2, 0));
  // Archival paper collar & shirt placket
  body.add(makeVoxelBox(2.4, 1.4, 3.75, collarMat, 0, torsoHeight - 0.55, 0.05));
  // Subtle accent pocket square / notebook clip
  body.add(makeVoxelBox(1.5, 1.1, 0.3, badgeMat, 1.6, torsoHeight - 2.3, 1.85));
  // Waist belt seam
  body.add(makeVoxelBox(6.7, 0.8, 3.7, trouserMat, 0, 0.4, 0));

  // --- Arms (pivoted at shoulders y = 13.0) ---
  const shoulderY = legHeight + torsoHeight - 0.6;
  const armL = new THREE.Group();
  armL.position.set(-4.5, shoulderY, 0);
  armL.add(makeVoxelBox(2.2, 4.8, 2.4, coatMat, 0, -2.1, 0));
  armL.add(makeVoxelBox(2.0, 1.7, 2.1, skinMat, 0, -5.2, 0));

  const armR = new THREE.Group();
  armR.position.set(4.5, shoulderY, 0);
  armR.add(makeVoxelBox(2.2, 4.8, 2.4, coatMat, 0, -2.1, 0));
  armR.add(makeVoxelBox(2.0, 1.7, 2.1, skinMat, 0, -5.2, 0));

  // --- Head (pivoted at neck y = 13.5) ---
  const neckY = legHeight + torsoHeight;
  const head = new THREE.Group();
  head.position.set(0, neckY, 0);

  // Head cube
  head.add(makeVoxelBox(headSize, headSize, headSize, skinMat, 0, headSize / 2, 0));
  // Layered voxel hair crown + swept fringe + back/side blocks
  head.add(makeVoxelBox(headSize + 0.5, 2.2, headSize + 0.5, hairMat, 0, headSize + 0.3, -0.1));
  head.add(makeVoxelBox(headSize + 0.4, 3.2, 1.4, hairMat, 0, headSize - 1.5, -headSize / 2 + 0.2));
  head.add(makeVoxelBox(2.4, 1.1, 1.2, hairMat, -1.6, headSize - 0.9, headSize / 2 - 0.1));
  head.add(makeVoxelBox(1.8, 0.9, 1.1, hairMat, 1.8, headSize - 0.8, headSize / 2 - 0.1));
  // Minimal sideburns
  head.add(makeVoxelBox(0.7, 2.4, 2.0, hairMat, -headSize / 2 - 0.05, headSize - 2.1, -0.6));
  head.add(makeVoxelBox(0.7, 2.4, 2.0, hairMat, headSize / 2 + 0.05, headSize - 2.1, -0.6));

  // Thin editorial glasses bridge & frame accents (subtle, leaves eyes clearly visible)
  const glassesY = 3.5;
  const glassesZ = headSize / 2 + 0.18;
  head.add(makeVoxelBox(1.1, 0.45, 0.25, glassesMat, 0, glassesY + 0.15, glassesZ));
  head.add(makeVoxelBox(0.45, 0.45, 2.2, glassesMat, -headSize / 2 - 0.05, glassesY + 0.15, 2.1));
  head.add(makeVoxelBox(0.45, 0.45, 2.2, glassesMat, headSize / 2 + 0.05, glassesY + 0.15, 2.1));

  // --- Independent Eyes Group (moves separately from head rotation + blinks) ---
  const eyes = new THREE.Group();
  eyes.position.set(0, 3.45, headSize / 2 + 0.14);

  // Crisp sclera backdrop + dark pupils
  eyes.add(makeVoxelBox(1.7, 1.4, 0.18, eyeWhiteMat, -1.7, 0, -0.04));
  eyes.add(makeVoxelBox(1.7, 1.4, 0.18, eyeWhiteMat, 1.7, 0, -0.04));
  eyes.add(makeVoxelBox(0.95, 1.15, 0.22, eyePupilMat, -1.65, -0.05, 0.04));
  eyes.add(makeVoxelBox(0.95, 1.15, 0.22, eyePupilMat, 1.65, -0.05, 0.04));

  head.add(eyes);

  root.add(legL, legR, body, armL, armR, head);

  const applyTheme = (isDark: boolean) => {
    coatMat.color.set(isDark ? '#2b5373' : '#1d3b53');
    badgeMat.color.set(isDark ? '#a1c1dc' : '#82a8c9');
    shoeMat.color.set(isDark ? '#d8d4cb' : '#e3dfd7');
  };

  return {
    root,
    body,
    head,
    eyes,
    armL,
    armR,
    legL,
    legR,
    baseY: {
      body: body.position.y,
      head: head.position.y,
      armL: armL.position.y,
      armR: armR.position.y,
      legL: legL.position.y,
      legR: legR.position.y,
    },
    applyTheme,
  };
}
