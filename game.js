const $ = s => document.querySelector(s),
      cv = $("#c"),
      c = cv ? cv.getContext("2d") : null,
      W = 480,
      H = 800,
      U = $("#ui"),
      PZ = $("#pz");

if (cv) {
  cv.width = W;
  cv.height = H;
}

const esc = v => String(v ?? "")
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const EL = ["Fogo", "Raio", "Água", "Terra", "Planta"],
      EC = ["#ff5a3c", "#ffd23b", "#3a9bff", "#b8864f", "#46c964"],
      EG = ["🔥", "⚡", "💧", "⛰️", "🌿"],
      PW = ["Explosão", "Cura", "Chuva de cores", "Tempo extra"];

const BI = ["Deserto", "Universo", "Praia", "Montanha", "Selva", "Vulcão", "Geleira", "Pântano", "Pradaria", "Caverna", "Ilha", "Cidade"],
      AD = ["Dourado", "Sombrio", "Cristalino", "Tempestuoso", "Místico", "Selvagem"],
      sn = s => BI[s % 12] + " " + AD[(s / 12 | 0) % 6];

// Grade 6x4 do catálogo (24 criaturas base) + carregamento automático de sprite_001.png .. sprite_300.png
const CATALOG_GRID_COLS = 6;
const CATALOG_GRID_ROWS = 4;
const MAX_SPRITES = 300;

const SPRITES = Array.from({ length: MAX_SPRITES }, (_, idx) => {
  const num3 = String(idx + 1).padStart(3, "0");
  const num2 = String(idx + 1).padStart(2, "0");
  const img = new Image();
  img.ready = false;
  img.onload = () => { img.ready = true; };
  img.onerror = () => {
    if (!img.dataset.tried2 && num3 !== num2) {
      img.dataset.tried2 = "1";
      img.src = `sprites/sprite_${num2}.png`;
    } else {
      img.ready = false;
    }
  };
  img.src = `sprites/sprite_${num3}.png`;
  img.spriteIndex = idx;
  return img;
});

const SHEET_FALLBACK = new Image();
SHEET_FALLBACK.ready = false;
SHEET_FALLBACK.onload = () => { SHEET_FALLBACK.ready = true; };
SHEET_FALLBACK.src = "1796957101482.png";

// Base dos 24 monstrinhos conceituais + geração de 300 monstrinhos
const BASE_24 = [
  ["Ovelhinha Lunar", 5, 3, 2, "#f4efe6", "#d9b06a", "H", "Ovelha Lunar Suprema"],
  ["Broto Saltitante", 4, 3, 3, "#6fcf6f", "#4fbf6a", "P", "Broto Saltitante Mestre"],
  ["Raposa Vulcânica", 5, 4, 3, "#ff5a3c", "#ffd23b", "ET", "Raposa Vulcânica Infernal"],
  ["Lontrinha Azul", 5, 3, 3, "#3a9bff", "#bfe0ff", "FT", "Lontrinha Azul das Marés"],
  ["Lebre Elétrica", 4, 4, 3, "#ffd93b", "#2a2a33", "LT", "Lebre Elétrica Trovão"],
  ["Raposa Glacial", 6, 4, 2, "#e8f2ff", "#3fd0e0", "ET", "Raposa Glacial Cristalina"],
  ["Javali Rochoso", 7, 4, 2, "#7a5a45", "#d8b99a", "HT", "Javali Rochoso Colossal"],
  ["Gato Espectral", 6, 5, 3, "#2b2540", "#9054d4", "ET", "Gato Espectral Abissal"],
  ["Cogumelo Guardião", 7, 3, 1, "#b8864f", "#58b85b", "P", "Cogumelo Guardião Ancestral"],
  ["Dragão das Marés", 8, 5, 2, "#2f7fd8", "#8fe1ff", "WTH", "Dragão das Marés Oceânico"],
  ["Fada Flor-de-Luz", 6, 4, 3, "#ff7fa8", "#58b85b", "WL", "Fada Flor-de-Luz Radiante"],
  ["Lobo da Noite", 7, 5, 3, "#2b2540", "#d45472", "ET", "Lobo da Noite Sombrio"],
  ["Pinguim Real", 8, 4, 2, "#3d5a8c", "#ffd23b", "BW", "Pinguim Real Imperador"],
  ["Alpaca Algodão", 7, 3, 2, "#efe8dc", "#ff7fa8", "H", "Alpaca Algodão Celeste"],
  ["Flor Andarilha", 6, 4, 2, "#58b85b", "#e8504a", "P", "Flor Andarilha Solar"],
  ["Fênix Rubra", 9, 6, 3, "#e8504a", "#ffd23b", "WN", "Fênix Rubra Imortal"],
  ["Espírito das Nuvens", 8, 5, 2, "#6d54d4", "#8fe1ff", "AW", "Espírito das Nuvens Astral"],
  ["Tartaruga de Cristal", 10, 4, 1, "#8a8f98", "#ff9a2e", "SH", "Tartaruga de Cristal Ancestral"],
  ["Serpente do Oceano", 9, 6, 2, "#2f7fd8", "#d9b06a", "FTH", "Serpente do Oceano Leviatã"],
  ["Morcego Carmesim", 7, 5, 3, "#2b2540", "#d45494", "WL", "Morcego Carmesim Noturno"],
  ["Carneirinho Nevado", 8, 4, 2, "#e8f2ff", "#9ec7ff", "SH", "Carneirinho Nevado Polar"],
  ["Ave Solar", 9, 6, 3, "#ff8a3d", "#ffd93b", "WN", "Ave Solar Resplandecente"],
  ["Dinossauro-Jardim", 11, 5, 1, "#58b85b", "#9c6a3c", "PT", "Dinossauro-Jardim Titã"],
  ["Wyvern Crepuscular", 10, 7, 3, "#2b2540", "#b254d4", "WHT", "Wyvern Crepuscular Soberano"]
];

