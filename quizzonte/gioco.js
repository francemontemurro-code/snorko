{
const $ = s => document.querySelector(s), pan = $("#pan"), testata = $("#testata"), logo = $("#logo");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const caso = l => l[Math.floor(Math.random() * l.length)], tra = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const mescola = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = tra(0, i); [l[i], l[j]] = [l[j], l[i]] } return l };
const leggi = (k, d) => { try { return JSON.parse(localStorage.getItem("quizzonte." + k)) ?? d } catch { return d } }, scrivi = (k, v) => { try { localStorage.setItem("quizzonte." + k, JSON.stringify(v)) } catch {} };
const ico = { voce:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>', muto:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9.5 5 5m0-5-5 5"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>', ok:'<path d="M5 13l5 5L20 7"/>', piu:'<path d="M12 5v14M5 12h14"/>', giro:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5"/>', meta:'<path d="M12 3v18M4 8h4M4 16h4M16 8h4M16 16h4"/>' };
const svg = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ico[n]}</svg>`;

const ICONE = { storia:"🏛️", geografia:"🌍", scienza:"🔬", cinema:"🎬", musica:"🎵", sport:"⚽", cucina:"🍝", arte:"🎨", natale:"🎄", curiosita:"💡", animali:"🦁", fiabe:"🏰", numeri:"🔢", natura:"🪐", corpo:"👃", mondo:"🍕", viaggi:"🚂" };
const TINTE = ["#d93425", "#1673d1", "#15834b", "#7d3fd1", "#c2541b", "#0e7d8a", "#b8347e"];
const LIV = { grandi:["Facile", "Media", "Difficile"], piccoli:["3-5 anni", "6-8 anni", "9-12 anni"] }, LIVS = ["Facile", "Media", "Difficile"];

/* ---------- impostazioni ---------- */
const nuovo = (tipo, i) => ({ nome:tipo == "grandi" ? "Grandi" : "Piccoli", tipo, liv:tipo == "grandi" ? 2 : 1, colore:i % 6, animale:Scena.ANIMALI[i % 6] });
let gioc = leggi("giocatori", null) || [nuovo("piccoli", 0), nuovo("grandi", 1)];
let temi = leggi("temi", null) || { grandi:Object.keys(DOMANDE.grandi), piccoli:Object.keys(DOMANDE.piccoli) };
let opz = leggi("opzioni", { quante:5, tempo:false }), audio = leggi("audio", true), viste = leggi("viste", {});
let modo = leggi("modo", "gara"), P = null, timer = 0, vistaTemi = "piccoli";

/* ---------- archivio ---------- */
const archivio = {};
for (const a in DOMANDE) for (const t in DOMANDE[a]) for (const d of [1, 2, 3]) archivio[a + t + d] = DOMANDE[a][t][d].trim().split("\n").filter(Boolean).map((r, i) => ({ id:a[0] + t + d + "." + i, r, t, d }));
for (const t in FIGURE_PIU) archivio["piccoli" + t + 4] = FIGURE_PIU[t].trim().split("\n").map((r, i) => ({ id:"F" + t + i, r, t, d:4 }));
archivio.piccolinumeri4 = [];
TABELLE.forEach((T, k) => { const righe = T.r.split(";").map(x => x.split("=")); righe.forEach(([s, g], i) => archivio[T.a + T.t + T.d].push({ id:"T" + k + "." + i, t:T.t, d:T.d, tab:() => { let altri = mescola([...new Set(righe.map(x => x[1]))].filter(x => x != g)); if (/^\d{4}$/.test(g)) altri = altri.sort((x, y) => Math.abs(x - g) - Math.abs(y - g)); return { q:T.q.replace("@", s), o:[g, ...altri.slice(0, 3)] } } })) });
const TOT = Object.values(archivio).reduce((n, l) => n + l.length, 0);

function apri(v) {
  if (v.tab) { const { q, o } = v.tab(); return { q, o:mescola(o.map((t, i) => ({ t, ok:!i }))) } }
  const [r, fatto] = v.r.split(/ #(?=[^#]*$)/), m = r.match(/^([VF]):(.*)$/);
  if (m) return { q:"Vero o falso? " + m[2], o:[{ t:"Vero", ok:m[1] == "V" }, { t:"Falso", ok:m[1] == "F" }], vf:1, fatto };
  const [q, ...o] = r.split("|"); return { q, o:mescola(o.map((t, i) => ({ t, ok:!i }))), fatto };
}
/* domande senza fine: numeri, colori, forme, intrusi */
const COLORI = { rosso:"#e2231f", blu:"#1b62d8", giallo:"#ffd21f", verde:"#22a852", viola:"#8a3fd6", arancione:"#ff8a1f", rosa:"#ff8fc0", nero:"#1c1c24", marrone:"#8a5230" };
const FORME = { "il cerchio":'<circle cx="50" cy="50" r="42"/>', "il quadrato":'<rect x="10" y="10" width="80" height="80" rx="4"/>', "il triangolo":'<path d="M50 8 94 88H6z"/>', "la stella":'<path d="m50 5 13 30 32 3-24 22 7 33-28-17-28 17 7-33L5 38l32-3z"/>', "il cuore":'<path d="M50 90C-20 45 20-5 50 25 80-5 120 45 50 90z"/>' };
const disegno = (f, c) => `<svg viewBox="0 0 100 100" fill="${c}">${f}</svg>`;
function numeri4(g, min = 0) { const s = new Set([g]); let k = 0; while (s.size < 4) { const x = g + caso([-1, 1, 2, -2, 3, -3, 10, -10, 5]) + (k++ > 30 ? tra(1, 9) : 0); if (x >= min) s.add(x) } return mescola([...s].map(t => ({ t:String(t), ok:t === g }))) }
function genera(d) {
  if (d == 1) return caso([
    () => { const [e, n, q] = caso([["🍎", "mele", "Quante"], ["⭐", "stelle", "Quante"], ["🎈", "palloncini", "Quanti"], ["🐥", "pulcini", "Quanti"], ["🎁", "regali", "Quanti"], ["⛄", "pupazzi di neve", "Quanti"], ["🚗", "macchinine", "Quante"], ["🍓", "fragole", "Quante"]]), g = tra(1, 6), o = mescola([g, ...mescola([1, 2, 3, 4, 5, 6].filter(x => x != g)).slice(0, 2)]); return { q:`${q} ${n} vedi?`, vis:e.repeat(1) && Array(g).fill(e).map(x => `<span>${x}</span>`).join(""), o:o.map(t => ({ t:String(t), ok:t == g, num:1 })) } },
    () => { const c = mescola(Object.keys(COLORI)).slice(0, 3); return { q:`Tocca il colore ${c[0]}!`, o:mescola(c.map((n, i) => ({ h:disegno(FORME["il cerchio"], COLORI[n]), t:n, ok:!i }))) } },
    () => { const c = mescola(Object.keys(FORME)).slice(0, 3); return { q:`Dov'è ${c[0]}?`, o:mescola(c.map((n, i) => ({ h:disegno(FORME[n], caso(["#1b62d8", "#e2231f", "#22a852", "#8a3fd6"])), t:n, ok:!i }))) } },
    () => { const [a, b] = mescola(["🐶", "🐱", "🐸", "🍎", "🚗", "⚽", "🌷", "🐟", "🎩", "🍌"]); return { q:"Trova l'intruso! Chi è diverso?", o:mescola([{ t:b, ok:true }, { t:a }, { t:a }]) } },
    () => { const e = caso(["🐘", "🎁", "🐻", "🎄", "🍩", "🐳", "🏠"]), g = Math.random() < .5; const m = g ? [1.15, .75, .45] : [.45, .75, 1.15]; return { q:g ? "Qual è il più grande?" : "Qual è il più piccolo?", o:mescola(m.map((s, i) => ({ h:`<b style="font-size:${s}em;line-height:1">${e}</b>`, t:e, ok:!i }))) } },
    () => { const [e, f] = mescola(["🔴", "🔵", "🟢", "🟡", "🟣"]), g = mescola(["🔴", "🔵", "🟢", "🟡", "🟣"].filter(x => x != e && x != f)); return { q:"Che cosa viene dopo?", vis:[e, f, e, f, e, "❓"].map(x => `<span>${x}</span>`).join(""), o:mescola([{ t:f, ok:true }, { t:e }, { t:g[0] }]) } }
  ])();
  if (d == 4) return caso([
    () => { const e = caso(["🍎", "⭐", "🎈", "🐥", "🎁", "🍓"]), g = tra(5, 10); return { q:"Quanti sono? Conta bene!", vis:Array(g).fill(`<span>${e}</span>`).join(""), o:mescola([g, ...mescola([4, 5, 6, 7, 8, 9, 10].filter(x => x != g)).slice(0, 3)]).map(t => ({ t:String(t), ok:t == g, num:1 })) } },
    () => { const e = caso(["🍎", "🍪", "🚗", "🐥"]), a = tra(1, 3), b = tra(1, 3), g = a + b; return { q:"Quanti fanno tutti insieme?", vis:`<span>${e.repeat(1)}</span>`.repeat(a) + "<span>➕</span>" + `<span>${e}</span>`.repeat(b), o:mescola([g, ...mescola([1, 2, 3, 4, 5, 6, 7].filter(x => x != g)).slice(0, 3)]).map(t => ({ t:String(t), ok:t == g, num:1 })) } },
    () => { const c = mescola([["🍎", "🍌", "🍓", "🍇"], ["🐶", "🐱", "🐮", "🐷"], ["🚗", "🚌", "🚒", "🚜"], ["🌷", "🌻", "🌹", "🌼"], ["👟", "🧦", "🧤", "🧢"]]); return { q:"Trova l'intruso! Chi non c'entra?", o:mescola([{ t:caso(c[1]), ok:true }, ...mescola(c[0]).slice(0, 3).map(t => ({ t }))]) } },
    () => { const [a, b, c, d] = mescola(["🔴", "🔵", "🟢", "🟡", "🟣"]), m = caso([[a, b, c, a, b], [a, a, b, a, a], [a, b, b, a, b]]), g = { [a + b + c + a + b]:c, [a + a + b + a + a]:b, [a + b + b + a + b]:b }[m.join("")]; return { q:"Che cosa viene dopo?", vis:[...m, "❓"].map(x => `<span>${x}</span>`).join(""), o:mescola([a, b, c, d].map(t => ({ t, ok:t == g }))) } }
  ])();
  if (d == 2) return caso([
    () => { const a = tra(2, 11), b = tra(1, 9); return { q:`Quanto fa ${a} + ${b}?`, o:numeri4(a + b) } },
    () => { const a = tra(6, 18), b = tra(1, 6); return { q:`Quanto fa ${a} − ${b}?`, o:numeri4(a - b) } },
    () => { const s = caso([2, 5, 10]), a = s * tra(1, 4); return { q:`Che numero viene dopo? ${a}, ${a + s}, ${a + 2 * s}, …`, o:numeri4(a + 3 * s) } },
    () => { const l = mescola([tra(10, 29), tra(30, 49), tra(50, 69), tra(70, 99)]), g = Math.max(...l); return { q:"Quale numero è il più grande?", o:l.map(t => ({ t:String(t), ok:t == g })) } },
    () => { const a = tra(3, 9), b = tra(1, a - 1), [x, y] = caso([["caramelle", "mangi"], ["biscotti", "regali"], ["palline", "perdi"]]); return { q:`Hai ${a} ${x} e ne ${y} ${b}. Quante ne restano?`.replace(x == "biscotti" ? "Quante" : "\0", "Quanti"), o:numeri4(a - b) } }
  ])();
  return caso([
    () => { const a = tra(3, 9), b = tra(3, 9); return { q:`Quanto fa ${a} × ${b}?`, o:numeri4(a * b) } },
    () => { const a = tra(2, 9), b = tra(2, 9); return { q:`Quanto fa ${a * b} : ${a}?`, o:numeri4(b) } },
    () => { const a = tra(18, 69), b = tra(12, 29); return { q:`Quanto fa ${a} + ${b}?`, o:numeri4(a + b) } },
    () => { const a = tra(1, 3), k = tra(2, 3); return { q:`Che numero viene dopo? ${a}, ${a * k}, ${a * k * k}, …`, o:numeri4(a * k ** 3) } },
    () => { const a = tra(11, 49); return { q:`Qual è il doppio di ${a}?`, o:numeri4(a * 2) } },
    () => { const f = tra(3, 6), c = tra(2, 5); return { q:`${f} bambini ricevono ${c} regali ciascuno. Quanti regali in tutto?`, o:numeri4(f * c) } }
  ])();
}
/* Quota: ogni giocatore ha una scala di tre gradini. Tre giuste di fila si sale, due errori di fila si scende.
   0 = figure con due risposte, 1 = figure, 4 = figure difficili, 2 e 3 = testo, "G" = prime domande da grandi. I 3-5 anni restano sempre sulle figure. */
