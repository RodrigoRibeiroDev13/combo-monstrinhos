const $ = s => document.querySelector(s),
      cv = $("#c"),
      c = cv.getContext("2d"),
      W = 480,
      H = 800,
      U = $("#ui"),
      PZ = $("#pz");

cv.width = W;
cv.height = H;

const EL = ["Fogo", "Raio", "Água", "Terra", "Planta"],
      EC = ["#ff5a3c", "#ffd23b", "#3a9bff", "#b8864f", "#46c964"],
      EG = ["🔥", "⚡", "💧", "⛰️", "🌿"],
      PW = ["Explosão", "Cura", "Chuva de cores", "Tempo extra"];

const BI = ["Deserto", "Universo", "Praia", "Montanha", "Selva", "Vulcão", "Geleira", "Pântano", "Pradaria", "Caverna", "Ilha", "Cidade"],
      AD = ["Dourado", "Sombrio", "Cristalino", "Tempestuoso", "Místico", "Selvagem"],
      sn = s => BI[s % 12] + " " + AD[(s / 12 | 0) % 6];

// Lista completa dos 100 monstrinhos com seus nomes base corretos e evoluções de Nível 2
const M = [
  ["Raposol", 3, 3, 3, "#ff8a3d", "#ffe6bf", "ETN", "Raposolar"],
  ["Thunder", 3, 2, 3, "#ffd93b", "#fff6c2", "LT", "Thunderwatt"],
  ["Pinguino", 4, 2, 2, "#3d5a8c", "#f3f6fb", "BF", "Polaris"],
  ["Lanudo", 5, 1, 1, "#f4efe6", "#ffc4d6", "H", "Lanudão"],
  ["Folhagato", 4, 2, 2, "#6fcf6f", "#e4f7c8", "ETP", "Folgato"],
  ["Galinho", 3, 2, 3, "#ffe066", "#fff7d1", "BW", "Galudo"],
  ["Cometinha", 4, 3, 3, "#8a63e0", "#d9c9ff", "AT", "Cometão"],
  ["Patolino", 4, 2, 2, "#ffd23f", "#3aa0ff", "BW", "Patalhão"],
  ["Lobinho", 5, 3, 3, "#8e98a8", "#e3e8ef", "ET", "Lobão"],
  ["Monkey", 4, 3, 3, "#9c6a3c", "#f0d3a6", "T", "Marineiser"],
  ["Dunagato", 5, 3, 2, "#d9b06a", "#f6e3bb", "ET", "DunGato Master"],
  ["Luanimal", 5, 3, 3, "#2c3a78", "#8fa2ff", "EW", "Luastral"],
  ["Lulinha", 5, 3, 2, "#ff7fa8", "#ffd3e2", "FA", "Lulão"],
  ["Cabritão", 6, 3, 2, "#efe8dc", "#b99a6a", "HE", "Cabritoz"],
  ["Sapinho", 5, 2, 2, "#4fbf6a", "#d6f5a8", "A", "Sapo Rex"],
  ["Escorpito", 6, 4, 2, "#b5472f", "#f0a07a", "AS", "Escorpion"],
  ["Nebulinho", 6, 3, 2, "#c27bd8", "#8fe1ff", "A", "Nebulão"],
  ["Caranguito", 7, 3, 1, "#e8504a", "#ffb199", "HS", "Carangão"],
  ["Yetito", 7, 3, 2, "#e8f2ff", "#9ec7ff", "EL", "Yetão"],
  ["Javalito", 7, 4, 2, "#7a5a45", "#d8b99a", "HT", "Javalão"],
  ["Cactinho", 7, 3, 1, "#58b85b", "#c8f08f", "SP", "Cactão"],
  ["Astrolhão", 7, 4, 3, "#3fd0e0", "#c1f6ff", "FA", "Astral"],
  ["Focão", 8, 3, 1, "#7f96ad", "#dfe9f2", "F", "Focaz"],
  ["Falcão", 7, 4, 3, "#a2744a", "#f4e2c4", "BW", "Falcão Real"],
  ["Borboletinha", 6, 4, 3, "#ff9a3d", "#ffe08a", "WA", "Borboletona"],
  ["Areião", 9, 4, 1, "#c9a56b", "#e9d6a8", "S", "Areia Master"],
  ["Draquinho", 8, 5, 3, "#6b3fd1", "#c6a8ff", "HWT", "Dragão Supremo"],
  ["Baleinho", 10, 4, 1, "#2f7fd8", "#bfe0ff", "FT", "Baleão"],
  ["Pedrão", 10, 4, 1, "#8a8f98", "#c5cad3", "SH", "Pedregulho"],
  ["Tucanito", 8, 5, 3, "#2a2a33", "#ff9a2e", "BW", "Tucano Rex"],
  ["Miragito", 5, 5, 1, "#d45494", "#f6cbd1", "AT", "Miragem"],
  ["Orbito", 7, 4, 3, "#d47854", "#f6e7cb", "A", "Orbi Master"],
  ["Conchinha", 9, 3, 2, "#ccd454", "#e4f6cb", "S", "Concha Master"],
  ["Corvix", 9, 5, 3, "#2b2540", "#8f7bd6", "BW", "Corvão"],
  ["Cipozinho", 8, 5, 3, "#54d4a5", "#cbf6f6", "TP", "Cipão"],
  ["Camelino", 5, 4, 2, "#549fd4", "#cbd5f6", "T", "Camelão"],
  ["Galaxinho", 8, 3, 1, "#6d54d4", "#e3cbf6", "AW", "Galáctico"],
  ["Estrelamar", 10, 6, 3, "#d254d4", "#f6cbe7", "F", "Estrela Suprema"],
  ["Alpinho", 7, 5, 2, "#d45472", "#f6d0cb", "EL", "Alpão"],
  ["Orquídeo", 9, 4, 1, "#d49a54", "#f6f2cb", "P", "Orquídea Master"],
  ["Fenekito", 6, 3, 3, "#a9d454", "#d8f6cb", "LT", "Fenekão"],
  ["Meteorito", 8, 6, 2, "#54d463", "#cbf6df", "S", "Meteoro"],
  ["Marolo", 10, 5, 1, "#54d4c7", "#cbebf6", "FT", "Marolão"],
  ["Cabreiro", 7, 4, 3, "#547cd4", "#cdcbf6", "HE", "Cabra Master"],
  ["Gorilito", 9, 3, 2, "#9054d4", "#eecbf6", "T", "Gorilão"],
  ["Escarabito", 6, 6, 1, "#d454b4", "#f6cbdc", "HS", "Escaravelho"],
  ["Quasarito", 8, 5, 3, "#d45854", "#f6dccb", "HA", "Quasar"],
  ["Polvito", 10, 4, 2, "#d4bd54", "#eef6cb", "A", "Polvão"],
  ["Gélido", 8, 3, 1, "#87d454", "#cdf6cb", "S", "Geleira Master"],
  ["Jaguarito", 10, 6, 3, "#54d485", "#cbf6eb", "ET", "Jaguar Supremo"],
  ["Serpelo", 7, 5, 2, "#54bfd4", "#cbdff6", "T", "Serpente Master"],
  ["Lunalu", 9, 4, 1, "#545ad4", "#d8cbf6", "LT", "Lua Master"],
  ["Tubarinho", 11, 3, 3, "#b254d4", "#f6cbf2", "F", "Tubarão Branco"],
  ["Penhasco", 8, 6, 2, "#d45492", "#f6cbd0", "SH", "Penha Master"],
  ["Preguito", 10, 5, 1, "#d47a54", "#f6e7cb", "E", "Preguiça Master"],
  ["Solzito", 7, 4, 3, "#c9d454", "#e3f6cb", "N", "Solar Master"],
  ["Auroro", 9, 3, 2, "#65d454", "#cbf6d5", "WN", "Aurora Master"],
  ["Gaivotinho", 11, 6, 1, "#54d4a7", "#cbf5f6", "BW", "Gaivota Master"],
  ["Rochedo", 8, 5, 3, "#549cd4", "#cbd4f6", "SH", "Rocha Master"],
  ["Tamanduzito", 10, 4, 2, "#6f54d4", "#e4cbf6", "T", "Tamanduá Master"],
  ["Tamarino", 8, 4, 1, "#d454d4", "#f6cbe6", "T", "Tamari Master"],
  ["Pulsino", 10, 7, 3, "#d4546f", "#f6d1cb", "AF", "Pulsar"],
  ["Tartaruguito", 12, 6, 2, "#d49c54", "#f6f3cb", "S", "Tartaruga Suprema"],
  ["Condorzito", 9, 5, 1, "#a7d454", "#d7f6cb", "BW", "Condor Master"],
  ["Araríto", 11, 4, 3, "#54d465", "#cbf6e0", "BW", "Arara Master"],
  ["Oasito", 8, 7, 2, "#54d4c9", "#cbeaf6", "P", "Oásis Master"],
  ["Eclipso", 10, 6, 1, "#547ad4", "#cecbf6", "HN", "Eclipse"],
  ["Hipocampo", 12, 5, 3, "#9254d4", "#efcbf6", "FT", "Hipocampo Master"],
  ["Marmotinha", 9, 4, 2, "#d454b2", "#f6cbdb", "ET", "Marmota Master"],
  ["Rãozita", 11, 7, 1, "#d45a54", "#f6ddcb", "A", "Rã Master"],
  ["Poeirinha", 8, 6, 3, "#d4bf54", "#eef6cb", "AF", "Poeira Master"],
  ["Cosmolho", 10, 5, 2, "#85d454", "#ccf6cb", "AW", "Cosmo Master"],
  ["Arraíto", 13, 4, 1, "#54d487", "#cbf6ec", "FT", "Arraia Master"],
  ["Lincelo", 10, 7, 3, "#54bdd4", "#cbdff6", "ET", "Lince Master"],
  ["Beijito", 12, 6, 2, "#5458d4", "#d9cbf6", "BW", "Beija-flor Master"],
  ["Vipiro", 9, 5, 1, "#b454d4", "#f6cbf1", "AT", "Vipiro Master"],
  ["Astronil", 11, 4, 3, "#d45490", "#f6cbd0", "HA", "Astronil Master"],
  ["Corálio", 13, 7, 2, "#d47c54", "#f6e8cb", "SP", "Coral Master"],
  ["Nevasca", 10, 6, 1, "#c7d454", "#e2f6cb", "LT", "Nevasca Master"],
  ["Cogumelito", 12, 5, 3, "#63d454", "#cbf6d5", "P", "Cogumelo Master"],
  ["Calorino", 9, 4, 2, "#54d4a9", "#cbf5f6", "NT", "Calor Master"],
  ["Fotonzinho", 11, 7, 1, "#549ad4", "#cbd3f6", "N", "Fóton Master"],
  ["Medusito", 13, 6, 3, "#7254d4", "#e4cbf6", "AF", "Medusa Master"],
  ["Avalancho", 10, 5, 2, "#d454d2", "#f6cbe6", "H", "Avalanche Master"],
  ["Onçarino", 13, 4, 1, "#d4546d", "#f6d2cb", "ET", "Onça Master"],
  ["Dromedão", 10, 7, 3, "#d49f54", "#f6f3cb", "HT", "Dromeda Master"],
  ["Nebulão", 12, 6, 2, "#a5d454", "#d7f6cb", "AF", "Nebulosa Master"],
  ["Sirizinho", 14, 5, 1, "#54d467", "#cbf6e1", "HS", "Siri Master"],
  ["Camurça", 11, 4, 3, "#54d4cc", "#cbe9f6", "HE", "Camurça Master"],
  ["Mandrilho", 13, 7, 2, "#5478d4", "#cecbf6", "HT", "Mandril Master"],
  ["Brasito", 11, 5, 1, "#9454d4", "#f0cbf6", "NT", "Brasa Master"],
  ["Faíscon", 12, 6, 2, "#d454b0", "#f6cbda", "LA", "Faísca Master"],
  ["Ondulo", 9, 7, 3, "#d45c54", "#f6ddcb", "FT", "Ondulação Master"],
  ["Terrão", 10, 5, 1, "#d4c154", "#edf6cb", "SH", "Terra Master"],
  ["Ramalho", 11, 6, 2, "#83d454", "#cbf6cb", "EP", "Rama Master"],
  ["Vulcanito", 12, 7, 3, "#54d489", "#cbf6ec", "HN", "Vulcão Supremo"],
  ["Trovejo", 9, 5, 1, "#54bad4", "#cbdef6", "WA", "Trovejante"],
  ["Marejo", 10, 6, 2, "#5456d4", "#dacbf6", "FA", "Marejante"],
  ["Montanhão", 11, 7, 3, "#b654d4", "#f6cbf0", "HS", "Montanha Master"],
  ["Florzito", 12, 5, 1, "#d4548d", "#f6cbcf", "PT", "Flor Master"]
];