const PREFIXES = ["", "Filhote ", "Jovem ", "Bravio ", "Ancestral ", "Místico ", "Solar ", "Lunar ", "Tempestuoso ", "Cristalino ", "Sombrio ", "Real "];
const SUFFIXES = ["", " das Dunas", " do Abismo", " das Estrelas", " da Aurora", " do Vulcão", " da Geleira", " da Selva", " do Oceano", " da Tempestade", " do Crepúsculo", " Supremo"];
const EVO_SUFFIXES = ["Evoluído", "Mestre", "Supremo", "Ancestral", "Soberano", "Titã", "Radiante", "Colossal", "Lendário", "Celestial", "Imperial", "Cósmico"];
const PALETTES = [
  ["#ff8a3d", "#ffe6bf"], ["#ffd93b", "#fff6c2"], ["#3d5a8c", "#f3f6fb"],
  ["#6fcf6f", "#e4f7c8"], ["#8a63e0", "#d9c9ff"], ["#3a9bff", "#bfe0ff"],
  ["#b8864f", "#f0d3a6"], ["#c27bd8", "#8fe1ff"], ["#e8504a", "#ffb199"],
  ["#58b85b", "#c8f08f"], ["#3fd0e0", "#c1f6ff"], ["#d45494", "#f6cbd1"]
];