const SCALE = { piccoli:{ 1:[0, 1, 4], 2:[4, 2, 3], 3:[2, 3, "G"] }, grandi:{ 1:[1, 2, 3], 2:[1, 2, 3], 3:[1, 2, 3] } };
const gradino = g => SCALE[g.tipo][g.liv][g.quota], partenza = g => g.tipo == "grandi" ? g.liv - 1 : 1;
function muoviQuota(g, ok, meta) {
  if (ok) { g.male = 0; if (!meta) g.bene++; if (g.bene >= 3) { g.bene = 0; if (g.quota < 2) { g.quota++; return 1 } } }
  else { g.bene = 0; if (++g.male >= 2) { g.male = 0; if (g.quota > 0) { g.quota--; return -1 } } }
  return 0;
}
function pesca(g) {
  const s = gradino(g), daGrandi = s === "G", tipo = daGrandi ? "grandi" : g.tipo, d = daGrandi ? 1 : s || 1;
  const lista = daGrandi ? ["storia", "geografia", "scienza", "curiosita", "sport"] : temi[g.tipo], usati = (P.temiVisti[g.tipo] || []).filter(t => lista.includes(t)), scelti = lista.filter(t => !usati.includes(t)), t = caso(scelti.length ? scelti : lista);
  P.temiVisti[g.tipo] = scelti.length > 1 ? [...usati, t] : lista.length > 1 ? [t] : [];
  let D; const l = archivio[tipo + t + d];
  if (DOMANDE[tipo][t].gen && (!l.length || Math.random() < .65)) D = genera(d);
  else { let nuove = l.filter(v => !viste[v.id]); if (!nuove.length) { l.forEach(v => delete viste[v.id]); nuove = l } const v = caso(nuove); viste[v.id] = 1; scrivi("viste", viste); D = apri(v) }
  if (s === 0) { const no = caso(D.o.filter(o => !o.ok)); D.o = D.o.filter(o => o.ok || o == no) }
  return { ...D, tema:t, fig:g.tipo == "piccoli" && [0, 1, 4].includes(s), via:[] };
}