function dm(x, m, px, py, s, sil, evoLv) {
  const isEvo = evoLv >= 2;
  const col = sil ? "#2a2f3d" : (isEvo ? "#ffd23b" : m[4]),
        c2 = sil ? col : m[5],
        h = k => m[6].includes(k),
        OL = "rgba(25,18,45,.85)",
        o = !sil;
  
  x.save();
  x.translate(px, py);
  x.scale(s, s);
  x.fillStyle = col;
  x.strokeStyle = OL;
  x.lineWidth = 1.8;
  x.lineJoin = "round";

  const tri = (a, b, c, d, e, g) => {
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(c, d);
    x.lineTo(e, g);
    x.closePath();
    x.fill();
    o && x.stroke();
  };

  const el = (a, b, rx, ry, r, n) => {
    x.beginPath();
    x.ellipse(a, b, rx, ry, r || 0, 0, 7);
    x.fill();
    o && !n && x.stroke();
  };

  if (h("W")) { x.fillStyle = c2; el(-19, -3, 12, 7, -.5); el(19, -3, 12, 7, .5); x.fillStyle = col; }
  if (h("T")) { el(16, 8, 10, 6, -.6); x.fillStyle = c2; el(22, 3, 4.5, 3.5, -.6); x.fillStyle = col; }
  if (h("E")) { tri(-14, -4, -11, -23, -3, -11); tri(14, -4, 11, -23, 3, -11); }
  if (h("L")) { el(-6, -20, 4.5, 11, -.2); el(6, -20, 4.5, 11, .2); }
  if (h("H")) { x.fillStyle = sil ? col : "#f3ead0"; tri(-10, -8, -13, -24, -3, -11); tri(10, -8, 13, -24, 3, -11); x.fillStyle = col; }
  if (h("F")) { tri(-14, 0, -28, -6, -25, 9); tri(14, 0, 28, -6, 25, 9); }
  if (h("S")) for (let k = -1; k <= 1; k++) tri(k * 8 - 4, -10, k * 8, -22, k * 8 + 4, -10);
  if (h("A")) {
    x.strokeStyle = col;
    x.lineWidth = 2.4;
    x.beginPath();
    x.moveTo(-5, -11); x.lineTo(-9, -23);
    x.moveTo(5, -11); x.lineTo(9, -23);
    x.stroke();
    x.strokeStyle = OL;
    x.lineWidth = 1.8;
    el(-9, -23, 3.4, 3.4);
    el(9, -23, 3.4, 3.4);
  }
  if (h("P")) { x.fillStyle = sil ? col : "#4cd964"; el(-4, -16, 3.4, 7.5, -.6); el(4, -16, 3.4, 7.5, .6); x.fillStyle = col; }
  if (h("N")) { x.fillStyle = sil ? col : "#ffb02e"; tri(-6, -11, 0, -27, 6, -11); x.fillStyle = col; }

  el(-7, 13, 5.5, 3.8);
  el(7, 13, 5.5, 3.8);
  el(0, 0, 16, 14);

  if (o) {
    x.save();
    x.beginPath();
    x.ellipse(0, 0, 16, 14, 0, 0, 7);
    x.clip();
    x.fillStyle = "rgba(0,0,0,.13)";
    x.beginPath();
    x.ellipse(5, 9, 18, 10, 0, 0, 7);
    x.fill();
    x.fillStyle = "rgba(255,255,255,.3)";
    x.beginPath();
    x.ellipse(-6, -8, 6, 3, -.5, 0, 7);
    x.fill();
    x.restore();
    x.fillStyle = col;
  }

  el(-15, 5, 4.5, 3.5, .5);
  el(15, 5, 4.5, 3.5, -.5);
  x.fillStyle = c2;
  el(0, 6, 9, 7, 0, 1);

  if (o) {
    x.fillStyle = "rgba(255,120,150,.55)";
    el(-10.5, 4, 3, 2, 0, 1);
    el(10.5, 4, 3, 2, 0, 1);
    x.fillStyle = "#fff";
    el(-5.5, -2, 4.5, 5.2);
    el(5.5, -2, 4.5, 5.2);
    x.fillStyle = "#1a1226";
    el(-5.2, -1.5, 3, 3.6, 0, 1);
    el(5.2, -1.5, 3, 3.6, 0, 1);
    x.fillStyle = "#fff";
    el(-4.3, -3, 1.2, 1.2, 0, 1);
    el(6.1, -3, 1.2, 1.2, 0, 1);
    if (h("B")) {
      x.fillStyle = "#ff9a2e";
      tri(-4, 3, 4, 3, 0, 10);
    } else {
      x.strokeStyle = "#1a1226";
      x.lineWidth = 1.2;
      x.beginPath();
      x.arc(0, 6, 2.5, .2, 2.9);
      x.stroke();
    }
  }
  x.restore();
}