const NOMES_300 = [["Lamball", "Lamball Ignis"], ["Cattiva", "Cattiva Cryst"], ["Chikipi", "Chikipi Lux"], ["Lifmunk", "Lifmunk Noct"], ["Fuack", "Fuack Terra"], ["Fuack Ignis", "Fuack Ignis Aqua"], ["Vixy", "Vixy Alpha"], ["Celaray", "Celaray Prime"], ["Celaray Lux", "Celaray Lux Void"], ["Cremis", "Cremis Solar"], ["Croajiro", "Croajiro Ignis"], ["Croajiro Noct", "Croajiro Noct Cryst"], ["Herbil", "Herbil Lux"], ["Teafant", "Teafant Noct"], ["Gumoss", "Gumoss Terra"], ["Pupperai", "Pupperai Aqua"], ["Clovee", "Clovee Alpha"], ["Jolthog", "Jolthog Prime"], ["Jolthog Cryst", "Jolthog Cryst Void"], ["Depresso", "Depresso Solar"], ["Pengullet", "Pengullet Ignis"], ["Pengullet Lux", "Pengullet Lux Cryst"], ["Penking", "Penking Lux"], ["Penking Lux", "Penking Lux Noct"], ["Hoocrates", "Hoocrates Terra"], ["Melpaca", "Melpaca Aqua"], ["Kingpaca", "Kingpaca Alpha"], ["Kingpaca Cryst", "Kingpaca Cryst Prime"], ["Daedream", "Daedream Void"], ["Tanzee", "Tanzee Solar"], ["Tanzee Ignis", "Tanzee Ignis"], ["Nox", "Nox Cryst"], ["Flambelle", "Flambelle Lux"], ["Rooby", "Rooby Noct"], ["Mau", "Mau Terra"], ["Mau Cryst", "Mau Cryst Aqua"], ["Rushoar", "Rushoar Alpha"], ["Foxparks", "Foxparks Prime"], ["Foxparks Cryst", "Foxparks Cryst Void"], ["Killamari", "Killamari Solar"], ["Killamari Primo", "Killamari Primo Ignis"], ["Fuddler", "Fuddler Cryst"], ["Eikthyrdeer", "Eikthyrdeer Lux"], ["Eikthyrdeer Terra", "Eikthyrdeer Terra Noct"], ["Direhowl", "Direhowl Terra"], ["Caprity", "Caprity Aqua"], ["Caprity Noct", "Caprity Noct Alpha"], ["Swee", "Swee Prime"], ["Sweepa", "Sweepa Void"], ["Turtacle", "Turtacle Solar"], ["Turtacle Terra", "Turtacle Terra Ignis"], ["Hangyu", "Hangyu Cryst"], ["Hangyu Cryst", "Hangyu Cryst Lux"], ["Woolipop", "Woolipop Noct"], ["Woolipop Terra", "Woolipop Terra"], ["Mozzarina", "Mozzarina Aqua"], ["Azurobe", "Azurobe Alpha"], ["Azurobe Cryst", "Azurobe Cryst Prime"], ["Sparkit", "Sparkit Void"], ["Kelpsea", "Kelpsea Solar"], ["Kelpsea Ignis", "Kelpsea Ignis"], ["Ribbuny", "Ribbuny Cryst"], ["Ribbuny Botan", "Ribbuny Botan Lux"], ["Jelliette", "Jelliette Noct"], ["Jelroy", "Jelroy Terra"], ["Amione", "Amione Aqua"], ["Gloopie", "Gloopie Alpha"], ["Gloopie Primo", "Gloopie Primo Prime"], ["Galeclaw", "Galeclaw Void"], ["Wispaw", "Wispaw Solar"], ["Nitewing", "Nitewing Ignis"], ["Tombat", "Tombat Cryst"], ["Tocotoco", "Tocotoco Lux"], ["Univolt", "Univolt Noct"], ["Univolt Cryst", "Univolt Cryst Terra"], ["Gobfin", "Gobfin Aqua"], ["Gobfin Ignis", "Gobfin Ignis Alpha"], ["Loupmoon", "Loupmoon Prime"], ["Loupmoon Cryst", "Loupmoon Cryst Void"], ["Cawgnito", "Cawgnito Solar"], ["Arsox", "Arsox Ignis"], ["Muffly", "Muffly Cryst"], ["Bristla", "Bristla Lux"], ["Cinnamoth", "Cinnamoth Noct"], ["Puffolt", "Puffolt Terra"], ["Elphidran", "Elphidran Aqua"], ["Elphidran Aqua", "Elphidran Aqua Alpha"], ["Vanwyrm", "Vanwyrm Prime"], ["Vanwyrm Cryst", "Vanwyrm Cryst Void"], ["Felbat", "Felbat Solar"], ["Vaelet", "Vaelet Ignis"], ["Beegarde", "Beegarde Cryst"], ["Elizabee", "Elizabee Lux"], ["Lovander", "Lovander Noct"], ["Grintale", "Grintale Terra"], ["Tarantriss", "Tarantriss Aqua"], ["Polapup", "Polapup Alpha"], ["Polapup Terra", "Polapup Terra Prime"], ["Leezpunk", "Leezpunk Void"], ["Leezpunk Ignis", "Leezpunk Ignis Solar"], ["Gorirat", "Gorirat Ignis"], ["Gorirat Terra", "Gorirat Terra Cryst"], ["Surfent", "Surfent Lux"], ["Surfent Terra", "Surfent Terra Noct"], ["Robinquill", "Robinquill Terra"], ["Robinquill Terra", "Robinquill Terra Aqua"], ["Flopie", "Flopie Alpha"], ["Wixen", "Wixen Prime"], ["Wixen Noct", "Wixen Noct Void"], ["Katress", "Katress Solar"], ["Katress Ignis", "Katress Ignis"], ["Helzephyr", "Helzephyr Cryst"], ["Helzephyr Lux", "Helzephyr Lux"], ["Elgrove", "Elgrove Noct"], ["Elgrove Cryst", "Elgrove Cryst Terra"], ["Lunaris", "Lunaris Aqua"], ["Fenglope", "Fenglope Alpha"], ["Fenglope Lux", "Fenglope Lux Prime"], ["Dinossom", "Dinossom Void"], ["Dinossom Lux", "Dinossom Lux Solar"], ["Bushi", "Bushi Ignis"], ["Bushi Noct", "Bushi Noct Cryst"], ["Munchill", "Munchill Lux"], ["Mammorest", "Mammorest Noct"], ["Mammorest Cryst", "Mammorest Cryst Terra"], ["Finsider", "Finsider Aqua"], ["Finsider Ignis", "Finsider Ignis Alpha"], ["Petallia", "Petallia Prime"], ["Petallia Ignis", "Petallia Ignis Void"], ["Leafan", "Leafan Solar"], ["Incineram", "Incineram Ignis"], ["Incineram Noct", "Incineram Noct Cryst"], ["Dazzi", "Dazzi Lux"], ["Dazzi Noct", "Dazzi Noct"], ["Pyrin", "Pyrin Terra"], ["Pyrin Noct", "Pyrin Noct Aqua"], ["Anubis", "Anubis Alpha"], ["Astegon", "Astegon Prime"], ["Azurmane", "Azurmane Void"], ["Bastigor", "Bastigor Solar"], ["Beakon", "Beakon Ignis"], ["Beakon Cryst", "Beakon Cryst"], ["Bellanoir", "Bellanoir Lux"], ["Bellanoir Libero", "Bellanoir Libero Noct"], ["Blazamut", "Blazamut Terra"], ["Blazamut Ryu", "Blazamut Ryu Aqua"], ["Blazehowl", "Blazehowl Alpha"], ["Blazehowl Noct", "Blazehowl Noct Prime"], ["Blue Slime", "Blue Slime Void"], ["Boltmane", "Boltmane Solar"], ["Braloha", "Braloha Ignis"], ["Broncherry", "Broncherry Cryst"], ["Broncherry Aqua", "Broncherry Aqua Lux"], ["Bulldosu", "Bulldosu Noct"], ["Carnibora", "Carnibora Terra"], ["Cave Bat", "Cave Bat Aqua"], ["Celesdir", "Celesdir Alpha"], ["Celesdir Noct", "Celesdir Noct Prime"], ["Chillet", "Chillet Void"], ["Chillet Ignis", "Chillet Ignis Solar"], ["Cryolinx", "Cryolinx Ignis"], ["Cryolinx Terra", "Cryolinx Terra Cryst"], ["Dogen", "Dogen Lux"], ["Dragostrophe", "Dragostrophe Noct"], ["Dualith", "Dualith Terra"], ["Dualith Noct", "Dualith Noct Aqua"], ["Dumud", "Dumud Alpha"], ["Frostallion", "Frostallion Prime"], ["Frostallion Noct", "Frostallion Noct Void"], ["Green Slime", "Green Slime Solar"], ["Hartalis", "Hartalis Ignis"], ["Hoodle", "Hoodle Cryst"], ["Icelyn", "Icelyn Lux"], ["Illuminant Bat", "Illuminant Bat Noct"], ["Illuminant Slime", "Illuminant Slime Terra"], ["Jetragon", "Jetragon Aqua"], ["Jormuntide", "Jormuntide Alpha"], ["Jormuntide Ignis", "Jormuntide Ignis Prime"], ["Kitsun", "Kitsun Void"], ["Kitsun Noct", "Kitsun Noct Solar"], ["Moldron", "Moldron Ignis"], ["Moldron Cryst", "Moldron Cryst"], ["Necromus", "Necromus Lux"], ["Omascul", "Omascul Noct"], ["Ophydia", "Ophydia Terra"], ["Orserk", "Orserk Aqua"], ["Paladius", "Paladius Alpha"], ["Panthalus", "Panthalus Prime"], ["Purple Slime", "Purple Slime Void"], ["Rainbow Slime", "Rainbow Slime Solar"], ["Red Slime", "Red Slime Ignis"], ["Reindrix", "Reindrix Cryst"], ["Sekhmet", "Sekhmet Lux"], ["Selyne", "Selyne Noct"], ["Silvance", "Silvance Terra"], ["Solenne", "Solenne Aqua"], ["Xenogard", "Xenogard Alpha"], ["Xenolord", "Xenolord Prime"], ["Xenovader", "Xenovader Void"], ["Aegidron", "Aegidron Solar"], ["Dandilord", "Dandilord Ignis"], ["Demon Eye", "Demon Eye Cryst"], ["Enchanted Sword", "Enchanted Sword Lux"], ["Eye of Cthulhu", "Eye of Cthulhu Noct"], ["Astralym", "Astralym Terra"], ["Lamball Ignis", "Lamball Ignis Aqua"], ["Cattiva Ignis", "Cattiva Ignis Alpha"], ["Chikipi Ignis", "Chikipi Ignis Prime"], ["Lifmunk Ignis", "Lifmunk Ignis Void"], ["Vixy Ignis", "Vixy Ignis Solar"], ["Celaray Ignis", "Celaray Ignis"], ["Celaray Lux Ignis", "Celaray Lux Ignis Cryst"], ["Cremis Ignis", "Cremis Ignis Lux"], ["Croajiro Ignis", "Croajiro Ignis Noct"], ["Croajiro Noct Ignis", "Croajiro Noct Ignis Terra"], ["Herbil Ignis", "Herbil Ignis Aqua"], ["Teafant Ignis", "Teafant Ignis Alpha"], ["Gumoss Ignis", "Gumoss Ignis Prime"], ["Pupperai Ignis", "Pupperai Ignis Void"], ["Clovee Ignis", "Clovee Ignis Solar"], ["Jolthog Ignis", "Jolthog Ignis"], ["Jolthog Cryst Ignis", "Jolthog Cryst Ignis"], ["Depresso Ignis", "Depresso Ignis Lux"], ["Pengullet Ignis", "Pengullet Ignis Noct"], ["Pengullet Lux Ignis", "Pengullet Lux Ignis Terra"], ["Penking Ignis", "Penking Ignis Aqua"], ["Penking Lux Ignis", "Penking Lux Ignis Alpha"], ["Hoocrates Ignis", "Hoocrates Ignis Prime"], ["Melpaca Ignis", "Melpaca Ignis Void"], ["Kingpaca Ignis", "Kingpaca Ignis Solar"], ["Kingpaca Cryst Ignis", "Kingpaca Cryst Ignis"], ["Daedream Ignis", "Daedream Ignis Cryst"], ["Nox Ignis", "Nox Ignis Lux"], ["Flambelle Ignis", "Flambelle Ignis Noct"], ["Rooby Ignis", "Rooby Ignis Terra"], ["Mau Ignis", "Mau Ignis Aqua"], ["Mau Cryst Ignis", "Mau Cryst Ignis Alpha"], ["Rushoar Ignis", "Rushoar Ignis Prime"], ["Foxparks Ignis", "Foxparks Ignis Void"], ["Foxparks Cryst Ignis", "Foxparks Cryst Ignis Solar"], ["Killamari Ignis", "Killamari Ignis"], ["Killamari Primo Ignis", "Killamari Primo Ignis Cryst"], ["Fuddler Ignis", "Fuddler Ignis Lux"], ["Eikthyrdeer Ignis", "Eikthyrdeer Ignis Noct"], ["Eikthyrdeer Terra Ignis", "Eikthyrdeer Terra Ignis"], ["Direhowl Ignis", "Direhowl Ignis Aqua"], ["Caprity Ignis", "Caprity Ignis Alpha"], ["Caprity Noct Ignis", "Caprity Noct Ignis Prime"], ["Swee Ignis", "Swee Ignis Void"], ["Sweepa Ignis", "Sweepa Ignis Solar"], ["Turtacle Ignis", "Turtacle Ignis"], ["Turtacle Terra Ignis", "Turtacle Terra Ignis Cryst"], ["Hangyu Ignis", "Hangyu Ignis Lux"], ["Hangyu Cryst Ignis", "Hangyu Cryst Ignis Noct"], ["Woolipop Ignis", "Woolipop Ignis Terra"], ["Woolipop Terra Ignis", "Woolipop Terra Ignis Aqua"], ["Mozzarina Ignis", "Mozzarina Ignis Alpha"], ["Azurobe Ignis", "Azurobe Ignis Prime"], ["Azurobe Cryst Ignis", "Azurobe Cryst Ignis Void"], ["Sparkit Ignis", "Sparkit Ignis Solar"], ["Ribbuny Ignis", "Ribbuny Ignis"], ["Ribbuny Botan Ignis", "Ribbuny Botan Ignis Cryst"], ["Jelliette Ignis", "Jelliette Ignis Lux"], ["Jelroy Ignis", "Jelroy Ignis Noct"], ["Amione Ignis", "Amione Ignis Terra"], ["Gloopie Ignis", "Gloopie Ignis Aqua"], ["Gloopie Primo Ignis", "Gloopie Primo Ignis Alpha"], ["Galeclaw Ignis", "Galeclaw Ignis Prime"], ["Wispaw Ignis", "Wispaw Ignis Void"], ["Nitewing Ignis", "Nitewing Ignis Solar"], ["Tombat Ignis", "Tombat Ignis"], ["Tocotoco Ignis", "Tocotoco Ignis Cryst"], ["Univolt Ignis", "Univolt Ignis Lux"], ["Univolt Cryst Ignis", "Univolt Cryst Ignis Noct"], ["Loupmoon Ignis", "Loupmoon Ignis Terra"], ["Loupmoon Cryst Ignis", "Loupmoon Cryst Ignis Aqua"], ["Cawgnito Ignis", "Cawgnito Ignis Alpha"], ["Arsox Ignis", "Arsox Ignis Prime"], ["Muffly Ignis", "Muffly Ignis Void"], ["Bristla Ignis", "Bristla Ignis Solar"], ["Cinnamoth Ignis", "Cinnamoth Ignis"], ["Puffolt Ignis", "Puffolt Ignis Cryst"], ["Elphidran Ignis", "Elphidran Ignis Lux"], ["Elphidran Aqua Ignis", "Elphidran Aqua Ignis Noct"], ["Vanwyrm Ignis", "Vanwyrm Ignis Terra"], ["Vanwyrm Cryst Ignis", "Vanwyrm Cryst Ignis Aqua"], ["Felbat Ignis", "Felbat Ignis Alpha"], ["Vaelet Ignis", "Vaelet Ignis Prime"], ["Beegarde Ignis", "Beegarde Ignis Void"], ["Elizabee Ignis", "Elizabee Ignis Solar"], ["Lovander Ignis", "Lovander Ignis"], ["Grintale Ignis", "Grintale Ignis Cryst"], ["Tarantriss Ignis", "Tarantriss Ignis Lux"], ["Polapup Ignis", "Polapup Ignis Noct"], ["Polapup Terra Ignis", "Polapup Terra Ignis"], ["Gorirat Ignis", "Gorirat Ignis Aqua"], ["Gorirat Terra Ignis", "Gorirat Terra Ignis Alpha"], ["Surfent Ignis", "Surfent Ignis Prime"], ["Surfent Terra Ignis", "Surfent Terra Ignis Void"], ["Robinquill Ignis", "Robinquill Ignis Solar"]];

