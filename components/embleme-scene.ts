import * as THREE from "three";

// Scène 3D de l’accueil : le monogramme AM en volume, au centre d’une planète
// de particules et de son anneau. Une étoile invisible tourne autour et éclaire
// à la fois le logo et le bord de la planète.

const RAYON = 1.5;
const TAU = Math.PI * 2;

// Même tracé que components/logo.tsx (repère SVG 60 × 40), recentré et retourné.
function formes() {
  const x = (v: number) => v - 30;
  const y = (v: number) => 20 - v;
  const a = new THREE.Shape();
  a.moveTo(x(0), y(40));
  a.bezierCurveTo(x(12), y(34), x(19), y(20), x(20), y(0));
  a.lineTo(x(28), y(0));
  a.lineTo(x(28), y(40));
  a.lineTo(x(19), y(40));
  a.lineTo(x(19), y(27));
  a.bezierCurveTo(x(16), y(33), x(12), y(37), x(7), y(40));

  const m = new THREE.Shape();
  m.moveTo(x(31), y(0));
  m.bezierCurveTo(x(32), y(9), x(36), y(15), x(42), y(18));
  m.bezierCurveTo(x(47), y(15), x(51), y(9), x(52), y(0));
  m.lineTo(x(60), y(0));
  m.lineTo(x(60), y(40));
  m.lineTo(x(51), y(40));
  m.lineTo(x(51), y(20));
  m.bezierCurveTo(x(49), y(24), x(46), y(27), x(42), y(29));
  m.bezierCurveTo(x(38), y(27), x(35), y(24), x(34), y(21));
  m.lineTo(x(34), y(40));
  m.lineTo(x(31), y(40));
  return [a, m];
}

const VERTEX = /* glsl */ `
  attribute vec3 depart;
  attribute vec3 graine; // x : décalage, y : taille, z : 1 pour l’anneau
  uniform float uTemps, uArrivee, uTaille;
  uniform vec3 uEtoile;
  varying float vLumiere;

  void main() {
    // Chaque particule arrive de l’espace à son propre moment.
    float t = clamp((uArrivee - graine.x * 0.45) / 0.55, 0.0, 1.0);
    t = 1.0 - pow(1.0 - t, 3.0);
    vec3 cible = position * (1.0 + 0.012 * sin(uTemps * 1.3 + graine.x * 40.0));
    vec3 p = mix(depart, cible, t);
    float tour = (1.0 - t) * 2.2;
    p.xz = mat2(cos(tour), -sin(tour), sin(tour), cos(tour)) * p.xz;

    vec4 monde = modelMatrix * vec4(p, 1.0);
    vec4 vue = viewMatrix * monde;
    vec3 normale = normalize(monde.xyz);
    float jour = dot(normale, uEtoile);
    float bord = pow(1.0 - abs(normalize((viewMatrix * vec4(normale, 0.0)).xyz).z), 2.5);

    float planete = 0.05 + bord * (0.1 + 1.3 * smoothstep(-0.25, 0.9, jour));
    float anneau = 0.16 + 0.6 * smoothstep(-0.4, 1.0, jour);
    vLumiere = mix(planete, anneau, graine.z) * (0.55 + 0.45 * sin(uTemps * (0.6 + graine.x) + graine.x * 90.0) * 0.6 + 0.2);
    vLumiere *= smoothstep(0.0, 0.25, t);

    gl_Position = projectionMatrix * vue;
    gl_PointSize = max(1.0, uTaille * graine.y / -vue.z);
  }
`;

const FRAGMENT = /* glsl */ `
  varying float vLumiere;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    gl_FragColor = vec4(vec3(0.95, 0.96, 1.0), vLumiere * smoothstep(0.5, 0.15, d));
  }
`;