const R = 8,
      C = 7,
      CS = 68,
      BX = 2,
      BY = 204,
      K = "combomonstrinhos_v2",
      def = () => ({ coins: 100, max: 1, own: [0], team: [0], xp: { 0: 0 }, items: { evoStone: 0 } });

let S = def(), G = null, tsOn = 0;
try {
  S = Object.assign(def(), JSON.parse(localStorage.getItem(K)) || {});
  if (!S.xp) S.xp = { 0: 0 };
  if (!S.items) S.items = { evoStone: 0 };
} catch (e) {}

const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} },
      ul = i => i * 10 + 1,
      pr = i => 60 + i * 35,
      cb = () => 1 + S.own.length * .02;

function show(h) {
  tsOn = 0;
  PZ.style.display = "none";
  U.innerHTML = h;
  U.style.padding = "";
  U.style.display = "block";
  U.scrollTop = 0;
}

// ---------- Telas e Menus ----------
function title() {
  if (G) G.on = 0;
  G = null;
  show(`<div id=ts><canvas id=tc width=480 height=720></canvas><div id=tt><h1>Combo<br>Monstrinhos</h1><p>Combine peças, use Habilidades e vença 1000 fases</p><button class=b id=go onclick=menu()>▶ Toque para começar</button></div></div>`);
  U.style.padding = "0";
  tsOn = 1;
  const tc = $("#tc");
  if (!tc) return;
  const x = tc.getContext("2d"),
        fl = [0, 33, 10, 50, 25, 77, 99, 64].map((i, k) => ({ i, x: 55 + k % 4 * 123, y: (k < 4 ? 120 : 610) + k * 8, p: k * 1.3 })),
        rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  
  (function f(t) {
    if (!tsOn) return;
    t /= 1000;
    const g = x.createLinearGradient(0, 0, 0, 720);
    g.addColorStop(0, "#1c2f7a");
    g.addColorStop(.55, "#ff8a5c");
    g.addColorStop(1, "#ffd27a");
    x.fillStyle = g;
    x.fillRect(0, 0, 480, 720);
    for (const o of fl) dm(x, M[o.i], o.x + Math.sin(t + o.p) * 14, o.y + Math.cos(t * 1.3 + o.p) * 10, 1.9, 0, 1);
    if (!rm) requestAnimationFrame(f);
  })(0);
}