// Lista completa com 300 monstrinhos: [nome, hp, atk, spd, cor1, cor2, tags, evoNome, spriteIdx]
const M = Array.from({ length: 300 }, (_, idx) => {
  const baseIdx = idx % 24;
  const cycle = (idx / 24) | 0;
  const [, bHp, bAtk, bSpd, bCol1, bCol2, tags] = BASE_24[baseIdx];
  const [name, evo] = NOMES_300[idx];
  if (cycle === 0) {
    return [name, bHp, bAtk, bSpd, bCol1, bCol2, tags, evo, idx];
  }
  const [c1, c2] = PALETTES[(cycle + baseIdx) % PALETTES.length];
  const hp = 4 + (idx % 12) + ((cycle / 2) | 0);
  const atk = 3 + ((idx * 3) % 6) + ((cycle / 3) | 0);
  const spd = 1 + ((idx * 5) % 3);
  return [name, hp, atk, spd, c1, c2, tags, evo, idx];
});

function drawSpriteImage(ctx, px, py, sc, sil, evoLv, spriteIdx) {
  if (!ctx) return false;
  const rawIdx = Math.max(0, Number(spriteIdx) || 0);
  const baseIdx = rawIdx % 24;
  const variantOffset = Math.floor(rawIdx / 24);
  const size = 44;

  const col = baseIdx % CATALOG_GRID_COLS;
  const row = Math.floor(baseIdx / CATALOG_GRID_COLS);

  const exactSprite = SPRITES[rawIdx];
  const hasExact = exactSprite && exactSprite.ready && exactSprite.complete && exactSprite.naturalWidth > 0;
  const hasSheet = SHEET_FALLBACK.ready && SHEET_FALLBACK.complete && SHEET_FALLBACK.naturalWidth > 0;

  if (!hasExact && !hasSheet) return false;

  ctx.save();
  ctx.translate(px, py);
  ctx.scale(sc, sc);

  if (!sil && !hasExact && variantOffset > 0) {
    const hue = (variantOffset * 47) % 360;
    const sat = 100 + ((variantOffset * 15) % 45);
    const bri = 92 + ((variantOffset * 7) % 20);
    ctx.filter = `hue-rotate(${hue}deg) saturate(${sat}%) brightness(${bri}%)`;
  }

  if (hasExact) {
    ctx.drawImage(exactSprite, -size / 2, -size / 2, size, size);
  } else {
    const sw = SHEET_FALLBACK.naturalWidth / CATALOG_GRID_COLS;
    const sh = SHEET_FALLBACK.naturalHeight / CATALOG_GRID_ROWS;
    ctx.drawImage(SHEET_FALLBACK, col * sw, row * sh, sw, sh, -size / 2, -size / 2, size, size);
  }

  ctx.filter = "none";

  if (sil) {
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = "#2a2f3d";
    ctx.fillRect(-size / 2, -size / 2, size, size);
  } else if (evoLv >= 2) {
    ctx.save();
    ctx.strokeStyle = "#ffd23b";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
  return true;
}

function dm(x, m, px, py, s, sil, evoLv) {
  if (!x) return;
  const spriteIdx = m[8] !== undefined ? m[8] : 0;
  if (drawSpriteImage(x, px, py, s, sil, evoLv, spriteIdx)) return;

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
      K = "combomonstrinhos_v3",
      def = () => ({ coins: 100, max: 1, own: [0], team: [0], xp: { 0: 0 }, items: { evoStone: 0 } });

let S = def(), G = null, tsOn = 0;
try {
  const raw = JSON.parse(localStorage.getItem(K) || "{}");
  S = Object.assign(def(), raw);
  if (!Array.isArray(S.own) || !S.own.length) S.own = [0];
  S.own = [...new Set(S.own.filter(n => Number.isInteger(n) && n >= 0 && n < M.length))];
  if (!S.own.length) S.own = [0];
  if (!Array.isArray(S.team) || !S.team.length) S.team = [S.own[0]];
  S.team = S.team.filter(n => S.own.includes(n)).slice(0, 3);
  if (!S.team.length) S.team = [S.own[0]];
  if (!S.xp || typeof S.xp !== "object") S.xp = { 0: 0 };
  if (!S.items || typeof S.items !== "object") S.items = { evoStone: 0 };
  S.coins = Math.max(0, Number(S.coins) || 0);
  S.max = Math.max(1, Math.min(1000, Number(S.max) || 1));
} catch (e) {}

const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} },
      ul = i => Math.min(1000, i * 3 + 1),
      pr = i => 60 + i * 25,
      cb = () => 1 + S.own.length * .01;

