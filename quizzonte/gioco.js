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
let P = null, timer = 0, vistaTemi = "piccoli";

/* ---------- archivio ---------- */
const archivio = {};
for (const a in DOMANDE) for (const t in DOMANDE[a]) for (const d of [1, 2, 3]) archivio[a + t + d] = DOMANDE[a][t][d].trim().split("\n").filter(Boolean).map((r, i) => ({ id:a[0] + t + d + "." + i, r, t, d }));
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
function pesca(g) {
  const lista = temi[g.tipo], usati = P.temiVisti[g.tipo] || [], scelti = lista.filter(t => !usati.includes(t)), t = caso(scelti.length ? scelti : lista);
  P.temiVisti[g.tipo] = scelti.length > 1 ? [...usati, t] : lista.length > 1 ? [t] : [];
  let D; const k = g.tipo + t + g.liv, l = archivio[k];
  if (DOMANDE[g.tipo][t].gen && (!l.length || Math.random() < .65)) D = genera(g.liv);
  else { let nuove = l.filter(v => !viste[v.id]); if (!nuove.length) { l.forEach(v => delete viste[v.id]); nuove = l } const v = caso(nuove); viste[v.id] = 1; scrivi("viste", viste); D = apri(v) }
  return { ...D, tema:t, fig:g.tipo == "piccoli" && g.liv == 1, via:[] };
}