function menu() {
  if (G) G.on = 0;
  show(`<h2>🧩 Combo Monstrinhos</h2><p class=m>🪙 ${S.coins} moedas · 💎 Pedras de Evolução: ${S.items.evoStone || 0}<br>Fase liberada ${S.max}/1000 · Monstrinhos ${S.own.length}/100</p>
   <button class=b onclick=start(S.max)>▶ Continuar (fase ${S.max})</button>
   <button class=b onclick=lv()>🗺 Fases</button>
   <button class=b onclick=dex()>📖 Inventário & Equipe</button>
   <button class=b onclick=shop()>🛒 Loja</button>
   <button class=b onclick=exportSave()>💾 Baixar Arquivo de Save</button>
   <button class=b onclick=document.getElementById('importFile').click()>📂 Carregar Arquivo de Save</button>
   <input type=file id=importFile style=display:none accept=.json onchange=importSave(event)>
   <button class=b style="background:#4a2330" onclick=reset(this)>Apagar progresso</button>
   <p class=m>Troque peças vizinhas para formar linhas de 3 ou mais. O elemento fraco do inimigo causa 60% a mais de dano. Equipe monstrinhos para carregar a **Habilidade Especial** (toque nela quando estiver pronta!).</p>`);
}

function exportSave() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(S));
  const dlAnchor = document.createElement('a');
  dlAnchor.setAttribute("href", dataStr);
  dlAnchor.setAttribute("download", "combo_monstrinhos_save.json");
  document.body.appendChild(dlAnchor);
  dlAnchor.click();
  dlAnchor.remove();
}

function importSave(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed && typeof parsed.coins === 'number' && Array.isArray(parsed.own)) {
        S = Object.assign(def(), parsed);
        save();
        alert("Save carregado com sucesso!");
        menu();
      } else {
        alert("Arquivo de save inválido.");
      }
    } catch (err) {
      alert("Erro ao ler o arquivo de save.");
    }
  };
  reader.readAsText(file);
}

function reset(b) {
  if (b.dataset.s) {
    S = def();
    try { localStorage.removeItem(K); } catch (e) {}
    menu();
  } else {
    b.dataset.s = 1;
    b.textContent = "Toque de novo para confirmar";
  }
}

function lv(p) {
  if (p === undefined) p = (S.max - 1) / 15 | 0;
  p = Math.max(0, Math.min(66, p));
  let h = `<h2>Cenário ${p + 1}/67</h2><h3>${sn(p)}</h3>`;
  for (let i = 1; i <= 15; i++) {
    const L = p * 15 + i;
    if (L > 1000) break;
    h += `<button class=b ${L > S.max ? "disabled" : ""} onclick=start(${L})>${L % 15 == 0 ? "👑" : ""}${L}</button>`;
  }
  show(h + `<br><button class=b ${p < 1 ? "disabled" : ""} onclick=lv(${p - 1})>◀</button><button class=b ${p >= 66 ? "disabled" : ""} onclick=lv(${p + 1})>▶</button><button class=b onclick=lv()>Fase atual</button><button class=b onclick=menu()>← Voltar</button>`);
}