function show(h) {
  if (!U) return;
  tsOn = 0;
  if (PZ) PZ.style.display = "none";
  U.innerHTML = h;
  U.style.padding = "";
  U.style.display = "block";
  U.scrollTop = 0;
}

// ---------- Telas e Menus ----------
function title() {
  if (G) G.on = 0;
  G = null;
  show(`<div id=ts><canvas id=tc width=480 height=720></canvas><div id=tt><h1>Combo<br>Monstrinhos</h1><p>Combine peças, crie Peixes & Prismas de 5 e vença 1000 fases</p><button class=b id=go onclick=menu()>▶ Toque para começar</button></div></div>`);
  if (U) U.style.padding = "0";
  tsOn = 1;
  const tc = $("#tc");
  if (!tc) return;
  const x = tc.getContext("2d"),
        fl = [0, 2, 3, 4, 5, 6, 7, 8].map((i, k) => ({ i, x: 55 + k % 4 * 123, y: (k < 4 ? 120 : 610) + k * 8, p: k * 1.3 })),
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
  show(`<h2>🧩 Combo Monstrinhos</h2><p class=m>🪙 ${S.coins} moedas · 💎 Pedras de Evolução: ${S.items.evoStone || 0}<br>Fase liberada ${S.max}/1000 · Monstrinhos ${S.own.length}/300</p>
   <button class=b onclick=start(S.max)>▶ Continuar (fase ${S.max})</button>
   <button class=b onclick=lv()>🗺 Fases</button>
   <button class=b onclick=dex()>📖 Inventário & Equipe</button>
   <button class=b onclick=shop()>🛒 Loja</button>
   <button class=b onclick=exportSave()>💾 Baixar Arquivo de Save</button>
   <button class=b onclick=document.getElementById('importFile').click()>📂 Carregar Arquivo de Save</button>
   <input type=file id=importFile style=display:none accept=.json onchange=importSave(event)>
   <button class=b style="background:#4a2330" onclick=reset(this)>Apagar progresso</button>
   <p class=m><b>3+</b>: dano elemental · <b>L/T ou 4</b>: cria <b>🐟 Peixe</b> (caça alvos fracos e explode em cruz) · <b>5 em linha</b>: cria <b>🌈 Prisma</b> (elimina todo o elemento ao trocar).</p>`);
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
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed && typeof parsed.coins === 'number' && Array.isArray(parsed.own)) {
        const merged = Object.assign(def(), parsed);
        merged.own = [...new Set(merged.own.filter(n => Number.isInteger(n) && n >= 0 && n < M.length))];
        if (!merged.own.length) merged.own = [0];
        merged.team = Array.isArray(merged.team)
          ? merged.team.filter(n => merged.own.includes(n)).slice(0, 3)
          : [merged.own[0]];
        if (!merged.team.length) merged.team = [merged.own[0]];
        merged.xp = merged.xp && typeof merged.xp === "object" ? merged.xp : { 0: 0 };
        merged.items = merged.items && typeof merged.items === "object" ? merged.items : { evoStone: 0 };
        merged.coins = Math.max(0, Math.floor(merged.coins));
        merged.max = Math.max(1, Math.min(1000, Math.floor(merged.max) || 1));
        S = merged;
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
  let h = `<h2>Cenário ${p + 1}/67</h2><h3>${esc(sn(p))}</h3>`;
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
  show(`<h2>📖 Inventário & Monstrinhos (${S.own.length}/300)</h2>
   <p class=m>Equipe ativa (até 3): ${esc(S.team.map(i => {
     const m = M[i], lvl = (S.xp[i] || 0) >= 100 ? 2 : 1;
     return (lvl >= 2 ? m[7] : m[0]) + " ⭐";
   }).join(", "))}<br>💎 Pedras de Evolução disponíveis: ${S.items.evoStone || 0}<br>Bônus de coleção: +${S.own.length}% de dano.</p>
   ${M.map((m, i) => {
     const ok = S.max >= ul(i), ow = S.own.includes(i), it = S.team.includes(i);
     const xp = S.xp[i] || 0, lvl = xp >= 100 ? 2 : 1;
     const nameToShow = esc(lvl >= 2 ? m[7] : m[0]);
     return `<div class=card><canvas class=mc data-i=${i} width=80 height=80></canvas><div style="flex:1">
       <b>#${i + 1} ${nameToShow}</b> ${it ? "⭐" : ""}<br>
       <span class=tag>${ow ? (lvl >= 2 ? "✨ Evoluído (Nível 2)" : "Desbloqueado (Nível 1)") : "Liberado para compra"}</span><br>
       <span class=m>${EG[i % 5]} ${EL[i % 5]} · ❤ ${m[1] + (lvl-1)*2} · ⚔ ${m[2] + (lvl-1)*2}<br>XP: ${xp}/100 · Habilidade: ${PW[i % 4]}</span>
     </div>${ok ? (ow ? (lvl < 2 ? `<button class=b ${(S.items.evoStone || 0) > 0 ? "" : "disabled"} onclick=evolve(${i})>Evoluir (1 💎)</button>` : "") + `<br><button class=b onclick=tm(${i})>${it ? "Remover" : "Equipar"}</button>` : `<button class=b ${S.coins < pr(i) ? "disabled" : ""} onclick=bm(${i})>🪙 ${pr(i)}</button>`) : "🔒"}</div>`;
   }).join("")}<button class=b onclick=menu()>← Voltar</button>`);

  document.querySelectorAll(".mc").forEach(k => {
    const i = +k.dataset.i, xp = S.xp[i] || 0, lvl = xp >= 100 ? 2 : 1;
    dm(k.getContext("2d"), M[i], 40, 44, 1.45, S.max < ul(i), lvl);
  });
  if (U) U.scrollTop = sc || 0;
}

