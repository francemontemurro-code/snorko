/* Il mondo 3D: aeroplanini, isole innevate, nuvole, cielo che cambia dall'alba alla notte. */
const Scena = (() => {
  const COL = ["#f2452f", "#1f8fe8", "#ffb81f", "#25b06a", "#9a55e0", "#ff7ab0"];
  const ANIMALI = ["orso", "coniglio", "gatto", "pinguino", "rana", "panda"];
  const PELO = { orso:"#a9683a", coniglio:"#f7efe6", gatto:"#f59a3c", pinguino:"#2b3a5e", rana:"#62c04a", panda:"#ffffff" };
  // cielo alto, orizzonte, luce, ombra, intensità, stelle
  const FASI = [
    ["#3f8fe0", "#ffd3b0", "#ffe2bd", "#8fb4ea", 2.6, 0],
    ["#1b86e6", "#bfeaff", "#fff6df", "#8cc4f2", 2.9, 0],
    ["#5a4fb8", "#ffa56b", "#ffc48a", "#8f7fd6", 2.6, .15],
    ["#0b1446", "#3f4fa8", "#b9c8ff", "#5a63c4", 1.7, 1]
  ];
  // la stessa rotta, ma con i toni sobri del turno degli adulti
  const SERI = [["#2b4a62", "#dcb697"], ["#2f5a78", "#cbd5d6"], ["#27304d", "#cf8259"], ["#060c1a", "#2a3a54"]];
  let serio = 0, serioV = 0, arco, faccine = [];
  let T, ren, scena, cam, ok = false, cielo, sole, emi, stelle, aurora, neve, nuvole, disco, luna;
  let aerei = [], isole = [], monti = [], palloni = [], coriandoli, cor = [];
  let fase = .1, faseV = .1, attivo = 0, vel = 1, spinta = 0, coperto = 0, copertoV = 0, lato = 0, latoV = 0, giro = false, fine = false, t = 0, scossa = 0;
  const box = {}, dummy = {}, avatar = {};
  const calmo = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const R = (a, b) => a + Math.random() * (b - a);

  const mat = (c, o = {}) => new T.MeshStandardMaterial({ color:c, roughness:.55, metalness:0, ...o });
  const mesh = (g, m, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => { const k = new T.Mesh(g, m); k.position.set(x, y, z); k.scale.set(sx, sy, sz); return k };

  function testa(tipo) {
    const g = new T.Group(), S = new T.SphereGeometry(1, 24, 18), pelo = mat(PELO[tipo], { roughness:.8 }), nero = mat("#1a1d2b", { roughness:.25 }), bianco = mat("#ffffff"), rosa = mat("#ff9db0");
    g.add(mesh(S, pelo, 0, 0, 0, .5, .46, .47));
    const due = (f) => [-1, 1].forEach(s => g.add(f(s)));
    if (tipo == "orso" || tipo == "panda") {
      const o = tipo == "panda" ? nero : pelo;
      due(s => mesh(S, o, .33 * s, .38, 0, .17, .17, .1)); if (tipo == "orso") due(s => mesh(S, rosa, .33 * s, .38, .07, .09, .09, .06));
      g.add(mesh(S, tipo == "orso" ? mat("#e9c39b") : bianco, 0, -.12, .39, .2, .15, .14)); g.add(mesh(S, nero, 0, -.05, .53, .07, .05, .04));
      if (tipo == "panda") due(s => mesh(S, nero, .2 * s, .07, .37, .13, .15, .09));
    }
    if (tipo == "coniglio") { due(s => { const e = mesh(S, pelo, .19 * s, .75, -.03, .11, .42, .08); e.rotation.z = -.14 * s; return e }); due(s => { const e = mesh(S, rosa, .19 * s, .75, .04, .06, .32, .04); e.rotation.z = -.14 * s; return e }); g.add(mesh(S, rosa, 0, -.04, .47, .06, .045, .04)); g.add(mesh(new T.BoxGeometry(.13, .13, .03), bianco, 0, -.21, .45)) }
    if (tipo == "gatto") { const C = new T.ConeGeometry(.17, .32, 4); due(s => { const e = mesh(C, pelo, .29 * s, .46, 0, 1, 1, .6); e.rotation.z = -.3 * s; return e }); g.add(mesh(S, bianco, 0, -.13, .38, .19, .12, .12)); g.add(mesh(S, rosa, 0, -.05, .49, .05, .04, .03)) }
    if (tipo == "pinguino") { due(s => mesh(S, bianco, .16 * s, -.01, .2, .22, .29, .28)); const b = mesh(new T.ConeGeometry(.12, .26, 12), mat("#ffa41c"), 0, -.09, .54); b.rotation.x = Math.PI / 2; g.add(b) }
    if (tipo == "rana") { due(s => mesh(S, pelo, .25 * s, .4, .12, .18)); due(s => mesh(S, bianco, .25 * s, .43, .21, .13)); due(s => mesh(S, nero, .25 * s, .44, .32, .065)); const b = mesh(new T.TorusGeometry(.22, .025, 8, 20, Math.PI), nero, 0, -.05, .43); b.rotation.z = Math.PI; g.add(b) }
    else { due(s => mesh(S, nero, .19 * s, .08, .44, .068, .085, .05)); due(s => mesh(S, bianco, .19 * s + .022, .115, .485, .024)) }
    if (tipo != "panda") due(s => mesh(S, rosa, .34 * s, -.1, .32, .08, .05, .05));
    return g;
  }
  function casco() {
    const g = new T.Group(), cuoio = mat("#6b4427", { roughness:.7 }), ott = mat("#c99a5b", { metalness:.6, roughness:.3 }), v = mat("#9fc4cf", { roughness:.05, metalness:.3 });
    g.add(mesh(new T.SphereGeometry(.535, 24, 12, 0, Math.PI * 2, 0, Math.PI * .4), cuoio, 0, .03, -.03));
    [-1, 1].forEach(s => { const r = mesh(new T.TorusGeometry(.12, .035, 8, 20), ott, .15 * s, .33, .4); r.rotation.x = -.55; g.add(r); const l = mesh(new T.CircleGeometry(.12, 20), v, .15 * s, .335, .41); l.rotation.x = -.55; g.add(l) }); return g;
  }
  function cappello() {
    const g = new T.Group(), rosso = mat("#e2231f", { roughness:.8 }), bianco = mat("#fff", { roughness:.95 });
    g.add(mesh(new T.TorusGeometry(.33, .1, 10, 24), bianco)); g.children[0].rotation.x = Math.PI / 2;
    g.add(mesh(new T.ConeGeometry(.33, .55, 18), rosso, 0, .27, 0)); const p = mesh(new T.SphereGeometry(.11, 12, 10), bianco, 0, .58, 0); g.add(p);
    return g;
  }
  function aereo(colore, tipo, ser) {
    const g = new T.Group(), c = ser ? mat(new T.Color(colore).lerp(new T.Color("#101c28"), .5), { roughness:.3, metalness:.35 }) : mat(colore, { roughness:.32 }), bianco = mat("#fffaf0", { roughness:.35 }), scuro = mat("#26304f"), metallo = mat("#dfe6f2", { metalness:.5, roughness:.25 });
    // fusoliera: profilo tornito, muso verso +x
    const P = [[0, -1.75], [.13, -1.72], [.24, -1.45], [.42, -.8], [.58, 0], [.62, .55], [.56, 1.0], [.42, 1.28], [0, 1.34]].map(p => new T.Vector2(...p));
    const curva = new T.SplineCurve(P).getPoints(40).map(p => new T.Vector2(Math.max(0, p.x), p.y));
    const corpo = mesh(new T.LatheGeometry(curva, 36), c); corpo.rotation.z = -Math.PI / 2; g.add(corpo);
    const fascia = mesh(new T.CylinderGeometry(.632, .625, .2, 36, 1, true), bianco, .5); fascia.rotation.z = -Math.PI / 2; g.add(fascia);
    const muso = mesh(new T.SphereGeometry(.24, 20, 14), mat("#ffc933", { roughness:.3 }), 1.36, 0, 0, 1.1, 1, 1); g.add(muso);
    const ala = (l, w, s) => { const h = new T.Shape(); h.moveTo(-w / 2, 0); h.lineTo(-w * .36, l * .86); h.quadraticCurveTo(-w * .3, l, 0, l); h.quadraticCurveTo(w * .34, l, w * .36, l * .84); h.lineTo(w / 2, 0); h.lineTo(w / 2, -l * 0); return new T.ExtrudeGeometry(h, { depth:s, bevelEnabled:true, bevelThickness:.045, bevelSize:.045, bevelSegments:4, curveSegments:12 }) };
    [-1, 1].forEach(s => {
      const a = mesh(ala(1.95, 1.0, .06), c, .3, -.12, .3 * s); a.rotation.x = s * Math.PI / 2 - s * .1; if (s < 0) a.position.y += .06; g.add(a);
      const punta = mesh(new T.SphereGeometry(.12, 14, 10), bianco, .3, s < 0 ? .13 : .07, 2.25 * s, 1.9, .8, 1); g.add(punta);
      const co = mesh(ala(.8, .5, .04), c, -1.4, .05, .1 * s); co.rotation.x = s * Math.PI / 2; g.add(co);
      const occhio = mesh(new T.CircleGeometry(.1, 20), scuro, -.55, .06, .5 * s); occhio.rotation.y = s > 0 ? -.23 : Math.PI + .23; g.add(occhio);
    });
    const coda = mesh(ala(.85, .62, .06), c, -1.42, .12, -.03); g.add(coda);
    const banda = mesh(new T.BoxGeometry(.34, .16, .16), bianco, -1.42, .72, 0); g.add(banda);
    const bordo = mesh(new T.TorusGeometry(.4, .07, 10, 28), scuro, 0, .55, 0, 1.12, .95, 1); bordo.rotation.x = Math.PI / 2; g.add(bordo);
    const vetro = mesh(new T.SphereGeometry(.42, 20, 12, 0, Math.PI, 0, Math.PI / 2), new T.MeshStandardMaterial({ color:"#bfeaff", transparent:true, opacity:.42, roughness:.05, side:2 }), .33, .56, 0, .5, .8, 1); vetro.rotation.y = Math.PI / 2; g.add(vetro);
    const pil = testa(tipo); pil.position.set(-.05, .98, 0); pil.rotation.y = 1.0; pil.scale.setScalar(1.02); g.add(pil);
    if (ser) { const k = casco(tipo); k.position.copy(pil.position); k.rotation.copy(pil.rotation); g.add(k) } else if (tipo != "coniglio" && tipo != "rana") { const h = cappello(); h.position.set(-.12, 1.36, 0); h.rotation.z = .22; g.add(h) }
    const sciarpa = mesh(new T.TorusGeometry(.3, .1, 10, 20), mat(ser ? "#e9dfc9" : "#ffc933", { roughness:.9 }), -.05, .62, 0); sciarpa.rotation.x = Math.PI / 2; g.add(sciarpa);
    const elica = new T.Group(); [0, 1, 2].forEach(i => { const p = mesh(new T.SphereGeometry(1, 12, 8), metallo, 0, 0, 0, .035, .42, .09); const q = new T.Group(); p.position.y = .45; q.add(p); q.rotation.x = i * Math.PI * 2 / 3; elica.add(q) });
    elica.add((() => { const d = mesh(new T.CircleGeometry(.88, 28), new T.MeshBasicMaterial({ color:"#fff", transparent:true, opacity:.16, side:2, depthWrite:false })); d.rotation.y = Math.PI / 2; return d })());
    elica.position.x = 1.5; g.add(elica);
    [-1, 1].forEach(s => { const r = mesh(new T.CylinderGeometry(.2, .2, .13, 18), scuro, .55, -.86, .42 * s); r.rotation.x = Math.PI / 2; g.add(r); const m = mesh(new T.CylinderGeometry(.09, .09, .15, 12), bianco, .55, -.86, .42 * s); m.rotation.x = Math.PI / 2; g.add(m); const z = mesh(new T.BoxGeometry(.09, .5, .07), metallo, .55, -.62, .36 * s); g.add(z) });
    const fuori = new T.Group(); fuori.add(g);
    const palle = ["#ff4b3a", "#ffd23d", "#3fb6ff"].map((k, i) => { const q = new T.Group(); q.add(mesh(new T.SphereGeometry(.3, 18, 14), mat(k, { roughness:.25 }), 0, 1.15 + (i == 1 ? .28 : 0), 0, 1, 1.18, 1)); q.add(mesh(new T.CylinderGeometry(.012, .012, 1, 4), bianco, 0, .5, 0)); q.position.set(-1.75, .7, 0); q.rotation.z = .55 - i * .42; q.visible = false; fuori.add(q); return q });
    return Object.assign(fuori, { palle, modello:g, elica, x:0, tx:0, capriola:0, tremo:0 });
  }

  function albero(luci) {
    const g = new T.Group(); g.add(mesh(box.tronco, box.mTronco, 0, .25, 0));
    [[.95, 1.1, .85], [.75, .95, 1.4], [.5, .8, 1.95]].forEach(([r, h, y], i) => { g.add(mesh(box.cono, box.mVerde, 0, y, 0, r, h, r)); g.add(mesh(box.cono, box.mNeve, 0, y + h * .27, 0, r * .62, h * .5, r * .62)) });
    if (luci) { for (let i = 0; i < 16; i++) { const y = .6 + i * .1, r = .92 - i * .05, a = i * 2.2; g.add(mesh(box.palla, box.mLuci[i % 4], Math.cos(a) * r, y, Math.sin(a) * r, .09)) } g.add(mesh(box.stella, box.mStella, 0, 2.55, 0, .3)) }
    return g;
  }
  function casa() {
    const g = new T.Group(), m = mat(["#f7d9a6", "#f3a183", "#9fd0ea", "#f4eadb"][Math.floor(R(0, 4))]);
    g.add(mesh(box.cubo, m, 0, .5, 0, 1.3, 1, 1)); const t1 = mesh(box.tetto, box.mNeve, 0, 1.28, 0, 1.08, .75, .95); t1.rotation.y = Math.PI / 4; g.add(t1);
    g.add(mesh(box.cubo, box.mTronco, .4, 1.5, 0, .2, .6, .2)); g.add(mesh(box.cubo, box.mPorta, 0, .3, .51, .26, .56, .04));
    [-.42, .42].forEach(x => g.add(mesh(box.cubo, box.mFin, x, .55, .51, .24, .28, .04))); return g;
  }
  function isola(tipo) {
    const g = new T.Group(), r = R(3.2, 4.4);
    const roccia = new T.ConeGeometry(r, r * 1.25, 9, 3), p = roccia.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y < r * .6) { p.setX(i, p.getX(i) * R(.82, 1.12)); p.setZ(i, p.getZ(i) * R(.82, 1.12)) } } roccia.computeVertexNormals();
    const a = mesh(roccia, box.mRoccia, 0, -r * .62, 0); a.rotation.x = Math.PI; g.add(a);
    g.add(mesh(box.cupola, box.mNeve, 0, -.12, 0, r * 1.02, .62, r * 1.02));
    if (tipo == 0) { g.add(Object.assign(albero(1), {})); g.children.at(-1).scale.setScalar(1.75); [[-2, 1, .7], [2, .8, .8]].forEach(([x, z, s]) => { const c = casa(); c.position.set(x, .3, z); c.scale.setScalar(s * 1.25); c.rotation.y = -x * .12; g.add(c) }) }
    if (tipo == 1) for (let i = 0; i < 7; i++) { const c = albero(); const an = i * .9, d = i ? R(1.2, r * .75) : 0; c.position.set(Math.cos(an) * d, .25, Math.sin(an) * d); c.scale.setScalar(R(.7, 1.25)); g.add(c) }
    if (tipo == 2) { const m = new T.Mesh(box.monte, box.mRoccia); m.scale.set(2.4, 4.2, 2.4); m.position.y = 1.9; g.add(m); const n = new T.Mesh(box.monte, box.mNeve); n.scale.set(1.25, 2.0, 1.25); n.position.y = 3.25; g.add(n); [[-2.3, 1.2], [2.2, 1.4], [1.2, 2.4]].forEach(([x, z]) => { const c = albero(); c.position.set(x, .2, z); c.scale.setScalar(.75); g.add(c) }) }
    if (tipo == 3) { [[-1.7, .3], [0, -.6], [1.7, .4], [.2, 1.6]].forEach(([x, z]) => { const c = casa(); c.position.set(x, .3, z); c.scale.setScalar(R(.95, 1.25)); c.rotation.y = R(-.4, .4); g.add(c) }); const c = albero(1); c.position.set(-1.2, .3, 1.9); c.scale.setScalar(.7); g.add(c) }
    if (tipo == 4) { // pupazzo di neve gigante
      const S = box.palla; g.add(mesh(S, box.mNeve, 0, 1.2, 0, 1.3), mesh(S, box.mNeve, 0, 2.9, 0, .95), mesh(S, box.mNeve, 0, 4.2, 0, .68)); const n = mesh(box.cono, mat("#ff8a1f"), 0, 4.2, .95, .13, .7, .13); n.rotation.x = Math.PI / 2; g.add(n);
      [-1, 1].forEach(s => g.add(mesh(S, box.mPorta, .23 * s, 4.38, .6, .08))); [0, 1, 2].forEach(i => g.add(mesh(S, box.mPorta, 0, 2.5 + i * .35, .92 - Math.abs(i - 1) * .04, .09)));
      const h = cappello(); h.scale.setScalar(1.9); h.position.set(0, 4.72, 0); g.add(h); const sc = mesh(new T.TorusGeometry(.7, .17, 10, 24), mat("#e2231f", { roughness:.9 }), 0, 3.62, 0); sc.rotation.x = Math.PI / 2; g.add(sc) }
    return g;
  }
  function pallone(c1, c2) {
    const g = new T.Group();
    for (let i = 0; i < 8; i++) g.add(mesh(new T.SphereGeometry(1.5, 6, 18, i * Math.PI / 4, Math.PI / 4), mat(i % 2 ? c1 : c2, { roughness:.6 }), 0, 0, 0, 1, 1.15, 1));
    g.add(mesh(new T.CylinderGeometry(.75, .35, .8, 16, 1, true), mat(c1, { side:2 }), 0, -1.72, 0)); g.add(mesh(new T.BoxGeometry(.6, .45, .6), mat("#9a6236"), 0, -2.75, 0));
    [[-1, -1], [1, 1], [-1, 1], [1, -1]].forEach(([a, b]) => g.add(mesh(new T.CylinderGeometry(.02, .02, .6, 4), box.mTronco, a * .27, -2.3, b * .27))); return g;
  }

  function avvia(canvas) {
    T = window.THREE; if (!T) return false;
    try { ren = new T.WebGLRenderer({ canvas, antialias:true, alpha:false, powerPreference:"high-performance" }) } catch (e) { return false }
    ren.outputColorSpace = T.SRGBColorSpace; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05;
    dummy.o = new T.Object3D(); dummy.c = new T.Color(); dummy.k = new T.Color();
    // ritratti dei piloti, su una tela trasparente usa e getta
    { const tela = document.createElement("canvas"), ren = new T.WebGLRenderer({ canvas:tela, antialias:true, alpha:true, preserveDrawingBuffer:true }); ren.toneMapping = T.ACESFilmicToneMapping; const s = new T.Scene(), c = new T.PerspectiveCamera(30, 1, .1, 20); c.position.set(0, .16, 3.5); s.add(new T.HemisphereLight("#fff", "#c9b8e8", 2.2)); const d = new T.DirectionalLight("#fff", 2.4); d.position.set(-2, 3, 4); s.add(d); ren.setPixelRatio(1); ren.setSize(180, 180, false); ren.setClearColor(0, 0);
      [0, 1].forEach(z => ANIMALI.forEach(a => { const g = testa(a); if (z) g.add(casco()); g.position.y = a == "coniglio" ? -.3 : -.02; if (a == "coniglio") g.scale.setScalar(.82); g.rotation.y = -.22; s.add(g); ren.render(s, c); avatar[a + (z ? "g" : "")] = tela.toDataURL(); s.remove(g) })); ren.dispose(); ren.forceContextLoss() }
    scena = new T.Scene(); scena.fog = new T.Fog("#fff", 30, 115); cam = new T.PerspectiveCamera(36, 1, .5, 400);
    Object.assign(box, { tronco:new T.CylinderGeometry(.14, .18, .5, 8), cono:new T.ConeGeometry(1, 1, 12), palla:new T.SphereGeometry(1, 20, 14), cupola:new T.SphereGeometry(1, 28, 14), stella:new T.OctahedronGeometry(1), cubo:new T.BoxGeometry(1, 1, 1), tetto:new T.ConeGeometry(1, 1, 4), monte:new T.ConeGeometry(1, 1, 7, 1),
      mTronco:mat("#7a4a2c"), mVerde:mat("#1f8a5b", { roughness:.8 }), mNeve:mat("#ffffff", { roughness:.75, emissive:"#dfe9ff", emissiveIntensity:.3 }), mRoccia:mat("#8d7bb0", { flatShading:true, roughness:.95 }), mPorta:mat("#3b2a3f"), mFin:mat("#ffd76a", { emissive:"#ffb52e", emissiveIntensity:.8 }), mStella:mat("#ffd83d", { emissive:"#ffc400", emissiveIntensity:1.6 }),
      mLuci:["#ff4b3a", "#ffd23d", "#4cc3ff", "#ff7ad0"].map(c => mat(c, { emissive:c, emissiveIntensity:1 })) });
    emi = new T.HemisphereLight("#fff", "#88a", 1.6); sole = new T.DirectionalLight("#fff", 3); sole.position.set(-7, 9, 9); scena.add(emi, sole);
    cielo = new T.Mesh(new T.SphereGeometry(260, 24, 24), new T.ShaderMaterial({ side:1, depthWrite:false, fog:false, uniforms:{ a:{ value:new T.Color() }, b:{ value:new T.Color() } }, vertexShader:"varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader:"uniform vec3 a,b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.03,.42,h)),1.);\n#include <colorspace_fragment>\n}" })); scena.add(cielo);
    const alone = (c1, c2) => { const k = document.createElement("canvas"); k.width = k.height = 256; const x = k.getContext("2d"), q = x.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, c1); q.addColorStop(.22, c1); q.addColorStop(.26, c2); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(0, 0, 256, 256); return new T.Sprite(new T.SpriteMaterial({ map:new T.CanvasTexture(k), transparent:true, depthWrite:false, fog:false, toneMapped:false })) };
    disco = alone("rgba(255,250,224,1)", "rgba(255,226,150,.5)"); disco.scale.setScalar(75); scena.add(disco); luna = alone("rgba(248,246,255,1)", "rgba(190,205,255,.35)"); luna.scale.setScalar(60); scena.add(luna);
    { const p = []; for (let i = 0; i < 420; i++) { const a = R(-1.5, 1.5), h = R(.05, 1.1); p.push(Math.sin(a) * 210, Math.sin(h) * 190, -Math.cos(a) * 210) } const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); stelle = new T.Points(g, new T.PointsMaterial({ color:"#fff", size:2.6, sizeAttenuation:false, transparent:true, fog:false, depthWrite:false })); scena.add(stelle) }
    aurora = new T.Mesh(new T.PlaneGeometry(260, 60, 60, 1), new T.ShaderMaterial({ transparent:true, depthWrite:false, side:2, blending:T.AdditiveBlending, uniforms:{ t:{ value:0 }, k:{ value:0 } }, vertexShader:"uniform float t;varying vec2 u;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*.05+t*.4)*9.;p.y+=sin(p.x*.035+t*.3)*8.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}", fragmentShader:"uniform float t,k;varying vec2 u;void main(){float s=.6+.4*sin(u.x*60.+sin(u.x*17.+t)*3.);float f=smoothstep(0.,.18,u.y)*pow(1.-u.y,1.6)*smoothstep(0.,.15,u.x)*smoothstep(1.,.85,u.x);gl_FragColor=vec4(mix(vec3(.15,.95,.6),vec3(.55,.3,1.),u.y)*f*s*k,1.);}" })); aurora.position.set(0, 52, -170); scena.add(aurora);
    arco = new T.Group(); ["#ff5a4d", "#ff9d3c", "#ffe14d", "#58cf6b", "#4aa8ff", "#a26bf0"].forEach((c, i) => arco.add(new T.Mesh(new T.TorusGeometry(34 - i * 1.7, .87, 8, 60, Math.PI), new T.MeshBasicMaterial({ color:c, transparent:true, opacity:.72, fog:false, depthWrite:false })))); arco.position.set(-6, -14, -68); scena.add(arco);
    // monti lontani
    [[-105, 26, "#a99fd6"], [-72, 15, "#8e86c6"]].forEach(([z, h, c]) => { const m = mat(c, { flatShading:true, roughness:1 }); for (let i = 0; i < 11; i++) { const g = new T.Group(), H = h * R(.65, 1.2), W = H * R(.75, 1); const a = new T.Mesh(box.monte, m); a.scale.set(W, H, W * .6); const b = new T.Mesh(box.monte, box.mNeve); b.scale.set(W * .43, H * .43, W * .27); b.position.y = H * .295; g.add(a, b); g.rotation.y = 0; g.position.set(-130 + i * 26 + R(-6, 6), -15 + H / 2, z); g.v = z < -90 ? .8 : 1.6; g.w = 286; scena.add(g); monti.push(g) } });
    // mare di nuvole
    { const n = 190; nuvole = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), box.mNuv = mat("#ffffff", { roughness:1, emissive:"#ffffff", emissiveIntensity:.3 }), n); nuvole.d = []; for (let i = 0; i < n; i++) { const z = -62 + 74 * Math.sqrt(i / n); nuvole.d.push([R(-60, 60), -10.5 + R(-1.2, .9) + (z > 2 ? -2.2 : 0), z, R(2.6, 5.4), R(0, 6)]) } nuvole.frustumCulled = false; scena.add(nuvole) }
    for (let i = 0; i < 9; i++) { const g = new T.Group(); for (let j = 0; j < 5; j++) g.add(mesh(box.palla, box.mNuv, (j - 2) * .95, R(-.15, .25), R(-.3, .3), [.7, 1.05, 1.35, 1, .65][j], [.6, .9, 1.1, .85, .55][j])); { const f = new T.Group(); [-1, 1].forEach(s => { f.add(mesh(box.palla, box.mPorta, .34 * s, .22, 1.3, .1, .15, .06)); f.add(mesh(box.palla, box.mGuance || (box.mGuance = mat("#ff9db0")), .66 * s, -.05, 1.2, .16, .1, .05)) }); const b = mesh(new T.TorusGeometry(.2, .045, 8, 18, Math.PI), box.mPorta, 0, .02, 1.33); b.rotation.z = Math.PI; f.add(b); g.add(f); faccine.push(f) } g.position.set(-52 + i * 13, R(1, 11), R(-42, -16)); g.scale.setScalar(R(.9, 1.7)); g.v = 4 + g.position.z * .04; g.w = 117; scena.add(g); isole.push(g) }
    [0, 2, 1, 3, 4, 2, 1].forEach((k, i) => { const g = isola(k); g.position.set(-46 + i * 15, [-4.4, -6.5, -4.8, -6, -5.2, -6.5, -5][i], [-13, -27, -17, -25, -14, -30, -21][i]); g.v = 3.4; g.w = 105; g.b = i; scena.add(g); isole.push(g) });
    [["#f2452f", "#fff4dc"], ["#1f8fe8", "#ffd23d"], ["#9a55e0", "#ff9ec4"]].forEach((c, i) => { const g = pallone(...c); g.position.set(-30 + i * 32, 4 + i * 1.5, -22 - i * 5); g.v = 2.6; g.w = 96; g.b = i * 2; g.gioco = 1; g.scale.setScalar(1.15); scena.add(g); isole.push(g) });
    { const p = []; for (let i = 0; i < 260; i++) p.push(R(-22, 22), R(-10, 14), R(-26, 7)); const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); const k = document.createElement("canvas"); k.width = k.height = 32; const x = k.getContext("2d"); x.fillStyle = "#fff"; x.beginPath(); x.arc(16, 16, 14, 0, 7); x.fill(); neve = new T.Points(g, new T.PointsMaterial({ map:new T.CanvasTexture(k), size:.17, transparent:true, opacity:.9, depthWrite:false })); scena.add(neve) }
    { const n = 240; coriandoli = new T.InstancedMesh(new T.OctahedronGeometry(.13), new T.MeshStandardMaterial({ roughness:.4, emissive:"#fff", emissiveIntensity:.12 }), n); for (let i = 0; i < n; i++) { cor.push({ v:0, p:[0, -99, 0], s:[0, 0, 0] }); coriandoli.setColorAt(i, dummy.c.set(COL[i % 6])) } coriandoli.frustumCulled = false; scena.add(coriandoli) }
    ok = true; squadra([{ colore:0, animale:"orso" }]); misura(); addEventListener("resize", misura); requestAnimationFrame(ciclo); return true;
  }
  let W = 1, H = 1;
  function misura() { if (!ok) return; W = innerWidth; H = innerHeight; ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix() }

  function squadra(l) { if (!ok) return; aerei.forEach(a => scena.remove(a)); aerei = l.map((g, i) => { const a = aereo(COL[g.colore], g.animale, g.tipo == "grandi"); a.v3 = g.vite; a.corsia = i; scena.add(a); return a }); attivo = 0 }
  function punti(l) { const m = l[attivo] || 0; aerei.forEach((a, i) => { a.p = l[i] || 0 }) }
  function scoppio(a, n, forza) { for (let i = 0, k = 0; i < cor.length && k < n; i++) if (cor[i].v <= 0) { k++; const c = cor[i], q = R(0, 6.28), w = R(-1, 1); c.v = R(1, 1.9); c.p = [a.position.x, a.position.y + .4, a.position.z]; c.s = [Math.cos(q) * forza * R(.4, 1), forza * R(.2, 1.1), w * forza] } }
  const ora = () => performance.now() / 1000; let prima = 0;

  function passo(dt) {
    t += dt; spinta = Math.max(0, spinta - dt * .8); scossa = Math.max(0, scossa - dt * 1.6);
    fase += (faseV - fase) * Math.min(1, dt * .7); coperto += (copertoV - coperto) * Math.min(1, dt * 5); lato += (latoV - lato) * Math.min(1, dt * 5);
    const v = (calmo ? .35 : 1) * (1 + spinta * 4) * vel;
    // colori del cielo
    const f = Math.max(0, Math.min(2.999, fase * 3)), i = Math.floor(f), k = f - i, A = FASI[i], B = FASI[i + 1], mix = (n, o) => o.set(A[n]).lerp(dummy.c.set(B[n]), k), num = n => A[n] + (B[n] - A[n]) * k;
    mix(0, cielo.material.uniforms.a.value); mix(1, cielo.material.uniforms.b.value); mix(1, scena.fog.color);
    serio += (serioV - serio) * Math.min(1, dt * 2.2); { const s = serio * .92, q = (n, o) => { dummy.k.set(SERI[i][n]).lerp(dummy.c.set(SERI[i + 1][n]), k); o.lerp(dummy.k, s) }; q(0, cielo.material.uniforms.a.value); q(1, cielo.material.uniforms.b.value); q(1, scena.fog.color) }
    arco.children.forEach(m => m.material.opacity = .72 * Math.max(0, 1 - serio * 1.6)); arco.visible = serio < .6; const fs = Math.max(.001, 1 - serio); faccine.forEach(m => m.scale.setScalar(fs)); mix(2, sole.color); mix(3, emi.groundColor); mix(2, emi.color).lerp(dummy.c.set("#ffffff"), .5); sole.intensity = num(4) * (1 - serio * .22); emi.intensity = num(4) * .56;
    const no = num(5); box.mNeve.emissiveIntensity = box.mNuv.emissiveIntensity = .34 - no * .28; box.mNuv.emissive.copy(scena.fog.color).lerp(dummy.c.set("#ffffff"), .45); stelle.material.opacity = no; stelle.visible = no > .02; aurora.visible = no > .3; aurora.material.uniforms.k.value = Math.max(0, no - .3) * .9; aurora.material.uniforms.t.value = t; box.mFin.emissiveIntensity = .5 + no * 2.2; box.mLuci.forEach((m, j) => m.emissiveIntensity = .5 + (Math.sin(t * 3 + j * 1.6) + 1) * (.4 + no)); 
    disco.position.set(-34 + fase * 40, 46 - Math.pow(Math.abs(fase - .33) * 1.6, 1.5) * 66, -190); disco.visible = fase < .97; luna.position.set(34, 24 + no * 28, -188); luna.material.opacity = no;
    // scorrimento
    [...isole, ...monti].forEach(g => { g.position.x -= g.v * v * dt; if (g.position.x < -g.w / 2) g.position.x += g.w; if (g.gioco) g.scale.setScalar(1.15 * Math.max(.001, 1 - serio)); if (g.b != null) { if (g.y0 == null) g.y0 = g.position.y; g.position.y = g.y0 + Math.sin(t * .7 + g.b) * .3 } });
    nuvole.d.forEach((d, j) => { d[0] -= 3.6 * v * dt; if (d[0] < -60) d[0] += 120; const s = d[3] * (1 + Math.sin(t * .5 + d[4]) * .03); dummy.o.position.set(d[0], d[1], d[2]); dummy.o.rotation.set(0, 0, 0); dummy.o.scale.set(s * 1.25, s * .72, s); dummy.o.updateMatrix(); nuvole.setMatrixAt(j, dummy.o.matrix) }); nuvole.instanceMatrix.needsUpdate = true;
    { const p = neve.geometry.attributes.position; for (let j = 0; j < p.count; j++) { let x = p.getX(j) - (3 + (j % 5) * .6) * v * dt, y = p.getY(j) - (1 + (j % 3) * .5) * dt; if (x < -22) x += 44; if (y < -10) y += 24; p.setXY(j, x, y) } p.needsUpdate = true }
    // aerei: l'aereo di turno al centro, gli altri avanti o indietro secondo i punti
    const base = aerei[attivo] ? aerei[attivo].p || 0 : 0, n = aerei.length;
    aerei.forEach((a, j) => {
      const q = j - attivo, lato = q === 0 ? 0 : (q > 0 ? q : q + n), diff = ((a.p || 0) - base) / 120;
      let tx = q === 0 ? 0 : Math.max(-5.5, Math.min(5.5, diff * 1.6)) + (lato % 2 ? -1.3 : 1.5), tz = q === 0 ? 0 : -2.9 - lato * 1.7, ty = q === 0 ? 0 : .7 + (lato % 3) * .95;
      if (fine) { tx = q === 0 ? .2 : (lato % 2 ? -1 : 1) * (1.4 + lato * .5); }
      const e = Math.min(1, dt * 2.6); a.position.x += (tx - a.position.x) * e; a.position.z += (tz - a.position.z) * e; a.yy = (a.yy ?? ty) + (ty - (a.yy ?? ty)) * e;
      a.position.y = a.yy + Math.sin(t * 1.5 + j * 1.9) * .16; a.elica.rotation.x += dt * 26; a.palle.forEach((q, m) => { q.visible = a.v3 > m; q.rotation.x = Math.sin(t * 2 + m) * .12; q.rotation.z = .55 - m * .42 + Math.sin(t * 1.6 + m * 2) * .08 });
      a.capriola = Math.max(0, a.capriola - dt / 1.1); a.tremo = Math.max(0, a.tremo - dt / 1.1); const s = 1 - a.capriola, giroX = a.capriola > 0 ? (1 - Math.pow(1 - s, 3)) * Math.PI * 2 : 0;
      a.modello.rotation.set(Math.sin(t * 1.1 + j) * .09 + giroX, 0, Math.sin(t * 1.3 + j * 2) * .05 + (a.capriola > 0 ? Math.sin(s * Math.PI) * .3 : 0) + (a.tremo > 0 ? Math.sin(t * 34) * .16 * a.tremo - a.tremo * .22 : 0)); if (a.tremo > 0) a.position.y -= Math.sin(a.tremo * Math.PI) * .8;
      a.position.x += a.capriola > 0 ? Math.sin(s * Math.PI) * dt * 5 : 0;
    });
    cor.forEach((c, j) => { if (c.v > 0) { c.v -= dt * .8; c.s[1] -= 5 * dt; for (let m = 0; m < 3; m++) c.p[m] += c.s[m] * dt; c.s[0] -= dt * 2 } dummy.o.position.set(...(c.v > 0 ? c.p : [0, -99, 0])); dummy.o.rotation.set(t * 5 + j, t * 4 + j, 0); dummy.o.scale.setScalar(Math.max(.01, Math.min(1, c.v * 1.6))); dummy.o.updateMatrix(); coriandoli.setMatrixAt(j, dummy.o.matrix) }); coriandoli.instanceMatrix.needsUpdate = true;
    if (fine && !calmo && Math.random() < dt * 1.6 && aerei[attivo]) scoppio({ position:{ x:R(-3, 3), y:R(0, 2.5), z:R(-3, 1) } }, 26, 4.5);
    // camera: inquadra la parte di schermo lasciata libera dal pannello
    const libera = Math.max(120, H - coperto), d = Math.max(4.9 / (.62 * Math.min(W - lato, 620)), 3.9 / (.72 * libera)) * H / (2 * Math.tan(18 * Math.PI / 180));
    const an = .5 + (calmo ? 0 : Math.sin(t * .16) * .16) + (giro ? .12 : 0), al = .13; cam.position.set(Math.sin(an) * d * Math.cos(al) + (Math.random() - .5) * scossa * .25, .55 + Math.sin(al) * d, Math.cos(an) * d * Math.cos(al)); cam.lookAt(0, .75, 0); cam.setViewOffset(W, H, lato / 2, coperto / 2, W, H);
    cielo.position.copy(cam.position); cielo.position.y = 0;
  }
  function ciclo() { requestAnimationFrame(ciclo); const o = ora(), dt = Math.min(.05, o - prima); prima = o; if (document.hidden || Scena.fermo) return; passo(dt); ren.render(scena, cam) }

  return { avvia, squadra, punti, COL, ANIMALI, avatar, fermo:false,
    scatto:(s = 1) => { for (let i = 0; i < s * 30; i++) passo(1 / 30); ren.render(scena, cam) },
    turno:i => { attivo = i }, vite:l => aerei.forEach((a, i) => { a.v3 = l[i] }), stile:g => { serioV = g ? 1 : 0 }, cielo:f => { faseV = f }, copri:(px, lx = 0) => { copertoV = px; latoV = lx }, home:b => { giro = b }, festa:b => { fine = b },
    giusta:() => { const a = aerei[attivo]; if (!a) return; a.capriola = calmo ? 0 : 1; spinta = serioV ? .55 : 1; scoppio(a, serioV ? 16 : 70, serioV ? 3.5 : 5) },
    sbagliata:() => { const a = aerei[attivo]; if (!a) return; a.tremo = calmo ? 0 : 1; scossa = calmo ? 0 : .6 } };
})();