function shop() {
  show(`<h2>🛒 Loja de Itens</h2><p class=m>🪙 Suas moedas: ${S.coins}<br>Compre pedras para evoluir seus monstrinhos favoritos!</p>
   <div class=card>
     <div style="flex:1"><b>💎 Pedra de Evolução</b><br><span class=m>Necessária para subir o monstrinho para o nível 2 de evolução.</span><br><span class=tag>Preço: 🪙 150 moedas</span></div>
     <button class=b ${S.coins < 150 ? "disabled" : ""} onclick=buyItem("evoStone",150)>Comprar</button>
   </div>
   <button class=b onclick=menu()>← Voltar</button>`);
}

function buyItem(itemKey, cost) {
  if (S.coins >= cost) {
    S.coins -= cost;
    S.items[itemKey] = (S.items[itemKey] || 0) + 1;
    save();
    shop();
  }
}

function dex(sc) {
  show(`<h2>📖 Inventário & Monstrinhos (${S.own.length}/100)</h2>
   <p class=m>Equipe ativa (até 3): ${S.team.map(i => {
     const m = M[i], lvl = S.xp[i] >= 100 ? 2 : 1;
     return (lvl >= 2 ? m[7] : m[0]) + " ⭐";
   }).join(", ")}<br>💎 Pedras de Evolução disponíveis: ${S.items.evoStone || 0}<br>Bônus de coleção: +${S.own.length * 2}% de dano.</p>
   ${M.map((m, i) => {
     const ok = S.max >= ul(i), ow = S.own.includes(i), it = S.team.includes(i);
     const xp = S.xp[i] || 0, lvl = xp >= 100 ? 2 : 1;
     const nameToShow = lvl >= 2 ? m[7] : m[0];
     return `<div class=card><canvas class=mc data-i=${i} width=80 height=80></canvas><div style="flex:1">
       <b>${nameToShow}</b> ${it ? "⭐" : ""}<br>
       <span class=tag>${ow ? (lvl >= 2 ? "✨ Evoluído (Nível 2)" : "Desbloqueado (Nível 1)") : "Liberado para compra"}</span><br>
       <span class=m>${EG[i % 5]} ${EL[i % 5]} · ❤ ${m[1] + (lvl-1)*2} · ⚔ ${m[2] + (lvl-1)*2}<br>XP: ${xp}/100 · Habilidade: ${PW[i % 4]}</span>
     </div>${ok ? (ow ? (lvl < 2 ? `<button class=b ${(S.items.evoStone || 0) > 0 ? "" : "disabled"} onclick=evolve(${i})>Evoluir (1 💎)</button>` : "") + `<br><button class=b onclick=tm(${i})>${it ? "Remover" : "Equipar"}</button>` : `<button class=b ${S.coins < pr(i) ? "disabled" : ""} onclick=bm(${i})>🪙 ${pr(i)}</button>`) : "🔒"}</div>`;
   }).join("")}<button class=b onclick=menu()>← Voltar</button>`);

  document.querySelectorAll(".mc").forEach(k => {
    const i = +k.dataset.i, xp = S.xp[i] || 0, lvl = xp >= 100 ? 2 : 1;
    dm(k.getContext("2d"), M[i], 40, 50, 1.6, S.max < ul(i), lvl);
  });
  U.scrollTop = sc || 0;
}

function evolve(i) {
  if ((S.items.evoStone || 0) > 0) {
    S.items.evoStone--;
    S.xp[i] = 100;
    save();
    dex(U.scrollTop);
  }
}

function tm(i) {
  const T = S.team, j = T.indexOf(i);
  if (j >= 0) {
    if (T.length > 1) T.splice(j, 1);
  } else {
    T.push(i);
    if (T.length > 3) T.shift();
  }
  save();
  dex(U.scrollTop);
}

function bm(i) {
  S.coins -= pr(i);
  S.own.push(i);
  if (!S.xp[i]) S.xp[i] = 0;
  tm(i);
}

// ---------- Lógica do Jogo ----------
function LV(L) {
  const s = (L - 1) / 15 | 0, boss = L % 15 == 0, n = Math.min(100, (L / 10 | 0) + 5);
  return {
    L, s, boss,
    em: boss ? n - 1 : (L * 7 + s * 3) % n,
    hp: Math.round((90 + L * 3) * (boss ? 2.2 : 1)),
    mv: 15 + (L / 200 | 0) + (boss ? 2 : 0),
    ed: (4 + L * .04) * (boss ? 1.5 : 1),
    ev: boss ? 2 : 3
  };
}

const mk = (t, r, k, y) => ({ t, x: k * CS, y: y === undefined ? r * CS : y, s: 1, d: 0 }),
      tx = (x, y, t, col) => G.fx.push({ x, y, t: .9, tx: t, c: col });

function start(L) {
  L = Math.min(1000, L);
  const v = LV(L),
        tm2 = S.team.map(i => {
          const lvl = (S.xp[i] || 0) >= 100 ? 2 : 1;
          return { i, m: M[i], e: i % 5, mt: 0, lvl };
        }),
        mh = 100 + tm2.reduce((a, t) => a + (t.m[1] + (t.lvl-1)*2) * 10, 0) + S.own.length * 2;
  
  G = { v, L, eh: v.hp, emx: v.hp, hp: mh, mh, mv: v.mv, tm: tm2, g: [], sel: null, cur: { r: 3, c: 3 }, kb: 0, ph: "idle", wt: 0, t: 0, fx: [], sk: 0, es: 0, tc: 0, cmb: 0, atk: 0, on: 1, pause: 0, drag: null, pr: null };
  fill();
  U.style.display = "none";
  PZ.style.display = "block";
}

function fill() {
  G.g = [];
  for (let r = 0; r < R; r++) {
    G.g[r] = [];
    for (let k = 0; k < C; k++) {
      let t;
      do t = Math.random() * 5 | 0;
      while ((k > 1 && G.g[r][k - 1].t == t && G.g[r][k - 2].t == t) || (r > 1 && G.g[r - 1][k].t == t && G.g[r - 2][k].t == t));
      G.g[r][k] = mk(t, r, k);
    }
  }
  if (!can()) fill();
}