function evolve(i) {
  const lvl = (S.xp[i] || 0) >= 100 ? 2 : 1;
  if (lvl < 2 && S.own.includes(i) && (S.items.evoStone || 0) > 0) {
    S.items.evoStone--;
    S.xp[i] = 100;
    save();
    dex(U ? U.scrollTop : 0);
  }
}

function tm(i) {
  if (!S.own.includes(i)) return;
  const T = S.team, j = T.indexOf(i);
  if (j >= 0) {
    if (T.length > 1) T.splice(j, 1);
  } else {
    T.push(i);
    if (T.length > 3) T.shift();
  }
  save();
  dex(U ? U.scrollTop : 0);
}

function bm(i) {
  const cost = pr(i);
  if (S.own.includes(i) || S.coins < cost || S.max < ul(i)) return;
  S.coins -= cost;
  S.own.push(i);
  if (!S.xp[i]) S.xp[i] = 0;
  tm(i);
}

// ---------- Lógica do Jogo ----------
function LV(L) {
  const s = (L - 1) / 15 | 0, boss = L % 15 == 0, n = Math.min(300, (L / 3 | 0) + 8);
  return {
    L, s, boss,
    em: boss ? n - 1 : (L * 7 + s * 3) % n,
    hp: Math.round((90 + L * 3) * (boss ? 2.2 : 1)),
    mv: 15 + (L / 200 | 0) + (boss ? 2 : 0),
    ed: (4 + L * .04) * (boss ? 1.5 : 1),
    ev: boss ? 2 : 3
  };
}

// Peça: t = elemento (0..4), sp = null | "fish" | "prism"
const mk = (t, r, k, y, sp = null) => ({ t, sp, x: k * CS, y: y === undefined ? r * CS : y, s: 1, d: 0 }),
      tx = (x, y, t, col) => G && G.fx.push({ x, y, t: .9, tx: t, c: col }),
      addBeam = (x1, y1, x2, y2, col) => G && G.beams.push({ x1, y1, x2, y2, t: .35, c: col });