/* ---------- suoni e voce ---------- */
let ac; const nota = (f, t0, d, tipo = "triangle", v = .16, f2) => { if (!audio) return; try { ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + t0; o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02) } catch {} };
const suono = { tocco:() => nota(520, 0, .07, "sine", .1, 760), si:() => { [523, 659, 784, 1047].forEach((f, i) => nota(f, i * .075, .32)); nota(180, .05, .7, "sawtooth", .03, 520) }, no:() => { nota(300, 0, .25, "triangle", .15, 200); nota(210, .18, .4, "triangle", .15, 120) }, turno:() => [392, 523].forEach((f, i) => nota(f, i * .1, .25)), fine:() => [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => nota(f, i * .13, i == 7 ? .9 : .22)) };
let voceIt; const cercaVoce = () => { try { voceIt = speechSynthesis.getVoices().filter(v => /^it/i.test(v.lang)).sort((a, b) => b.localService - a.localService)[0] } catch {} }; cercaVoce(); try { speechSynthesis.onvoiceschanged = cercaVoce } catch {}
const zitto = () => { try { speechSynthesis.cancel() } catch {} };
const parla = s => { if (!audio) return; try { zitto(); const u = new SpeechSynthesisUtterance(s.replace(/[\p{Extended_Pictographic}\u200d\ufe0f"«»]/gu, " ").replace("−", "meno").replace("×", "per").replace(/(\d) : (\d)/, "$1 diviso $2")); u.lang = "it-IT"; if (voceIt) u.voice = voceIt; u.rate = .95; u.pitch = 1.08; speechSynthesis.speak(u) } catch {} };
const leggiDom = () => { const D = P.D; parla(D.q + (D.fig || D.vf ? "" : " ... " + D.o.filter((_, i) => !D.via.includes(i)).map(o => o.t).join(", ... "))) };

/* ---------- schermate ---------- */
const pil = (g, el = "span", at = "") => `<${el} class="pil" style="--c:${Scena.COL[g.colore]};background-image:url(${Scena.avatar[g.animale] || ""})" ${at}></${el}>`;
const btnAudio = () => `<button class="tondo" data-a="audio" aria-label="${audio ? "Spegni audio e voce" : "Accendi audio e voce"}">${svg(audio ? "voce" : "muto")}</button>`;
let schermo = "";
function mostra(nome, html, { foglio = true, su = "", tieni } = {}) {
  const c = pan.querySelector(".corpo"), y = tieni && c ? c.scrollTop : 0; if (!tieni) { pan.classList.remove("entra"); void pan.offsetWidth; pan.classList.add("entra") }
  schermo = nome; pan.classList.toggle("foglio", foglio); pan.innerHTML = html; testata.innerHTML = su; logo.hidden = nome != "home"; if (y) pan.querySelector(".corpo").scrollTop = y;
  Scena.home(nome == "home"); Scena.festa(nome == "fine"); inquadra();
}
const inquadra = () => { const l = innerHeight <= 520 && innerWidth > innerHeight, h = pan.offsetHeight; if (l) return Scena.copri(0, pan.offsetWidth); Scena.copri(Math.min(innerHeight - 110, h - (schermo == "home" ? logo.offsetHeight + 40 : Math.max(0, Math.min(50, (innerHeight - h - 160) * .35))))) };
new ResizeObserver(() => inquadra()).observe(pan); addEventListener("resize", inquadra);

let pronta = false;
function home() {
  fermaTempo(); zitto(); P = null; const s = leggi("partita", null); Scena.squadra(gioc); Scena.punti(gioc.map((_, i) => i * 50)); Scena.cielo(.56);
  mostra("home", `<div class="nudo">${s ? `<button class="gr g" data-a="riprendi">Riprendi il volo</button>` : ""}<button class="gr" data-a="equipaggio">${s ? "Nuova partita" : "Gioca"}</button><button class="gr b" data-a="temi">Scegli gli argomenti</button><div id="offline" ${pronta ? "" : "hidden"}>Pronta per la modalità aereo</div></div>`, { foglio:false, su:`<span></span>${btnAudio()}` });
}
const seg = (voci, val, az) => `<div class="seg">${voci.map(([v, n, s]) => `<button data-a="${az}" data-v="${v}" aria-pressed="${v == val}">${n}${s ? `<small>${s}</small>` : ""}</button>`).join("")}</div>`;
function equipaggio(tieni) {
  if (!tieni) { Scena.squadra(gioc); Scena.punti(gioc.map((_, i) => i * 50)); Scena.cielo(.3) }
  mostra("equipaggio", `<div class="corpo"><h2>Chi sale a bordo?</h2><p class="sotto">Ognuno riceve domande adatte a sé. Tocca il pilota per cambiarlo.</p>
  ${gioc.map((g, i) => `<section class="card" data-i="${i}"><div class="riga">${pil(g, "button", 'data-a="pilota" aria-label="Cambia pilota"')}<input class="nome" id="nome${i}" maxlength="14" value="${esc(g.nome)}" aria-label="Nome" autocomplete="off">${gioc.length > 1 ? `<button class="x" data-a="togli" aria-label="Togli ${esc(g.nome)}">${svg("x")}</button>` : ""}</div>
  ${seg([["piccoli", "Bambino"], ["grandi", "Adulto"]], g.tipo, "tipo")}${seg([1, 2, 3].map(l => [l, LIVS[l - 1], g.tipo == "piccoli" ? LIV.piccoli[l - 1] : ""]), g.liv, "liv")}</section>`).join("")}
  ${gioc.length < 6 ? `<button class="agg" data-a="aggiungi">${svg("piu")}Aggiungi giocatore</button>` : ""}
  <div class="opz"><span>Domande a testa</span>${seg([[5, 5], [10, 10], [15, 15]], opz.quante, "quante")}</div>
  <div class="opz"><span>Tempo<br><small>non per i 3-5 anni</small></span>${seg([[0, "Libero"], [1, "30 secondi"]], +opz.tempo, "tempo")}</div>
  <div class="arg"><span>Argomenti scelti: ${[...new Set(gioc.map(g => g.tipo))].map(t => `${temi[t].length} ${t == "grandi" ? "adulti" : "bambini"}`).join(", ")}</span><button class="link" data-a="temi">Cambia</button></div></div>
  <div class="piede"><button class="gr b s" data-a="home">Indietro</button><button class="gr" data-a="via">Decolla!</button></div>`, { su:`<span></span>${btnAudio()}`, tieni });
}
let daDove = "home";
function pagTemi(tieni) {
  const l = Object.keys(DOMANDE[vistaTemi]), s = temi[vistaTemi]; if (!tieni) Scena.cielo(.4);
  mostra("temi", `<div class="corpo"><h2>Argomenti</h2><p class="sotto">Accendi quelli che ti piacciono. Bambini e adulti hanno liste separate.</p>${seg([["piccoli", "Bambini"], ["grandi", "Adulti"]], vistaTemi, "lista")}
  <div class="temi">${l.map((t, i) => `<button class="tema" style="--c:${TINTE[i % 7]}" data-a="tema" data-v="${t}" aria-pressed="${s.includes(t)}"><i>${ICONE[t]}</i>${DOMANDE[vistaTemi][t].nome}<u>${svg("ok")}</u></button>`).join("")}</div>
  <button class="link" data-a="tutti">${s.length == l.length ? "Tienine solo tre a caso" : "Accendi tutti"}</button></div><div class="piede"><button class="gr" data-a="temiok">Fatto</button></div>`, { su:`<span></span>${btnAudio()}`, tieni });
}

/* ---------- partita ---------- */
const salva = () => scrivi("partita", P);
const G = () => P.g[P.turno];
function inizia() { P = { g:gioc.map(g => ({ ...g, nome:g.nome.trim() || "Pilota", punti:0, fila:0, giuste:0, meta:1, cambia:1 })), turno:0, giro:0, quante:opz.quante, tempo:opz.tempo, temiVisti:{}, D:null }; Scena.squadra(P.g); aggiornaScena(); passa() }
function aggiornaScena() { Scena.turno(P.turno); Scena.punti(P.g.map(g => g.punti)); Scena.cielo(Math.min(1, (P.giro * P.g.length + P.turno) / Math.max(1, P.quante * P.g.length - 1))) }
const su = () => `<div class="chi">${pil(G())}<div><b>${esc(G().nome)}</b><small>${G().punti} punti, ${P.giro + 1} di ${P.quante}</small></div></div><div style="display:flex;gap:8px">${btnAudio()}<button class="tondo" data-a="esci" aria-label="Esci dalla partita">${svg("x")}</button></div>`;
function passa() {
  P.D = null; salva(); aggiornaScena(); if (P.g.length == 1) return domanda(); const g = G(); suono.turno();
  mostra("passa", `<div class="corpo passa">${pil(g)}<h2>Tocca a ${esc(g.nome)}!</h2><p class="sotto" style="margin:4px 0 0">Passa il telefono</p></div><div class="piede"><button class="gr" data-a="domanda">Sono pronto</button></div>`, { su:su() });
  if (g.tipo == "piccoli") parla(`Tocca a ${g.nome}!`);
}
function domanda() { if (!P.D) P.D = pesca(G()); salva(); disegna(); leggiAuto(); avviaTempo() }
const leggiAuto = () => { if (G().tipo == "piccoli" && G().liv < 3) setTimeout(() => schermo == "domanda" && !P.D.fatta && leggiDom(), 350) };
function disegna(tieni) {
  const D = P.D, g = G(), num = D.o.every(o => /^\d+$/.test(o.t)) && !D.fig, F = D.fatta;
  const r = D.o.map((o, i) => { const cl = F ? (o.ok ? "si" : D.data == i ? "ko" : "no") : D.via.includes(i) ? (D.data == i ? "ko" : "no") : ""; let corpo; if (D.fig) { const m = o.t.match(/^(.*\p{L}) (\S+)$/u); corpo = o.h || (m && /\p{Extended_Pictographic}/u.test(m[2]) ? `${m[2]}<span>${m[1]}</span>` : o.t) } else corpo = esc(o.t);
    return `<button class="r ${cl} ${o.num ? "num" : ""}" style="--c:${["#1673d1", "#d93425", "#7d3fd1", "#c2541b"][i]}" data-a="risp" data-v="${i}" ${F || D.via.includes(i) ? "disabled" : ""}>${corpo}${F && o.ok ? `<em>${svg("ok")}</em>` : ""}</button>` }).join("");
  const frase = F ? `<p class="esito" role="status" style="color:${F == 1 ? "var(--verde)" : "var(--rosso)"}">${D.frase}</p>` : "";
  mostra("domanda", `<div class="corpo">${frase}${P.tempo && !D.fig && !F ? '<div id="tempo"><i></i></div>' : ""}<p class="dom ${g.tipo == "piccoli" ? "k" : ""}">${esc(D.q)}</p>${D.vis ? `<div class="vis">${D.vis}</div>` : ""}<div class="ris ${D.fig && !D.vf ? "f" : D.vf || num ? "q" : ""}">${r}</div>${F && D.fatto ? `<p class="fatto">${esc(D.fatto)}</p>` : ""}</div>
  <div class="piede">${F ? `<button class="gr" data-a="avanti">${ultima() ? "Vedi chi ha vinto" : "Avanti"}</button>` : `<div class="jol" style="flex:1"><button data-a="leggi">${svg("voce")}Ascolta</button>${D.fig ? "" : `${D.o.length > 2 ? `<button data-a="meta" ${g.meta && !D.via.length ? "" : "disabled"}>${svg("meta")}Metà</button>` : ""}<button data-a="cambia" ${g.cambia ? "" : "disabled"}>${svg("giro")}Cambia</button>`}</div>`}</div>`, { su:su(), tieni });
}
const ultima = () => P.giro == P.quante - 1 && P.turno == P.g.length - 1;
function chiudi(ok, scaduto) {
  const D = P.D, g = G(); fermaTempo(); D.fatta = ok ? 1 : 2; const giusta = D.o.find(o => o.ok);
  if (ok) { g.fila++; g.giuste++; const p = D.via.length && D.data != null && D.fig ? 50 : 100 + Math.min(3, g.fila - 1) * 20; g.punti += p; D.frase = `${caso(["Esatto!", "Bravissimo!", "Che volo!", "Perfetto!", "Centro!"].filter(x => g.tipo == "piccoli" || x != "Bravissimo!"))} +${p}`; suono.si(); Scena.punti(P.g.map(x => x.punti)); Scena.giusta() }
  else { g.fila = 0; D.frase = scaduto ? "Tempo scaduto!" : caso(["Vuoto d'aria!", "Quasi!", "Un po' di turbolenza!"]); suono.no(); Scena.sbagliata() }
  salva(); disegna(true); const c = pan.querySelector(".corpo"); c.scrollTop = 0; if (g.tipo == "piccoli" && g.liv < 3) setTimeout(() => parla(ok ? caso(["Bravissimo!", "Evviva, giusto!", "Che volo!"]) : D.fig ? "Era un po' difficile!" : `La risposta era: ${giusta.t}`), 500);
}
function risposta(i) {
  const D = P.D; if (D.fatta) return; const ok = !!D.o[i].ok;
  if (!ok && D.fig && !D.vf && !D.via.length) { D.via.push(i); D.data = i; suono.no(); Scena.sbagliata(); parla("Riprova!"); salva(); return disegna(true) } // i più piccoli hanno una seconda possibilità
  if (!(D.fig && ok && D.via.length)) D.data = i; chiudi(ok);
}
function avanti() { if (!P.D?.fatta) return; if (ultima()) return finale(); P.turno++; if (P.turno >= P.g.length) { P.turno = 0; P.giro++ } passa() }
function finale() {
  scrivi("partita", null); fermaTempo(); zitto(); const cl = P.g.map((g, i) => ({ ...g, i })).sort((a, b) => b.punti - a.punti), pari = cl.filter(g => g.punti == cl[0].punti); Scena.turno(cl[0].i); Scena.cielo(1); suono.fine();
  const tit = P.g.length == 1 ? `${cl[0].giuste} su ${P.quante}, atterraggio riuscito!` : pari.length > 1 ? "Pareggio in volo!" : `Vince ${esc(cl[0].nome)}!`;
  mostra("fine", `<div class="corpo"><h2 style="text-align:center;margin-bottom:14px">${tit}</h2>${cl.map(g => `<div class="cl ${g.punti == cl[0].punti ? "uno" : ""}">${pil(g)}<div><b>${esc(g.nome)}</b><small>${g.giuste} giuste su ${P.quante}</small></div><strong>${g.punti}</strong></div>`).join("")}</div><div class="piede"><button class="gr b s" data-a="home">Home</button><button class="gr" data-a="via">Rivincita</button></div>`, { su:`<span></span>${btnAudio()}` });
  Scena.giusta(); if (P.g.length > 1 && pari.length == 1) setTimeout(() => parla(`Vince ${cl[0].nome}!`), 1300);
}
let resto = 0, ultimo = 0; const fermaTempo = () => { clearInterval(timer); timer = 0 };
function avviaTempo() { fermaTempo(); if (!P.tempo || P.D.fig || P.D.fatta) return; resto = 30; ultimo = performance.now(); timer = setInterval(() => { const o = performance.now(); if (!document.hidden) resto -= Math.min(1, (o - ultimo) / 1000); ultimo = o; const b = $("#tempo i"); if (b) b.style.transform = `scaleX(${Math.max(0, resto / 30)})`; if (resto <= 0) chiudi(false, true) }, 100) }

/* ---------- comandi ---------- */
const salvaG = () => scrivi("giocatori", gioc);
const azioni = {
  home, riprendi() { P = leggi("partita", null); if (!P) return home(); Scena.squadra(P.g); aggiornaScena(); if (P.D) { disegna(); avviaTempo(); if (!P.D.fatta) leggiAuto() } else passa() },
  equipaggio:() => equipaggio(), temi() { daDove = schermo; if (!gioc.some(g => g.tipo == vistaTemi)) vistaTemi = gioc[0].tipo; pagTemi() }, temiok:() => daDove == "equipaggio" ? equipaggio() : home(),
  audio(b) { audio = !audio; scrivi("audio", audio); if (!audio) zitto(); else suono.tocco(); b.outerHTML = btnAudio() },
  pilota(b, i) { const g = gioc[i]; g.colore = (g.colore + 1) % 6; g.animale = Scena.ANIMALI[(Scena.ANIMALI.indexOf(g.animale) + 1) % 6]; let k = 0; while (k++ < 6 && gioc.some((x, j) => j != i && x.animale == g.animale)) { g.colore = (g.colore + 1) % 6; g.animale = Scena.ANIMALI[(Scena.ANIMALI.indexOf(g.animale) + 1) % 6] } salvaG(); equipaggio(true); Scena.squadra(gioc); Scena.punti(gioc.map((_, j) => j * 50)); Scena.turno(i) },
  togli(b, i) { gioc.splice(i, 1); salvaG(); equipaggio(true); Scena.squadra(gioc) },
  aggiungi() { let k = 0; while (gioc.some(g => g.animale == Scena.ANIMALI[k])) k++; const g = nuovo(gioc.length % 2 ? "grandi" : "piccoli", k); g.nome = "Pilota " + (gioc.length + 1); gioc.push(g); salvaG(); equipaggio(true); Scena.squadra(gioc); Scena.turno(gioc.length - 1) },
  tipo(b, i, v) { gioc[i].tipo = v; if (["Grandi", "Piccoli"].includes(gioc[i].nome)) gioc[i].nome = v == "grandi" ? "Grandi" : "Piccoli"; salvaG(); equipaggio(true) }, liv(b, i, v) { gioc[i].liv = +v; salvaG(); equipaggio(true) },
  quante(b, i, v) { opz.quante = +v; scrivi("opzioni", opz); equipaggio(true) }, tempo(b, i, v) { opz.tempo = !!+v; scrivi("opzioni", opz); equipaggio(true) },
  lista(b, i, v) { vistaTemi = v; pagTemi(true) }, tema(b, i, v) { const s = temi[vistaTemi]; if (s.includes(v)) { if (s.length > 1) s.splice(s.indexOf(v), 1) } else s.push(v); scrivi("temi", temi); pagTemi(true) },
  tutti() { const l = Object.keys(DOMANDE[vistaTemi]); temi[vistaTemi] = temi[vistaTemi].length == l.length ? mescola(l).slice(0, 3) : l; scrivi("temi", temi); pagTemi(true) },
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
if ("serviceWorker" in navigator && /(\.github\.io|^localhost)$/.test(location.hostname)) navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => { pronta = true; const o = $("#offline"); if (o) o.hidden = false }).catch(() => {});
window.Q = { archivio, TOT, apri, genera, stato:() => P };
}