/* ---------- suoni e voce ---------- */
let ac; const nota = (f, t0, d, tipo = "triangle", v = .16, f2) => { if (!audio) return; try { ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0; o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02) } catch {} };
const adulto = () => document.body.classList.contains("grandi");
const suono = { tocco:() => adulto() ? nota(330, 0, .04, "sine", .07) : nota(520, 0, .07, "sine", .1, 760), si:() => { if (adulto()) { nota(440, 0, .5, "sine", .13); nota(659, .09, .7, "sine", .12); return } [523, 659, 784, 1047].forEach((f, i) => nota(f, i * .075, .32)); nota(180, .05, .7, "sawtooth", .03, 520) }, no:() => { if (adulto()) return nota(196, 0, .5, "sine", .16); nota(300, 0, .25, "triangle", .15, 200); nota(210, .18, .4, "triangle", .15, 120) }, turno:() => [392, 523].forEach((f, i) => nota(f, i * .1, .25)), fine:() => [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => nota(f, i * .13, i == 7 ? .9 : .22)) };
let voceIt; const cercaVoce = () => { try { voceIt = speechSynthesis.getVoices().filter(v => /^it/i.test(v.lang)).sort((a, b) => b.localService - a.localService)[0] } catch {} }; cercaVoce(); try { speechSynthesis.onvoiceschanged = cercaVoce } catch {}
const zitto = () => { try { speechSynthesis.cancel() } catch {} };
const parla = s => { if (!audio) return; try { zitto(); const u = new SpeechSynthesisUtterance(s.replace(/[\p{Extended_Pictographic}\u200d\ufe0f"«»]/gu, " ").replace("−", "meno").replace("×", "per").replace(/(\d) : (\d)/, "$1 diviso $2")); u.lang = "it-IT"; if (voceIt) u.voice = voceIt; u.rate = .95; u.pitch = 1.08; speechSynthesis.speak(u) } catch {} };
const leggiDom = () => { const D = P.D; parla(D.q + (D.fig || D.vf ? "" : " ... " + D.o.filter((_, i) => !D.via.includes(i)).map(o => o.t).join(", ... "))) };

/* ---------- schermate ---------- */
const pil = (g, el = "span", at = "") => `<${el} class="pil" style="--c:${Scena.COL[g.colore]};background-image:url(${Scena.avatar[g.animale + (g.tipo == "grandi" ? "g" : "")] || ""})" ${at}></${el}>`;
const btnAudio = () => `<button class="tondo" data-a="audio" aria-label="${audio ? "Spegni audio e voce" : "Accendi audio e voce"}">${svg(audio ? "voce" : "muto")}</button>`;
let schermo = "";
function mostra(nome, html, { foglio = true, su = "", tieni, stile = "" } = {}) {
  document.body.className = stile; Scena.stile(stile == "grandi"); pan.classList.toggle("tieni", !!tieni);
  const c = pan.querySelector(".corpo"), y = tieni && c ? c.scrollTop : 0; if (!tieni) { pan.classList.remove("entra"); void pan.offsetWidth; pan.classList.add("entra") }
  schermo = nome; pan.classList.toggle("foglio", foglio); pan.innerHTML = html; testata.innerHTML = su; logo.hidden = nome != "home"; if (y) pan.querySelector(".corpo").scrollTop = y;
  Scena.home(nome == "home"); Scena.festa(nome == "fine"); inquadra();
}
const inquadra = () => { const l = innerHeight <= 520 && innerWidth > innerHeight, h = pan.offsetHeight; if (l) return Scena.copri(0, pan.offsetWidth); Scena.copri(Math.min(innerHeight - 110, h - (schermo == "home" ? logo.offsetHeight + 40 : Math.max(0, Math.min(50, (innerHeight - h - 160) * .35))))) };
new ResizeObserver(() => inquadra()).observe(pan); addEventListener("resize", inquadra);

let pronta = false;
function home() {
  fermaTempo(); zitto(); P = null; const s = leggi("partita2", null); Scena.squadra(gioc); Scena.punti(gioc.map((_, i) => i * 50)); Scena.cielo(.56);
  mostra("home", `<div class="nudo">${s ? `<button class="gr g" data-a="riprendi">Riprendi il volo</button>` : ""}<button class="gr" data-a="modi">${s ? "Nuova partita" : "Gioca"}</button><button class="gr b" data-a="temi">Scegli gli argomenti</button><div id="offline" ${pronta ? "" : "hidden"}>Versione 2, pronta per la modalità aereo</div></div>`, { foglio:false, su:`<span></span>${btnAudio()}` });
}
const seg = (voci, val, az) => `<div class="seg">${voci.map(([v, n, s]) => `<button data-a="${az}" data-v="${v}" aria-pressed="${v == val}">${n}${s ? `<small>${s}</small>` : ""}</button>`).join("")}</div>`;
function equipaggio(tieni) {
  if (!tieni) { Scena.squadra(gioc); Scena.punti(gioc.map((_, i) => i * 50)); Scena.cielo(.3) }
  mostra("equipaggio", `<div class="corpo"><h2>Chi sale a bordo?</h2><p class="sotto">Scegli la difficoltà di partenza: poi si adatta a come vai.</p>
  ${gioc.map((g, i) => `<section class="card ${g.tipo}" data-i="${i}"><div class="riga">${pil(g, "button", 'data-a="pilota" aria-label="Cambia pilota"')}<input class="nome" id="nome${i}" maxlength="14" value="${esc(g.nome)}" aria-label="Nome" autocomplete="off">${gioc.length > 1 ? `<button class="x" data-a="togli" aria-label="Togli ${esc(g.nome)}">${svg("x")}</button>` : ""}</div>
  ${seg([["piccoli", "Bambino"], ["grandi", "Adulto"]], g.tipo, "tipo")}${seg([1, 2, 3].map(l => [l, LIVS[l - 1], g.tipo == "piccoli" ? LIV.piccoli[l - 1] : ""]), g.liv, "liv")}</section>`).join("")}
  ${gioc.length < 6 ? `<button class="agg" data-a="aggiungi">${svg("piu")}Aggiungi giocatore</button>` : ""}
  ${["gara", "insieme"].includes(modo) ? `<div class="opz"><span>Domande a testa</span>${seg([[5, 5], [10, 10], [15, 15]], opz.quante, "quante")}</div>
  <div class="opz"><span>Tempo<br><small>non per i 3-5 anni</small></span>${seg([[0, "Libero"], [1, "30 secondi"]], +opz.tempo, "tempo")}</div>` : ""}
  ${modo == "mimo" ? "" : `<div class="arg"><span>Argomenti scelti: ${[...new Set(gioc.map(g => g.tipo))].map(t => `${temi[t].length} ${t == "grandi" ? "adulti" : "bambini"}`).join(", ")}</span><button class="link" data-a="temi">Cambia</button></div>`}</div>
  <div class="piede"><button class="gr b s" data-a="modi">Indietro</button><button class="gr" data-a="via">Decolla!</button></div>`, { su:`<span></span>${btnAudio()}`, tieni });
}
let daDove = "home";
function pagTemi(tieni) {
  const l = Object.keys(DOMANDE[vistaTemi]), s = temi[vistaTemi]; if (!tieni) Scena.cielo(.4);
  mostra("temi", `<div class="corpo"><h2>Argomenti</h2><p class="sotto">Accendi quelli che ti piacciono. Bambini e adulti hanno liste separate.</p>${seg([["piccoli", "Bambini"], ["grandi", "Adulti"]], vistaTemi, "lista")}
  <div class="temi">${l.map((t, i) => `<button class="tema" style="--c:${TINTE[i % 7]}" data-a="tema" data-v="${t}" aria-pressed="${s.includes(t)}"><i>${ICONE[t]}</i>${DOMANDE[vistaTemi][t].nome}<u>${svg("ok")}</u></button>`).join("")}</div>
  <button class="link" data-a="tutti">${s.length == l.length ? "Tienine solo tre a caso" : "Accendi tutti"}</button></div><div class="piede"><button class="gr" data-a="temiok">Fatto</button></div>`, { su:`<span></span>${btnAudio()}`, tieni, stile:vistaTemi });
}

/* ---------- modalità ---------- */
const MODI = {
  gara:["🏁", "Gara di volo", "A turno, chi fa più punti sorpassa e vince.", "#d93425"],
  lampo:["⚡", "Lampo", "Un minuto a testa: rispondi a più domande che puoi.", "#7d3fd1"],
  palloncini:["🎈", "Tre palloncini", "Ogni errore ne scoppia uno. Vince l'ultimo che resta in volo.", "#1673d1"],
  insieme:["🎁", "Missione regali", "Tutti nella stessa squadra: ogni risposta giusta consegna un regalo.", "#15834b"],
  mimo:["🎭", "Mimo", "Mima la parola senza parlare. Gli altri indovinano in un minuto.", "#c2541b"]
};
function modi() { Scena.squadra(gioc); Scena.punti(gioc.map((_, i) => i * 50)); Scena.cielo(.45); mostra("modi", `<div class="corpo"><h2 style="margin-bottom:14px">A che cosa giochiamo?</h2><div class="modi">${Object.entries(MODI).map(([k, m]) => `<button class="modo" style="--c:${m[3]}" data-a="modo" data-v="${k}"><i>${m[0]}</i><div><b>${m[1]}</b><span>${m[2]}</span></div></button>`).join("")}</div></div><div class="piede"><button class="gr b" data-a="home">Indietro</button></div>`, { su:`<span></span>${btnAudio()}` }) }

/* ---------- partita ---------- */
const salva = () => scrivi("partita2", P);
const G = () => P.g[P.turno], conta = (n, uno, tanti) => `${n} ${n == 1 ? uno : tanti}`;
const secondi = g => g.tipo == "piccoli" && P.modo == "lampo" ? 90 : 60;
function inizia() {
  P = { modo, g:gioc.map(g => ({ ...g, nome:g.nome.trim() || "Pilota", punti:0, fila:0, giuste:0, fatte:0, meta:1, cambia:1, bene:0, male:0, quota:partenza(g), vite:modo == "palloncini" ? 3 : 0 })), turno:0, giro:0, quante:modo == "lampo" ? 1 : modo == "mimo" ? 2 : modo == "palloncini" ? 25 : opz.quante, tempo:opz.tempo && ["gara", "insieme"].includes(modo), temiVisti:{}, D:null, mimate:[] };
  Scena.squadra(P.g); aggiornaScena(); passa();
}
function aggiornaScena() { Scena.turno(P.turno); Scena.punti(P.g.map(g => g.punti)); Scena.vite(P.g.map(g => g.vite)); Scena.cielo(P.modo == "palloncini" ? Math.min(1, P.giro / 9) : Math.min(1, (P.giro * P.g.length + P.turno) / Math.max(1, P.quante * P.g.length - 1))) }
const stella = on => `<svg viewBox="0 0 24 24" class="${on ? "on" : ""}"><path d="m12 2 3 7 7.5.6-5.700 4.9 1.8 7.3L12 17.8l-6.600 4 1.8-7.300L1.5 9.600 9 9z"/></svg>`;
const palla = c => `<svg viewBox="0 0 14 18"><ellipse cx="7" cy="7" rx="6" ry="7" fill="${c}"/><path d="M7 14v4" stroke="${c}" stroke-width="1.5"/></svg>`;
function su(orologio) {
  const g = G(), totale = P.g.reduce((n, x) => n + x.giuste, 0);
  const testo = P.modo == "insieme" ? conta(totale, "regalo", "regali") : P.modo == "lampo" || P.modo == "mimo" ? conta(g.giuste, "giusta", "giuste") : conta(g.punti, "punto", "punti");
  const quota = P.modo == "mimo" ? "" : `<span class="quota" role="img" aria-label="Difficoltà ${g.quota + 1} di 3">${[0, 1, 2].map(i => stella(i <= g.quota)).join("")}</span>`;
  const vite = P.modo == "palloncini" ? `<span class="vite" role="img" aria-label="${g.vite} palloncini">${["#e23a2a", "#f0a800", "#1f8fe8"].slice(0, g.vite).map(palla).join("")}</span>` : "";
  return `<div class="chi">${pil(g)}<div><b>${esc(g.nome)}</b><small>${testo}${vite || quota}</small></div></div><div style="display:flex;gap:8px">${orologio ? `<div class="oro" id="oro">${Math.ceil(P.resto)}</div>` : btnAudio()}<button class="tondo" data-a="esci" aria-label="Esci dalla partita">${svg("x")}</button></div>`;
}
function passa() {
  P.D = null; P.resto = 0; salva(); aggiornaScena(); const g = G(), bimbo = g.tipo == "piccoli";
  if (P.g.length == 1 && ["gara", "insieme", "palloncini"].includes(P.modo)) return domanda();
  document.body.className = g.tipo; suono.turno();
  const riga = P.modo == "lampo" ? `Hai ${secondi(g)} secondi` : P.modo == "mimo" ? "Gli altri non devono guardare lo schermo" : P.modo == "palloncini" ? "Passa il telefono" : `Domanda ${P.giro + 1} di ${P.quante}`;
  mostra("passa", `<div class="corpo passa">${pil(g)}<h2>${bimbo ? `Tocca a ${esc(g.nome)}!` : `È il turno di ${esc(g.nome)}`}</h2><p class="sotto" style="margin:4px 0 0">${riga}</p></div><div class="piede"><button class="gr" data-a="domanda">${bimbo ? "Si parte!" : "Inizia"}</button></div>`, { su:su(), stile:g.tipo });
  if (bimbo) parla(`Tocca a ${g.nome}!`);
}
function domanda() { if (P.modo == "mimo") return mimo(); if (!P.D) P.D = pesca(G()); if (P.modo == "lampo" && !timer) { P.resto ||= secondi(G()); orologio() } salva(); disegna(); leggiAuto(); if (P.modo != "lampo") avviaTempo() }
const leggiAuto = () => { if (G().tipo == "piccoli" && (P.D.fig || G().liv < 3)) setTimeout(() => schermo == "domanda" && !P.D?.fatta && leggiDom(), 350) };
function disegna(tieni) {
  const D = P.D, g = G(), num = D.o.every(o => /^\d+$/.test(o.t)) && !D.fig, F = D.fatta, lampo = P.modo == "lampo", bimbo = g.tipo == "piccoli";
  const r = D.o.map((o, i) => { const cl = F ? (o.ok ? "si" : D.data == i ? "ko" : "no") : D.via.includes(i) ? (D.data == i ? "ko" : "no") : ""; let corpo; if (D.fig) { const m = o.t.match(/^(.*\p{L}) (\S+)$/u); corpo = o.h || (m && /\p{Extended_Pictographic}/u.test(m[2]) ? `${m[2]}<span>${m[1]}</span>` : o.t) } else corpo = esc(o.t);
    return `<button class="r ${cl} ${o.num ? "num" : ""}" style="--c:${["#1673d1", "#d93425", "#7d3fd1", "#c2541b"][i]}" data-a="risp" data-v="${i}" ${F || D.via.includes(i) ? "disabled" : ""}>${corpo}${F && o.ok ? `<em>${svg("ok")}</em>` : ""}</button>` }).join("");
  const frase = F && !lampo ? `<p class="esito ${F == 1 ? "" : "male"}" role="status" style="color:${F == 1 ? "var(--verde)" : "var(--rosso)"}">${D.frase}</p>${D.sale ? `<p class="sale">${D.sale > 0 ? (bimbo ? "Si sale di quota! Ora domande più toste" : "Quota superiore: le domande si fanno più difficili") : (bimbo ? "Voliamo un po' più bassi: ora domande più facili" : "Quota inferiore: le domande si fanno più semplici")}</p>` : ""}` : "";
  const fig = D.fig && !D.vf ? "f" + (D.o.length == 4 ? " quattro" : D.o.length == 2 ? " due" : "") : D.vf || num ? "q" : "";
  const aiuti = lampo ? `<button data-a="salta">${svg("giro")}Salta</button>` : D.fig ? "" : `${D.o.length > 2 ? `<button data-a="meta" ${g.meta && !D.via.length ? "" : "disabled"}>${svg("meta")}Metà</button>` : ""}<button data-a="cambia" ${g.cambia ? "" : "disabled"}>${svg("giro")}Cambia</button>`;
  mostra("domanda", `<div class="corpo">${frase}${P.tempo && !D.fig && !F ? '<div id="tempo"><i></i></div>' : ""}<p class="dom ${bimbo ? "k" : ""}">${esc(D.q)}</p>${D.vis ? `<div class="vis">${D.vis}</div>` : ""}<div class="ris ${fig}">${r}</div>${F && D.fatto && !lampo ? `<p class="fatto">${esc(D.fatto)}</p>` : ""}</div>
  <div class="piede">${F && !lampo ? `<button class="gr" data-a="avanti">${ultima() ? (P.modo == "insieme" ? "Vedi i regali consegnati" : "Vedi la classifica") : "Avanti"}</button>` : `<div class="jol" style="flex:1"><button data-a="leggi">${svg("voce")}Ascolta</button>${aiuti}</div>`}</div>`, { su:su(lampo), tieni, stile:g.tipo });
}
const vivi = () => P.g.filter(g => g.vite > 0);
const ultima = () => P.modo == "palloncini" ? (vivi().length <= (P.g.length > 1 ? 1 : 0) || P.giro >= P.quante) : P.giro == P.quante - 1 && P.turno == P.g.length - 1;
function chiudi(ok, scaduto) {
  const D = P.D, g = G(), bimbo = g.tipo == "piccoli", lampo = P.modo == "lampo"; if (!lampo) fermaTempo(); D.fatta = ok ? 1 : 2; g.fatte++; const giusta = D.o.find(o => o.ok), seconda = D.fig && D.via.length && D.data != null;
  if (ok) { g.fila++; g.giuste++; const p = seconda ? 50 : [100, 120, 150][g.quota] + Math.min(3, g.fila - 1) * 10; g.punti += p; D.frase = `${bimbo ? caso(["Bravissimo!", "Che volo!", "Evviva!", "Centro!"]) : caso(["Esatto", "Corretto", "Risposta esatta"])}${P.modo == "insieme" ? "" : ` +${p}`}`; suono.si(); Scena.punti(P.g.map(x => x.punti)); Scena.giusta() }
  else { g.fila = 0; if (P.modo == "palloncini") { g.vite--; Scena.vite(P.g.map(x => x.vite)) } D.frase = scaduto ? "Tempo scaduto" : P.modo == "palloncini" ? (g.vite ? "Un palloncino in meno" : "Ultimo palloncino scoppiato") : bimbo ? caso(["Quasi!", "Ops, vuoto d'aria!"]) : "Risposta errata"; suono.no(); Scena.sbagliata() }
  D.sale = muoviQuota(g, ok, seconda); salva(); disegna(true); pan.querySelector(".corpo").scrollTop = 0;
  if (lampo) return setTimeout(() => { if (P?.D === D && P.resto > 0) { P.D = null; domanda() } }, ok ? 650 : 1300);
  if (bimbo && (D.fig || g.liv < 3)) setTimeout(() => P && parla((ok ? caso(["Bravissimo!", "Evviva, giusto!", "Che volo!"]) : D.fig ? "Era un po' difficile!" : `La risposta era: ${giusta.t}`) + (D.sale > 0 ? " Si sale di quota!" : "")), 500);
}
function risposta(i) {
  const D = P.D; if (!D || D.fatta) return; const ok = !!D.o[i].ok;
  if (!ok && D.fig && !D.vf && !D.via.length && D.o.length > 2 && P.modo != "lampo") { D.via.push(i); D.data = i; suono.no(); Scena.sbagliata(); parla("Riprova!"); salva(); return disegna(true) } // i più piccoli hanno una seconda possibilità
  if (!(D.fig && ok && D.via.length)) D.data = i; chiudi(ok);
}
function prossimo() { if (ultima()) return finale(); do { P.turno++; if (P.turno >= P.g.length) { P.turno = 0; P.giro++ } } while (P.modo == "palloncini" && G().vite < 1); passa() }
function avanti() { if (P.D?.fatta) prossimo() }

/* mimo */
function mimo() { fermaTempo(); if (!P.D) { P.D = { mimo:1 }; P.resto = secondi(G()); nuovaParola() } orologio(); disegnaMimo() }
function nuovaParola() { const g = G(), l = MIMO[(g.tipo == "piccoli" ? "p" : "g") + g.liv].split(","); let n = l.filter(x => !P.mimate.includes(x)); if (!n.length) { P.mimate = P.mimate.filter(x => !l.includes(x)); n = l } P.D.w = caso(n); P.mimate.push(P.D.w); salva() }
function disegnaMimo(tieni) { const m = P.D.w.match(/^(\P{L}+) (.+)$/u); mostra("mimo", `<div class="corpo"><div class="parola">${m ? `<i>${m[1]}</i>` : ""}<b>${esc(m ? m[2] : P.D.w)}</b></div></div><div class="piede"><button class="gr b s" data-a="passaparola">Passa</button><button class="gr" data-a="indovinata">Indovinata!</button></div>`, { su:su(true), tieni, stile:G().tipo }) }

function finale() {
  scrivi("partita2", null); fermaTempo(); zitto(); const M = P.modo, val = g => M == "palloncini" ? g.vite * 1e6 + g.giuste * 1e3 + g.punti / 1e3 : M == "gara" ? g.punti : g.giuste;
  const cl = P.g.map((g, i) => ({ ...g, i })).sort((a, b) => val(b) - val(a)), pari = cl.filter(g => val(g) == val(cl[0])), tot = P.g.reduce((n, g) => n + g.giuste, 0), max = P.quante * P.g.length; Scena.turno(cl[0].i); Scena.cielo(1); suono.fine();
  const solo = P.g.length == 1, tutti = P.g.every(g => g.tipo == "grandi") ? "grandi" : "";
  const tit = M == "insieme" ? (tot == max ? "Tutti i regali consegnati!" : `${conta(tot, "regalo consegnato", "regali consegnati")} su ${max}`) : solo ? `${conta(tot, "risposta giusta", "risposte giuste")}` : pari.length > 1 ? "Pareggio in volo!" : `Vince ${esc(cl[0].nome)}!`;
  mostra("fine", `<div class="corpo"><h2 style="text-align:center;margin-bottom:14px">${tit}</h2>${M == "insieme" ? `<div class="regali"><i style="width:${tot / max * 100}%"></i></div>` : ""}${cl.map(g => `<div class="cl ${M != "insieme" && val(g) == val(cl[0]) ? "uno" : ""}">${pil(g)}<div><b>${esc(g.nome)}</b><small>${M == "mimo" ? "parole indovinate" : `${g.giuste} giuste su ${g.fatte}`}</small></div><strong>${M == "gara" || M == "palloncini" ? g.punti : g.giuste}</strong></div>`).join("")}</div><div class="piede"><button class="gr b s" data-a="modi">Cambia gioco</button><button class="gr" data-a="via">Ancora!</button></div>`, { su:`<span></span>${btnAudio()}`, stile:tutti });
  Scena.giusta(); if (!solo && pari.length == 1 && M != "insieme") setTimeout(() => parla(`Vince ${cl[0].nome}!`), 1300);
}
let resto = 0, ultimo = 0; const fermaTempo = () => { clearInterval(timer); timer = 0 };
const batti = f => { fermaTempo(); ultimo = performance.now(); timer = setInterval(() => { const o = performance.now(), d = document.hidden ? 0 : Math.min(1, (o - ultimo) / 1000); ultimo = o; f(d) }, 100) };
function avviaTempo() { fermaTempo(); if (!P.tempo || P.D.fig || P.D.fatta) return; resto = 30; batti(d => { resto -= d; const b = $("#tempo i"); if (b) b.style.transform = `scaleX(${Math.max(0, resto / 30)})`; if (resto <= 0) chiudi(false, true) }) }
function orologio() { let prima = 99; batti(d => { P.resto -= d; const s = Math.max(0, Math.ceil(P.resto)), b = $("#oro"); if (b) b.textContent = s; if (s <= 5 && s < prima && s > 0) suono.tocco(); prima = s; if (P.resto <= 0) { fermaTempo(); zitto(); suono.turno(); prossimo() } }) }

/* ---------- comandi ---------- */
const salvaG = () => scrivi("giocatori", gioc);
const azioni = {
  home, riprendi() { P = leggi("partita2", null); if (!P) return home(); Scena.squadra(P.g); aggiornaScena(); if (P.modo == "mimo" && P.D) return mimo(); if (P.modo == "lampo" && P.D) { if (P.D.fatta) P.D = null; return domanda() } if (P.D) { disegna(); avviaTempo(); if (!P.D.fatta) leggiAuto() } else passa() },
  equipaggio:() => equipaggio(), temi() { daDove = schermo; if (!gioc.some(g => g.tipo == vistaTemi)) vistaTemi = gioc[0].tipo; pagTemi() }, temiok:() => daDove == "equipaggio" ? equipaggio() : home(),
  audio(b) { audio = !audio; scrivi("audio", audio); if (!audio) zitto(); else suono.tocco(); b.outerHTML = btnAudio() },
  pilota(b, i) { const g = gioc[i]; g.colore = (g.colore + 1) % 6; g.animale = Scena.ANIMALI[(Scena.ANIMALI.indexOf(g.animale) + 1) % 6]; let k = 0; while (k++ < 6 && gioc.some((x, j) => j != i && x.animale == g.animale)) { g.colore = (g.colore + 1) % 6; g.animale = Scena.ANIMALI[(Scena.ANIMALI.indexOf(g.animale) + 1) % 6] } salvaG(); equipaggio(true); Scena.squadra(gioc); Scena.punti(gioc.map((_, j) => j * 50)); Scena.turno(i) },
  togli(b, i) { gioc.splice(i, 1); salvaG(); equipaggio(true); Scena.squadra(gioc) },
  aggiungi() { let k = 0; while (gioc.some(g => g.animale == Scena.ANIMALI[k])) k++; const g = nuovo(gioc.length % 2 ? "grandi" : "piccoli", k); g.nome = "Pilota " + (gioc.length + 1); gioc.push(g); salvaG(); equipaggio(true); Scena.squadra(gioc); Scena.turno(gioc.length - 1) },
  tipo(b, i, v) { gioc[i].tipo = v; if (["Grandi", "Piccoli"].includes(gioc[i].nome)) gioc[i].nome = v == "grandi" ? "Grandi" : "Piccoli"; salvaG(); equipaggio(true) }, liv(b, i, v) { gioc[i].liv = +v; salvaG(); equipaggio(true) },
  quante(b, i, v) { opz.quante = +v; scrivi("opzioni", opz); equipaggio(true) }, tempo(b, i, v) { opz.tempo = !!+v; scrivi("opzioni", opz); equipaggio(true) },
  lista(b, i, v) { vistaTemi = v; pagTemi(true) }, tema(b, i, v) { const s = temi[vistaTemi]; if (s.includes(v)) { if (s.length > 1) s.splice(s.indexOf(v), 1) } else s.push(v); scrivi("temi", temi); pagTemi(true) },
  tutti() { const l = Object.keys(DOMANDE[vistaTemi]); temi[vistaTemi] = temi[vistaTemi].length == l.length ? mescola(l).slice(0, 3) : l; scrivi("temi", temi); pagTemi(true) },
  modi, modo(b, i, v) { modo = v; scrivi("modo", v); equipaggio() }, salta() { if (P.D.fatta) return; zitto(); P.D = null; domanda() }, indovinata() { const g = G(); g.giuste++; g.fatte++; g.punti += 100; suono.si(); Scena.punti(P.g.map(x => x.punti)); Scena.giusta(); nuovaParola(); disegnaMimo() }, passaparola() { nuovaParola(); disegnaMimo() },
  via:inizia, domanda, leggi:leggiDom, avanti, risp:(b, i, v) => risposta(+v), esci:home,
  meta() { const D = P.D; if (!G().meta || D.via.length) return; G().meta = 0; D.via = mescola(D.o.map((o, i) => o.ok ? -1 : i).filter(i => i >= 0)).slice(0, D.o.length - 2); salva(); disegna(true) },
  cambia() { if (!G().cambia) return; zitto(); G().cambia = 0; P.D = null; domanda() }
};
addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled) return; const a = b.dataset.a; if (a != "risp" && a != "audio") suono.tocco(); azioni[a](b, +(b.closest("[data-i]")?.dataset.i ?? -1), b.dataset.v) });
addEventListener("input", e => { if (e.target.classList.contains("nome")) { gioc[+e.target.closest("[data-i]").dataset.i].nome = e.target.value; salvaG() } });
addEventListener("focusin", e => { if (e.target.classList.contains("nome")) e.target.select() });
addEventListener("keydown", e => { if (e.key == "Enter" && e.target.classList.contains("nome")) e.target.blur() });

try { Scena.avvia($("#mondo")) } catch (e) { console.error(e) }
home();
/* copia locale per giocare senza rete: attiva solo dove l'app è pubblicata come sito */
if ("serviceWorker" in navigator && /(\.github\.io|^localhost)$/.test(location.hostname)) { const vecchia = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener("controllerchange", () => { if (vecchia) $("#agg").hidden = false }); $("#agg").onclick = () => location.reload();
navigator.serviceWorker.register("sw.js", { updateViaCache:"none" }).then(() => navigator.serviceWorker.ready).then(() => { pronta = true; const o = $("#offline"); if (o) o.hidden = false }).catch(() => {}) }
window.Q = { archivio, TOT, apri, genera, stato:() => P, muoviQuota, pesca, imposta:p => { P = p } };
}