function start(L) {
  L = Math.max(1, Math.min(1000, L));
  const v = LV(L),
        tm2 = S.team.map(i => {
          const lvl = (S.xp[i] || 0) >= 100 ? 2 : 1;
          return { i, m: M[i], e: i % 5, mt: 0, lvl };
        }),
        mh = 100 + tm2.reduce((a, t) => a + (t.m[1] + (t.lvl-1)*2) * 10, 0) + S.own.length * 2;

  G = {
    v, L, eh: v.hp, emx: v.hp, hp: mh, mh, mv: v.mv, tm: tm2,
    g: [], sel: null, cur: { r: 3, c: 3 }, kb: 0, ph: "idle", wt: 0, t: 0,
    fx: [], beams: [], sk: 0, es: 0, tc: 0, cmb: 0, atk: 0, on: 1, pause: 0,
    drag: null, pr: null, pendingSpawns: []
  };
  fill();
  if (U) U.style.display = "none";
  if (PZ) PZ.style.display = "block";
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

// Detecta linhas/colunas e gera spawn de Peixes ("fish") e Prismas de 5 ("prism")
function analyzeMatches() {
  const g = G.g;
  const hRuns = [];
  const vRuns = [];

  for (let r = 0; r < R; r++) {
    let k = 0;
    while (k < C) {
      const t = g[r][k].t;
      let end = k + 1;
      while (end < C && g[r][end].t === t) end++;
      const len = end - k;
      if (len >= 3) {
        const cells = [];
        for (let c0 = k; c0 < end; c0++) cells.push([r, c0]);
        hRuns.push({ t, len, cells });
      }
      k = end;
    }
  }

  for (let col = 0; col < C; col++) {
    let r = 0;
    while (r < R) {
      const t = g[r][col].t;
      let end = r + 1;
      while (end < R && g[end][col].t === t) end++;
      const len = end - r;
      if (len >= 3) {
        const cells = [];
        for (let r0 = r; r0 < end; r0++) cells.push([r0, col]);
        vRuns.push({ t, len, cells });
      }
      r = end;
    }
  }

  const matched = new Set();
  const spawns = [];
  const usedSpawns = new Set();

  const pickAnchor = (cells) => {
    if (G.pr) {
      const [r1, c1, r2, c2] = G.pr;
      for (const [r, c] of cells) {
        if ((r === r1 && c === c1) || (r === r2 && c === c2)) return [r, c];
      }
    }
    return cells[Math.floor(cells.length / 2)];
  };

  // 1) 5 ou mais em linha -> Prisma ("prism")
  for (const run of [...hRuns, ...vRuns]) {
    run.cells.forEach(([r, c]) => matched.add(r * C + c));
    if (run.len >= 5) {
      const [ar, ac] = pickAnchor(run.cells);
      const key = ar * C + ac;
      if (!usedSpawns.has(key)) {
        usedSpawns.add(key);
        spawns.push({ r: ar, c: ac, t: run.t, sp: "prism" });
      }
    }
  }

  // 2) Interseção L/T entre horizontal e vertical -> Peixe ("fish")
  for (const hr of hRuns) {
    for (const vr of vRuns) {
      if (hr.t !== vr.t) continue;
      const inter = hr.cells.find(([r, c]) => vr.cells.some(([rr, cc]) => rr === r && cc === c));
      if (inter) {
        const [ir, ic] = inter;
        const key = ir * C + ic;
        if (!usedSpawns.has(key)) {
          usedSpawns.add(key);
          spawns.push({ r: ir, c: ic, t: hr.t, sp: "fish" });
        }
      }
    }
  }

  // 3) 4 em linha -> Peixe ("fish")
  for (const run of [...hRuns, ...vRuns]) {
    if (run.len === 4) {
      const [ar, ac] = pickAnchor(run.cells);
      const key = ar * C + ac;
      if (!usedSpawns.has(key)) {
        usedSpawns.add(key);
        spawns.push({ r: ar, c: ac, t: run.t, sp: "fish" });
      }
    }
  }

  return { matched, spawns };
}

function mt() {
  return analyzeMatches().matched;
}

function sw(r, k, r2, k2) {
  const g = G.g, a = g[r][k], b = g[r2][k2];
  g[r][k] = b;
  g[r2][k2] = a;
}

function can() {
  for (let r = 0; r < R; r++) {
    for (let k = 0; k < C; k++) {
      if (G.g[r][k].sp === "prism") return 1;
      for (const [d, e] of [[0, 1], [1, 0]]) {
        const r2 = r + d, k2 = k + e;
        if (r2 >= R || k2 >= C) continue;
        sw(r, k, r2, k2);
        const ok = mt().size > 0;
        sw(r, k, r2, k2);
        if (ok) return 1;
      }
    }
  }
  return 0;
}

// Ativa o efeito especial de um Prisma ("prism") combinado com outra peça
function triggerPrism(prismR, prismC, targetElem) {
  const g = G.g;
  const s = new Set([prismR * C + prismC]);
  const px0 = BX + prismC * CS + CS / 2, py0 = BY + prismR * CS + CS / 2;

  for (let r = 0; r < R; r++) {
    for (let k = 0; k < C; k++) {
      if (g[r][k].t === targetElem) {
        s.add(r * C + k);
        addBeam(px0, py0, BX + k * CS + CS / 2, BY + r * CS + CS / 2, EC[targetElem]);
      }
    }
  }
  G.mv--;
  G.tc++;
  G.atk = 1;
  G.cmb = 0;
  G.sk = .25;
  tx(W / 2, BY + 180, `🌈 PRISMA ${EL[targetElem].toUpperCase()}!`, "#ffd23b");
  clear(s);
}

// Expande efeitos especiais de peças marcadas para destruição (Peixe caçador + explosão em cruz)
function expandSpecialDestructions(initialSet) {
  const g = G.g;
  const all = new Set(initialSet);
  const queue = [...initialSet];
  const visitedSp = new Set();
  const weakElem = ((G.v.em % 5) + 2) % 5;

  while (queue.length > 0) {
    const idx = queue.shift();
    if (visitedSp.has(idx)) continue;
    const r = (idx / C) | 0, k = idx % C;
    const cell = g[r][k];
    if (!cell || !cell.sp) continue;
    visitedSp.add(idx);

    const cx = BX + k * CS + CS / 2, cy = BY + r * CS + CS / 2;

    if (cell.sp === "fish") {
      const candidates = [];
      for (let rr = 0; rr < R; rr++) {
        for (let kk = 0; kk < C; kk++) {
          const cIdx = rr * C + kk;
          if (!all.has(cIdx) && g[rr][kk].s > 0) {
            candidates.push({ rr, kk, cIdx, weak: g[rr][kk].t === weakElem });
          }
        }
      }
      const pool = candidates.filter(x => x.weak).length ? candidates.filter(x => x.weak) : candidates;
      const target = pool.length ? pool[(Math.random() * pool.length) | 0] : { rr: r, kk: k, cIdx: idx };

      const txPx = BX + target.kk * CS + CS / 2, tyPx = BY + target.rr * CS + CS / 2;
      addBeam(cx, cy, txPx, tyPx, "#4be37a");
      tx(txPx, tyPx - 14, "🐟", "#8fe1ff");

      const blastCoords = [
        [target.rr, target.kk],
        [target.rr - 1, target.kk],
        [target.rr + 1, target.kk],
        [target.rr, target.kk - 1],
        [target.rr, target.kk + 1]
      ];
      for (const [br, bk] of blastCoords) {
        if (br >= 0 && br < R && bk >= 0 && bk < C) {
          const bIdx = br * C + bk;
          if (!all.has(bIdx)) {
            all.add(bIdx);
            queue.push(bIdx);
          }
        }
      }
    } else if (cell.sp === "prism") {
      const elem = cell.t;
      for (let rr = 0; rr < R; rr++) {
        for (let kk = 0; kk < C; kk++) {
          if (g[rr][kk].t === elem) {
            const eIdx = rr * C + kk;
            if (!all.has(eIdx)) {
              all.add(eIdx);
              queue.push(eIdx);
            }
          }
        }
      }
      tx(cx, cy - 18, "🌈", "#ffd23b");
    }
  }

  return all;
}

function swp(r, k, r2, k2) {
  if (G.ph != "idle" || G.mv <= 0) return;
  G.sel = null;
  const a = G.g[r][k], b = G.g[r2][k2];

  if (a.sp === "prism" || b.sp === "prism") {
    sw(r, k, r2, k2);
    G.pr = [r, k, r2, k2];
    const prismCell = G.g[r2][k2].sp === "prism" ? G.g[r2][k2] : G.g[r][k];
    const otherCell = G.g[r2][k2].sp === "prism" ? G.g[r][k] : G.g[r2][k2];
    const prismPos = G.g[r2][k2].sp === "prism" ? [r2, k2] : [r, k];
    const targetElem = otherCell.sp === "prism" ? ((Math.random() * 5) | 0) : otherCell.t;
    prismCell.sp = null;
    triggerPrism(prismPos[0], prismPos[1], targetElem);
    return;
  }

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
  const analysis = analyzeMatches();
  const baseSet = q || analysis.matched;
  if (!baseSet.size) return endT();

  const s = expandSpecialDestructions(baseSet);
  G.pendingSpawns = q ? [] : analysis.spawns;

  G.cmb++;
  const n = [0, 0, 0, 0, 0];
  let fishCount = 0;
  s.forEach(i => {
    const cell = G.g[(i / C) | 0][i % C];
    n[cell.t]++;
    if (cell.sp === "fish") fishCount++;
    cell.d = 1;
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
  if (fishCount > 0) tot *= (1 + fishCount * 0.25);

  dmg(Math.round(tot));
  if (G.pendingSpawns.length) {
    const labels = G.pendingSpawns.map(sp => sp.sp === "prism" ? "🌈 PRISMA!" : "🐟 PEIXE!").join(" ");
    tx(W / 2, BY + 195, labels, "#8fe1ff");
  }
  if (G.cmb > 1) tx(W / 2, BY + 230, "Combo x" + G.cmb, "#ffd23b");
  G.ph = "clear";
  G.wt = .22;
}

function fall() {
  const spawnMap = new Map();
  for (const sp of (G.pendingSpawns || [])) {
    spawnMap.set(sp.r * C + sp.c, sp);
  }
  G.pendingSpawns = [];

  for (let k = 0; k < C; k++) {
    const col = [];
    for (let r = R - 1; r >= 0; r--) if (!G.g[r][k].d) col.push(G.g[r][k]);
    const n = R - col.length;
    for (let r = R - 1, i = 0; r >= 0; r--, i++) {
      const spInfo = spawnMap.get(r * C + k);
      if (spInfo) {
        G.g[r][k] = mk(spInfo.t, r, k, r * CS, spInfo.sp);
        G.g[r][k].s = 1.25;
      } else {
        G.g[r][k] = i < col.length ? col[i] : mk(Math.random() * 5 | 0, r, k, (r - n) * CS);
      }
    }
  }
  G.ph = "fall";
  G.wt = .32;
}

function endT() {
  G.ph = "idle";
  G.pr = null;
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
      else if (g.s > 1) g.s = Math.max(1, g.s - dt * 2.5);
    }
  }
  for (const f of G.fx) {
    f.t -= dt;
    f.y -= 30 * dt;
  }
  G.fx = G.fx.filter(f => f.t > 0);
  for (const b of G.beams) b.t -= dt;
  G.beams = G.beams.filter(b => b.t > 0);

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
      G.pr = null;
      if (G.eh <= 0) return fin(1);
      if (G.mv <= 0) return fin(0);
      if (!can()) fill();
    } else if (p == "clear") {
      fall();
    } else if (p == "fall") {
      clear();
    }
  }
}