function particules(nombre: number, anneau: number) {
  const total = nombre + anneau;
  const position = new Float32Array(total * 3);
  const depart = new Float32Array(total * 3);
  const graine = new Float32Array(total * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < total; i++) {
    const estAnneau = i >= nombre;
    if (estAnneau) {
      const angle = Math.random() * TAU;
      // Deux bandes séparées par un vide, comme autour de Saturne.
      const r = Math.random() < 0.7 ? 1.95 + Math.random() * 0.22 : 2.26 + Math.random() * 0.1;
      v.set(Math.cos(angle) * r, (Math.random() - 0.5) * 0.015, Math.sin(angle) * r);
    } else {
      // Répartition régulière sur la sphère (spirale de Fibonacci), un peu bruitée.
      const h = 1 - (2 * (i + 0.5)) / nombre;
      const angle = i * 2.399963 + Math.random() * 0.05;
      const c = Math.sqrt(1 - h * h);
      const halo = Math.random() < 0.08 ? 1.03 + Math.random() ** 2 * 0.22 : 1 + Math.random() * 0.012;
      v.set(Math.cos(angle) * c, h, Math.sin(angle) * c).multiplyScalar(RAYON * halo);
    }
    v.toArray(position, i * 3);
    v.randomDirection().multiplyScalar(4 + Math.random() * 5).toArray(depart, i * 3);
    graine[i * 3] = Math.random();
    graine[i * 3 + 1] = 0.6 + Math.random() ** 3 * 1.3;
    graine[i * 3 + 2] = estAnneau ? 1 : 0;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(position, 3));
  g.setAttribute("depart", new THREE.BufferAttribute(depart, 3));
  g.setAttribute("graine", new THREE.BufferAttribute(graine, 3));
  return g;
}