function mt() {
  const s = new Set, g = G.g;
  for (let r = 0; r < R; r++) {
    for (let k = 0; k < C; k++) {
      const t = g[r][k].t;
      if (k < C - 2 && g[r][k + 1].t == t && g[r][k + 2].t == t) [0, 1, 2].forEach(d => s.add(r * C + k + d));
      if (r < R - 2 && g[r + 1][k].t == t && g[r + 2][k].t == t) [0, 1, 2].forEach(d => s.add((r + d) * C + k));
    }
  }
  return s;
}

function sw(r, k, r2, k2, q) {
  const g = G.g, a = g[r][k], b = g[r2][k2];
  if (q) {
    const t = a.t;
    a.t = b.t;
    b.t = t;
  } else {
    g[r][k] = b;
    g[r2][k2] = a;
  }
}

function can() {
  for (let r = 0; r < R; r++) {
    for (let k = 0; k < C; k++) {
      for (const [d, e] of [[0, 1], [1, 0]]) {
        const r2 = r + d, k2 = k + e;
        if (r2 >= R || k2 >= C) continue;
        sw(r, k, r2, k2, 1);
        const ok = mt().size > 0;
        sw(r, k, r2, k2, 1);
        if (ok) return 1;
      }
    }
  }
  return 0;
}

function swp(r, k, r2, k2) {
  if (G.ph != "idle" || G.mv <= 0) return;
  G.sel = null;
  sw(r, k, r2, k2);
  G.pr = [r, k, r2, k2];
  G.ph = "swap";
  G.wt = .18;
}

function dmg(d) {
  G.eh = Math.max(0, G.eh - d);
  G.es = .2;
  tx(W / 2, 100, "-" + d, "#fff");
}

function clear(q) {
  const s = q || mt();
  if (!s.size) return endT();
  G.cmb++;
  const n = [0, 0, 0, 0, 0];
  s.forEach(i => {
    const g = G.g[i / C | 0][i % C];
    n[g.t]++;
    g.d = 1;
  });
  const e0 = G.v.em % 5, w = (e0 + 2) % 5;
  let tot = 0;
  for (let e = 0; e < 5; e++) {
    if (n[e]) {
      const bn = G.tm.filter(t => t.e == e).reduce((a, t) => a + (t.m[2] + (t.lvl-1)*2) * 2, 0);
      tot += n[e] * (5 + bn) * (1 + .5 * (G.cmb - 1)) * cb() * (e == w ? 1.6 : e == e0 ? .6 : 1);
      G.tm.forEach(t => { if (t.e == e) t.mt = Math.min(8, t.mt + n[e]); });
    }
  }
  dmg(Math.round(tot));
  if (G.cmb > 1) tx(W / 2, BY + 230, "Combo x" + G.cmb, "#ffd23b");
  G.ph = "clear";
  G.wt = .22;
}

function fall() {
  for (let k = 0; k < C; k++) {
    const col = [];
    for (let r = R - 1; r >= 0; r--) if (!G.g[r][k].d) col.push(G.g[r][k]);
    const n = R - col.length;
    for (let r = R - 1, i = 0; r >= 0; r--, i++) {
      G.g[r][k] = i < col.length ? col[i] : mk(Math.random() * 5 | 0, r, k, (r - n) * CS);
    }
  }
  G.ph = "fall";
  G.wt = .32;
}

function endT() {
  G.ph = "idle";
  if (G.eh <= 0) return fin(1);
  if (G.atk) {
    G.atk = 0;
    if (G.tc % G.v.ev == 0) {
      const d = Math.round(G.v.ed);
      G.hp -= d;
      G.sk = .3;
      tx(W / 2, 190, "-" + d, "#ff6b6b");
      if (G.hp <= 0) return fin(0);
    }
  }
  if (G.mv <= 0) return fin(0);
  if (!can()) fill();
}

function sp(j) {
  const t = G.tm[j];
  if (!t || G.ph != "idle" || t.mt < 8) return;
  t.mt = 0;
  const k = t.i % 4;
  if (k == 0) {
    const directDmg = Math.round((80 + (t.m[2] + (t.lvl-1)*2) * 20) * cb());
    dmg(directDmg);
    tx(W / 2, BY + 200, "Habilidade Especial! -" + directDmg, "#ffb02e");
    endT();
  } else if (k == 1) {
    const h = Math.round(G.mh * .3);
    G.hp = Math.min(G.mh, G.hp + h);
    tx(W / 2, 190, "Habilidade de Cura! +" + h, "#4be37a");
  } else if (k == 2) {
    const w = (G.v.em % 5 + 2) % 5, s = new Set;
    for (let r = 0; r < R; r++) for (let q = 0; q < C; q++) if (G.g[r][q].t == w) s.add(r * C + q);
    G.cmb = 0;
    tx(W / 2, BY + 200, "Chuva Colorida!", "#8fe1ff");
    clear(s);
  } else {
    G.mv += 3;
    tx(W / 2, BY + 200, "Tempo Extra! +3 jogadas", "#8fe1ff");
  }
}

function fin(w) {
  G.on = 0;
  let co = 0;
  if (w) {
    co = 25 + Math.round(G.L * .5) + G.mv * 3 + (G.v.boss ? 100 : 0);
    S.coins += co;
    S.max = Math.max(S.max, Math.min(1000, G.L + 1));
    
    G.tm.forEach(t => {
      const currentXp = S.xp[t.i] || 0;
      S.xp[t.i] = Math.min(100, currentXp + 25);
    });
  }
  save();
  show(`<h2>${w ? "🎉 Fase " + G.L + " vencida!" : "💥 Derrota"}</h2><p>${w ? "Moedas: 🪙 " + co + " + XP para equipe!" : "Tente de novo ou evolua seus monstrinhos."}</p><p class=m>Total: 🪙 ${S.coins}</p>${w && G.L < 1000 ? `<button class=b onclick=start(${G.L + 1})>Próxima fase ▶</button>` : ""}<button class=b onclick=start(${G.L})>Repetir</button><button class=b onclick=dex()>Inventário</button><button class=b onclick=menu()>Menu</button>`);
}