const bar = (x, y, w, h, f, col) => {
  if (!c) return;
  c.fillStyle = "#0007";
  c.fillRect(x, y, w, h);
  c.fillStyle = col;
  c.fillRect(x, y, w * Math.max(0, Math.min(1, f)), h);
};

function drw() {
  if (!c) return;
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

  dm(c, em, W / 2, v.boss ? 112 : 100, (v.boss ? 2.1 : 1.75) + (G.es > 0 ? .2 : 0), 0, 1);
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

      if (q.sp === "prism") {
        const grad = c.createRadialGradient(px - rd * .2, py - rd * .2, rd * .15, px, py, rd * 1.08);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(.35, "#ff5a3c");
        grad.addColorStop(.65, "#46c964");
        grad.addColorStop(1, "#6d54d4");
        c.fillStyle = grad;
        c.beginPath();
        c.arc(px, py, rd * 1.05, 0, 7);
        c.fill();
        c.strokeStyle = "#fff";
        c.lineWidth = 2.5;
        c.stroke();

        c.font = Math.round(CS * .38 * q.s) + "px system-ui";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = "#fff";
        c.fillText("🌈", px, py + 1);
      } else {
        c.fillStyle = EC[q.t];
        c.beginPath();
        c.arc(px, py, rd, 0, 7);
        c.fill();
        c.fillStyle = "rgba(255,255,255,.3)";
        c.beginPath();
        c.arc(px - rd * .3, py - rd * .35, rd * .4, 0, 7);
        c.fill();

        if (q.sp === "fish") {
          c.strokeStyle = "#ffffff";
          c.lineWidth = 2.5;
          c.beginPath();
          c.arc(px, py, rd * 1.04, 0, 7);
          c.stroke();
        }

        c.font = Math.round(CS * .38 * q.s) + "px system-ui";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillStyle = "#fff";
        c.fillText(q.sp === "fish" ? "🐟" : EG[q.t], px, py + 2);

        if (q.sp === "fish") {
          c.font = "bold 12px system-ui";
          c.fillText(EG[q.t], px + rd * .72, py - rd * .68);
        }
      }

      if (G.sel && G.sel[0] == r && G.sel[1] == k) {
        c.strokeStyle = "#fff";
        c.lineWidth = 3;
        c.strokeRect(BX + k * CS + 3, BY + r * CS + 3, CS - 6, CS - 6);
      }
    }
  }

  for (const b of G.beams) {
    c.save();
    c.globalAlpha = Math.max(0, b.t / .35);
    c.strokeStyle = b.c;
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(b.x1, b.y1);
    c.lineTo(b.x2, b.y2);
    c.stroke();
    c.restore();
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
    dm(c, t.m, x + 28, 776, .75, 0, t.lvl);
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

if (cv) {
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
}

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
    if (U) U.style.display = "none";
    if (PZ) PZ.style.display = "block";
  } else {
    G.pause = 1;
    show(`<h2>Pausado</h2><button class=b onclick=pause()>Continuar</button><button class=b onclick="menu()">Sair para o menu</button>`);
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
  if (U && U.style.display != "none") {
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