/** Dessine la scène dans `hote` et renvoie la fonction de nettoyage. */
export function lancerScene(hote: HTMLElement) {
  const fixe = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const petit = window.matchMedia("(max-width: 767px)").matches;

  const rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  hote.appendChild(rendu.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);

  // Le logo
  const volume = new THREE.ExtrudeGeometry(formes(), {
    depth: 9, bevelEnabled: true, bevelThickness: 0.9, bevelSize: 0.55, bevelSegments: 4, curveSegments: 28,
  });
  volume.translate(0, 0, -4.5);
  volume.scale(0.031, 0.031, 0.031);
  const matiere = new THREE.MeshStandardMaterial({ color: 0xf2f2f0, metalness: 0.25, roughness: 0.38 });
  const logo = new THREE.Mesh(volume, matiere);
  scene.add(logo);

  // La planète et son anneau
  const nuage = particules(petit ? 5000 : 10000, petit ? 1900 : 3600);
  const uniforms = {
    uTemps: { value: 0 }, uArrivee: { value: fixe ? 1 : 0 }, uTaille: { value: 1 },
    uEtoile: { value: new THREE.Vector3() },
  };
  const poussiere = new THREE.ShaderMaterial({
    uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const planete = new THREE.Points(nuage, poussiere);
  planete.frustumCulled = false;
  const axe = new THREE.Group();
  axe.rotation.set(0.3, 0, -0.32);
  axe.add(planete);
  scene.add(axe);

  // L’étoile, plus deux lumières faibles pour que le logo reste lisible
  const etoile = new THREE.DirectionalLight(0xffffff, 2.3);
  const face = new THREE.DirectionalLight(0xffffff, 1.7);
  face.position.set(0, 0.4, 5);
  scene.add(etoile, face, new THREE.AmbientLight(0xffffff, 0.3));

  const redimensionner = () => {
    const l = hote.clientWidth, h = hote.clientHeight;
    if (!l || !h) return;
    rendu.setSize(l, h);
    // Écran trop bas (clavier ouvert, paysage) : pas de logo minuscule.
    rendu.domElement.style.visibility = h < 140 ? "hidden" : "visible";
    camera.aspect = l / h;
    // La planète tient en hauteur ; l’anneau tient en largeur.
    const demi = Math.tan((camera.fov * Math.PI) / 360);
    camera.position.z = Math.max(1.95 / demi, 2.5 / (demi * camera.aspect));
    camera.updateProjectionMatrix();
    uniforms.uTaille.value = (h * rendu.getPixelRatio() * 0.0135) / demi;
    if (fixe) dessiner(6);
  };

  // Souris : le logo s’incline. Glisser : il tourne, puis revient de face.
  const vise = { x: 0, y: 0 }, incline = { x: 0, y: 0 };
  let tour = 0, vitesse = 0, prise: number | null = null;
  const bouger = (e: PointerEvent) => {
    if (prise !== null) {
      const dx = e.clientX - prise;
      prise = e.clientX;
      tour += dx * 0.012;
      vitesse = dx * 0.6;
      return;
    }
    if (e.pointerType === "touch") return;
    const r = hote.getBoundingClientRect();
    vise.x = THREE.MathUtils.clamp((e.clientX - r.left - r.width / 2) / window.innerWidth, -0.5, 0.5);
    vise.y = THREE.MathUtils.clamp((e.clientY - r.top - r.height / 2) / window.innerHeight, -0.5, 0.5);
  };
  const saisir = (e: PointerEvent) => {
    prise = e.clientX;
    vitesse = 0;
    rendu.domElement.setPointerCapture(e.pointerId);
  };
  const lacher = () => { prise = null; };

  function dessiner(t: number) {
    const angle = t * 0.32 - 2.2;
    uniforms.uEtoile.value.set(Math.sin(angle), 0.35, Math.cos(angle) * 0.75 + 0.25).normalize();
    etoile.position.copy(uniforms.uEtoile.value).multiplyScalar(5);
    uniforms.uTemps.value = t;
    planete.rotation.y = t * 0.09;

    const arrivee = fixe ? 1 : THREE.MathUtils.clamp((t - 0.5) / 1.5, 0, 1);
    const doux = 1 - (1 - arrivee) ** 4;
    logo.scale.setScalar(Math.max(0.0001, doux));
    logo.rotation.y = Math.sin(t * 0.55) * 0.42 + incline.x * 1.1 + tour - (1 - doux) * 5;
    logo.rotation.x = Math.sin(t * 0.4) * 0.07 + incline.y * 0.7;
    logo.position.y = Math.sin(t * 0.8) * 0.04;
    rendu.render(scene, camera);
  }

  let image = 0, avant = 0, temps = 0;
  const boucle = (ms: number) => {
    const dt = Math.min((ms - avant) / 1000, 0.05);
    avant = ms;
    temps += dt;
    uniforms.uArrivee.value = Math.min(1, temps / 2.6);
    incline.x += (vise.x - incline.x) * Math.min(1, dt * 5);
    incline.y += (vise.y - incline.y) * Math.min(1, dt * 5);
    if (prise === null) {
      // Ressort vers le tour complet le plus proche.
      const repos = Math.round((tour + vitesse * 0.25) / TAU) * TAU;
      vitesse += ((repos - tour) * 14 - vitesse * 3.2) * dt;
      tour += vitesse * dt;
    }
    dessiner(temps);
    image = requestAnimationFrame(boucle);
  };

  const taille = new ResizeObserver(redimensionner);
  taille.observe(hote);
  redimensionner();
  if (!fixe) {
    window.addEventListener("pointermove", bouger);
    rendu.domElement.addEventListener("pointerdown", saisir);
    window.addEventListener("pointerup", lacher);
    window.addEventListener("pointercancel", lacher);
    image = requestAnimationFrame((ms) => { avant = ms; boucle(ms); });
  }

  return () => {
    cancelAnimationFrame(image);
    taille.disconnect();
    window.removeEventListener("pointermove", bouger);
    window.removeEventListener("pointerup", lacher);
    window.removeEventListener("pointercancel", lacher);
    volume.dispose();
    matiere.dispose();
    nuage.dispose();
    poussiere.dispose();
    rendu.dispose();
    rendu.forceContextLoss();
    rendu.domElement.remove();
  };
}