function upd(dt) {
  G.t += dt;
  G.sk -= dt;
  G.es -= dt;
  for (let r = 0; r < R; r++) {
    for (let k = 0; k < C; k++) {
      const g = G.g[r][k], a = Math.min(1, dt * 14);
      g.x += (k * CS - g.x) * a;
      g.y += (r * CS - g.y) * a;
      if (g.d) g.s = Math.max(0, g.s - dt * 5);
    }
  }
  for (const f of G.fx) {
    f.t -= dt;
    f.y -= 30 * dt;
  }
  G.fx = G.fx.filter(f => f.t > 0);
  if (G.wt > 0 && (G.wt -= dt) <= 0) {
    const p = G.ph;
    if (p == "swap") {
      if (mt().size) {
        G.mv--;
        G.tc++;
        G.atk = 1;
        G.cmb = 0;
        clear();
      } else {
        sw(...G.pr);
        G.ph = "back";
        G.wt = .18;
      }
    } else if (p == "back") {
      G.ph = "idle";
    } else if (p == "clear") {
      fall();
    } else if (p == "fall") {
      clear();
    }
  }
}

const bar = (x, y, w, h, f, col) => {
  c.fillStyle = "#0007";
  c.fillRect(x, y, w, h);
  c.fillStyle = col;
  c.fillRect(x, y, w * Math.max(0, Math.min(1, f)), h);
};

function drw() {
  const v = G.v, h0 = (v.s % 12) * 30 + (v.s / 12 | 0) * 7, em = M[v.em], e0 = v.em % 5, w = (e0 + 2) % 5;
  c.save();
  if (G.sk > 0) c.translate((Math.random() - .5) * 10, 0);
  
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, `hsl(${h0},55%,30%)`);
  g.addColorStop(1, `hsl(${h0 + 30},60%,55%)`);
  c.fillStyle = g;
  c.fillRect(-10, 0, W + 20, H);
  
  c.fillStyle = "#0006";
  c.fillRect(-10, 0, W + 20, 38);
  c.fillStyle = "#fff";
  c.font = "bold 14px system-ui";
  c.textBaseline = "alphabetic";
  c.textAlign = "left";
  c.fillText(`Fase ${G.L} · ${sn(v.s)}`, 10, 24);
  c.textAlign = "right";
  c.fillText(`Jogadas ${G.mv}`, W - 50, 24);
  
  dm(c, em, W / 2, v.boss ? 112 : 100, (v.boss ? 3.4 : 2.6) + (G.es > 0 ? .2 : 0), 0, 1);
  c.textAlign = "center";
  c.fillText(`${EG[e0]} ${em[0]}${v.boss ? " 👑" : ""} · fraco a ${EG[w]}`, W / 2, 148);
  
  bar(90, 154, 300, 12, G.eh / G.emx, "#ff4d5e");
  bar(90, 172, 300, 10, G.hp / G.mh, "#4be37a");
  c.font = "11px system-ui";
  c.fillText(`❤ ${Math.max(0, G.hp)}/${G.mh}`, W / 2, 196);
  
  c.save();
  c.beginPath();
  c.rect(BX, BY, C * CS, R * CS);
  c.clip();
  
  for (let r = 0; r < R; r++) {
    for (let k = 0; k < C; k++) {
      c.fillStyle = (r + k) % 2 ? "rgba(0,0,0,.22)" : "rgba(0,0,0,.32)";
      c.fillRect(BX + k * CS, BY + r * CS, CS, CS);
    }
  }
  
  for (let r = 0; r < R; r++) {
    for (let k = 0; k < C; k++) {
      const q = G.g[r][k];
      if (q.s <= 0) continue;
      const px = BX + q.x + CS / 2, py = BY + q.y + CS / 2, rd = CS * .38 * q.s;
      c.fillStyle = EC[q.t];
      c.beginPath();
      c.arc(px, py, rd, 0, 7);
      c.fill();
      c.fillStyle = "rgba(255,255,255,.3)";
      c.beginPath();
      c.arc(px - rd * .3, py - rd * .35, rd * .4, 0, 7);
      c.fill();
      c.font = Math.round(CS * .4 * q.s) + "px system-ui";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "#fff";
      c.fillText(EG[q.t], px, py + 2);
      if (G.sel && G.sel[0] == r && G.sel[1] == k) {
        c.strokeStyle = "#fff";
        c.lineWidth = 3;
        c.strokeRect(BX + k * CS + 3, BY + r * CS + 3, CS - 6, CS - 6);
      }
    }
  }
  
  if (G.kb) {
    c.strokeStyle = "#ffd23b";
    c.lineWidth = 3;
    c.strokeRect(BX + G.cur.c * CS + 1, BY + G.cur.r * CS + 1, CS - 2, CS - 2);
  }
  c.restore();
  
  c.textBaseline = "alphabetic";
  for (const f of G.fx) {
    c.globalAlpha = Math.min(1, f.t * 2);
    c.fillStyle = f.c;
    c.font = "bold 24px system-ui";
    c.textAlign = "center";
    c.fillText(f.tx, f.x, f.y);
  }
  c.globalAlpha = 1;
  
  for (let j = 0; j < 3; j++) {
    const t = G.tm[j], x = j * 160;
    c.fillStyle = "#0007";
    c.fillRect(x + 4, 752, 152, 46);
    if (!t) continue;
    dm(c, t.m, x + 28, 778, .85, 0, t.lvl);
    const r = t.mt >= 8;
    c.fillStyle = "#fff";
    c.font = "bold 11px system-ui";
    c.textAlign = "left";
    const displayName = t.lvl >= 2 ? t.m[7] : t.m[0];
    c.fillText(`${EG[t.e]} ${displayName}`, x + 52, 768);
    bar(x + 52, 772, 96, 7, t.mt / 8, EC[t.e]);
    c.fillStyle = r && Math.sin(G.t * 8) > 0 ? "#ffd23b" : "#cfd6e6";
    c.fillText(r ? "✨ Ativar!" : PW[t.i % 4] + " " + t.mt + "/8", x + 52, 793);
  }
  c.restore();
}

// ---------- Entrada e Controles ----------
function cp(e) {
  const r = cv.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H];
}

cv.addEventListener("pointerdown", e => {
  if (!G || !G.on || G.pause) return;
  const [x, y] = cp(e);
  G.kb = 0;
  if (y >= 752) {
    sp(x / 160 | 0);
    return;
  }
  const k = Math.floor((x - BX) / CS), r = Math.floor((y - BY) / CS);
  if (r < 0 || r >= R || k < 0 || k >= C) return;
  if (G.sel && Math.abs(G.sel[0] - r) + Math.abs(G.sel[1] - k) == 1) {
    swp(G.sel[0], G.sel[1], r, k);
    return;
  }
  G.sel = [r, k];
  G.drag = [x, y, r, k];
});

cv.addEventListener("pointermove", e => {
  if (!G || !G.drag) return;
  const [x, y] = cp(e), [x0, y0, r, k] = G.drag, dx = x - x0, dy = y - y0;
  if (Math.hypot(dx, dy) < CS * .4) return;
  G.drag = null;
  const v = Math.abs(dy) > Math.abs(dx),
        r2 = r + (v ? Math.sign(dy) : 0),
        k2 = k + (v ? 0 : Math.sign(dx));
  if (r2 >= 0 && r2 < R && k2 >= 0 && k2 < C) swp(r, k, r2, k2);
});

cv.addEventListener("pointerup", () => { if (G) G.drag = null; });

function act(k) {
  if (!G || !G.on || G.pause) return;
  G.kb = 1;
  const q = G.cur;
  if (k == "a") {
    if (G.sel && Math.abs(G.sel[0] - q.r) + Math.abs(G.sel[1] - q.c) == 1) {
      swp(G.sel[0], G.sel[1], q.r, q.c);
    } else {
      G.sel = G.sel && G.sel[0] == q.r && G.sel[1] == q.c ? null : [q.r, q.c];
    }
  } else if (k[0] == "s") {
    sp(+k[1]);
  } else {
    const dr = (k == "dn") - (k == "up"), dc = (k == "rt") - (k == "lf");
    if (G.sel) {
      const r2 = G.sel[0] + dr, c2 = G.sel[1] + dc;
      if (r2 >= 0 && r2 < R && c2 >= 0 && c2 < C) swp(G.sel[0], G.sel[1], r2, c2);
    } else {
      q.r = Math.max(0, Math.min(R - 1, q.r + dr));
      q.c = Math.max(0, Math.min(C - 1, q.c + dc));
    }
  }
}

function pause() {
  if (!G || !G.on) return;
  if (G.pause) {
    G.pause = 0;
    U.style.display = "none";
    PZ.style.display = "block";
  } else {
    G.pause = 1;
    show(`<h2>Pausado</h2><button class=b onclick=pause()>Continuar</button><button class=b onclick="menu()">Sair para o menu</button>`)
  }
}

addEventListener("keydown", e => {
  const m = { ArrowUp: "up", ArrowDown: "dn", ArrowLeft: "lf", ArrowRight: "rt", Enter: "a", " ": "a", 1: "s0", 2: "s1", 3: "s2" }[e.key];
  if (G && G.on && !G.pause && m) {
    e.preventDefault();
    act(m);
  }
  if (e.key == "p" || e.key == "Escape") pause();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden && G && G.on && !G.pause) pause();
});

const P = {};
function gp() {
  const g = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(x => x && x.connected);
  if (!g) return;
  const b = i => !!(g.buttons[i] && g.buttons[i].pressed),
        dz = v => Math.abs(v) > .5 ? v : 0,
        dx = dz(g.axes[0] || 0) + b(15) - b(14),
        dy = dz(g.axes[1] || 0) + b(13) - b(12),
        v = { up: dy < 0, dn: dy > 0, lf: dx < 0, rt: dx > 0, a: b(0), bk: b(1), st: b(9), x: b(2), y: b(3), rb: b(5) },
        e = {};
  for (const k in v) {
    e[k] = v[k] && !P[k];
    P[k] = v[k];
  }
  if (G && G.on && e.st) { pause(); return; }
  if (U.style.display != "none") {
    const bs = [...U.querySelectorAll("button:not(:disabled)")];
    if (!bs.length) return;
    const i = bs.indexOf(document.activeElement),
          f = j => { bs[j].focus(); bs[j].scrollIntoView({ block: "nearest" }); };
    if (i < 0) f(0);
    else if (e.dn || e.rt) f((i + 1) % bs.length);
    else if (e.up || e.lf) f((i + bs.length - 1) % bs.length);
    if (e.a && i >= 0) bs[i].click();
    if (e.bk) {
      const z = bs.find(y => /Voltar|Continuar/.test(y.textContent));
      z && z.click();
    }
    return;
  }
  if (G && G.on) {
    for (const k of ["up", "dn", "lf", "rt", "a"]) if (e[k]) act(k);
    if (e.x) act("s0");
    if (e.y) act("s1");
    if (e.rb) act("s2");
  }
}

let last = 0;
function loop(t) {
  const dt = Math.min(.05, (t - last) / 1000 || 0);
  last = t;
  gp();
  if (G && G.on) {
    if (!G.pause) upd(dt);
    drw();
  }
  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);
title();