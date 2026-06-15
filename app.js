"use strict";

const TERRITORIES = [
  { id:"alaska", name:"Alaska", c:"na", x:75, y:86, w:78, h:54, n:["northwest","alberta","kamchatka"] },
  { id:"northwest", name:"Territori Nord-Ovest", c:"na", x:160, y:80, w:98, h:58, n:["alaska","alberta","ontario","greenland"] },
  { id:"greenland", name:"Groenlandia", c:"na", x:305, y:52, w:112, h:72, n:["northwest","ontario","quebec","iceland"] },
  { id:"alberta", name:"Alberta", c:"na", x:150, y:150, w:82, h:54, n:["alaska","northwest","ontario","westus"] },
  { id:"ontario", name:"Ontario", c:"na", x:242, y:148, w:82, h:58, n:["northwest","greenland","alberta","quebec","eastus","westus"] },
  { id:"quebec", name:"Quebec", c:"na", x:332, y:150, w:78, h:55, n:["greenland","ontario","eastus"] },
  { id:"westus", name:"Stati Uniti Occidentali", c:"na", x:165, y:220, w:96, h:62, n:["alberta","ontario","eastus","centralamerica"] },
  { id:"eastus", name:"Stati Uniti Orientali", c:"na", x:273, y:225, w:100, h:61, n:["ontario","quebec","westus","centralamerica"] },
  { id:"centralamerica", name:"America Centrale", c:"na", x:225, y:302, w:95, h:48, n:["westus","eastus","venezuela"] },
  { id:"venezuela", name:"Venezuela", c:"sa", x:282, y:370, w:82, h:50, n:["centralamerica","brazil","peru"] },
  { id:"peru", name:"Perù", c:"sa", x:300, y:430, w:76, h:54, n:["venezuela","brazil","argentina"] },
  { id:"brazil", name:"Brasile", c:"sa", x:386, y:410, w:96, h:78, n:["venezuela","peru","argentina","northafrica"] },
  { id:"argentina", name:"Argentina", c:"sa", x:334, y:492, w:82, h:56, n:["peru","brazil"] },
  { id:"iceland", name:"Islanda", c:"eu", x:474, y:112, w:65, h:42, n:["greenland","greatbritain","scandinavia"] },
  { id:"greatbritain", name:"Gran Bretagna", c:"eu", x:492, y:180, w:63, h:56, n:["iceland","scandinavia","northerneurope","westerneurope"] },
  { id:"scandinavia", name:"Scandinavia", c:"eu", x:574, y:126, w:80, h:70, n:["iceland","greatbritain","northerneurope","ukraine"] },
  { id:"westerneurope", name:"Europa Occidentale", c:"eu", x:500, y:257, w:77, h:62, n:["greatbritain","northerneurope","southerneurope","northafrica"] },
  { id:"northerneurope", name:"Europa Settentrionale", c:"eu", x:586, y:220, w:86, h:56, n:["greatbritain","scandinavia","westerneurope","southerneurope","ukraine"] },
  { id:"southerneurope", name:"Europa Meridionale", c:"eu", x:596, y:292, w:82, h:54, n:["westerneurope","northerneurope","ukraine","middleeast","egypt","northafrica"] },
  { id:"ukraine", name:"Ucraina", c:"eu", x:682, y:190, w:94, h:90, n:["scandinavia","northerneurope","southerneurope","ural","afghanistan","middleeast"] },
  { id:"northafrica", name:"Africa Settentrionale", c:"af", x:486, y:358, w:120, h:72, n:["brazil","westerneurope","southerneurope","egypt","eastafrica","congo"] },
  { id:"egypt", name:"Egitto", c:"af", x:624, y:366, w:72, h:54, n:["northafrica","southerneurope","middleeast","eastafrica"] },
  { id:"eastafrica", name:"Africa Orientale", c:"af", x:632, y:438, w:78, h:74, n:["northafrica","egypt","middleeast","congo","southafrica","madagascar"] },
  { id:"congo", name:"Congo", c:"af", x:548, y:456, w:72, h:62, n:["northafrica","eastafrica","southafrica"] },
  { id:"southafrica", name:"Sudafrica", c:"af", x:560, y:528, w:82, h:54, n:["congo","eastafrica","madagascar"] },
  { id:"madagascar", name:"Madagascar", c:"af", x:724, y:514, w:58, h:54, n:["eastafrica","southafrica"] },
  { id:"ural", name:"Urali", c:"as", x:790, y:142, w:72, h:70, n:["ukraine","siberia","china","afghanistan"] },
  { id:"siberia", name:"Siberia", c:"as", x:874, y:116, w:78, h:64, n:["ural","yakutsk","irkutsk","mongolia","china"] },
  { id:"yakutsk", name:"Yakutsk", c:"as", x:958, y:72, w:74, h:62, n:["siberia","irkutsk","kamchatka"] },
  { id:"kamchatka", name:"Kamchatka", c:"as", x:1048, y:92, w:86, h:80, n:["yakutsk","irkutsk","mongolia","japan","alaska"] },
  { id:"irkutsk", name:"Irkutsk", c:"as", x:946, y:194, w:76, h:58, n:["siberia","yakutsk","kamchatka","mongolia"] },
  { id:"mongolia", name:"Mongolia", c:"as", x:884, y:268, w:88, h:54, n:["siberia","irkutsk","kamchatka","japan","china"] },
  { id:"japan", name:"Giappone", c:"as", x:1000, y:286, w:54, h:58, n:["kamchatka","mongolia"] },
  { id:"afghanistan", name:"Afghanistan", c:"as", x:768, y:268, w:82, h:62, n:["ukraine","ural","china","india","middleeast"] },
  { id:"china", name:"Cina", c:"as", x:858, y:344, w:94, h:70, n:["ural","siberia","mongolia","afghanistan","india","siam"] },
  { id:"middleeast", name:"Medio Oriente", c:"as", x:706, y:360, w:84, h:68, n:["ukraine","southerneurope","egypt","eastafrica","afghanistan","india"] },
  { id:"india", name:"India", c:"as", x:804, y:426, w:78, h:66, n:["middleeast","afghanistan","china","siam"] },
  { id:"siam", name:"Siam", c:"as", x:902, y:438, w:70, h:54, n:["india","china","indonesia"] },
  { id:"indonesia", name:"Indonesia", c:"oc", x:874, y:510, w:74, h:46, n:["siam","newguinea","westaustralia"] },
  { id:"newguinea", name:"Nuova Guinea", c:"oc", x:970, y:506, w:82, h:46, n:["indonesia","eastaustralia","westaustralia"] },
  { id:"westaustralia", name:"Australia Occidentale", c:"oc", x:902, y:584, w:92, h:66, n:["indonesia","newguinea","eastaustralia"] },
  { id:"eastaustralia", name:"Australia Orientale", c:"oc", x:1010, y:584, w:92, h:66, n:["newguinea","westaustralia"] }
];

const CONTINENTS = {
  na:{ name:"Nord America", bonus:5 }, sa:{ name:"Sud America", bonus:2 },
  eu:{ name:"Europa", bonus:5 }, af:{ name:"Africa", bonus:3 },
  as:{ name:"Asia", bonus:7 }, oc:{ name:"Oceania", bonus:2 }
};
const COLORS = ["#35c6a8","#f45b69","#4d96ff","#f4c95d","#b56bff","#ff8a3d"];
const CARD_SYMBOLS = ["fanteria","cavalleria","artiglieria"];
const PHASES = ["rinforzi","attacco","spostamento"];

const Storage = {
  key: "worldConquestSaveV1",
  save(state) { localStorage.setItem(this.key, JSON.stringify(state)); },
  load() { try { return JSON.parse(localStorage.getItem(this.key)); } catch { return null; } },
  clear() { localStorage.removeItem(this.key); }
};

const Rules = {
  reinforcement(state, player) {
    const owned = Object.values(state.territories).filter(t => t.owner === player.id);
    let total = Math.max(3, Math.floor(owned.length / 3));
    for (const cid of Object.keys(CONTINENTS)) {
      const all = TERRITORIES.filter(t => t.c === cid);
      if (all.every(t => state.territories[t.id].owner === player.id)) total += CONTINENTS[cid].bonus;
    }
    return total;
  },
  dice(count) {
    return Array.from({ length: count }, () => 1 + Math.floor(Math.random() * 6)).sort((a,b) => b - a);
  },
  resolveAttack(from, to) {
    const attackDice = this.dice(Math.min(3, from.armies - 1));
    const defendDice = this.dice(Math.min(2, to.armies));
    let aLoss = 0, dLoss = 0;
    for (let i = 0; i < Math.min(attackDice.length, defendDice.length); i++) {
      if (attackDice[i] > defendDice[i]) dLoss++; else aLoss++;
    }
    return { attackDice, defendDice, aLoss, dLoss };
  },
  adjacent(a, b) {
    return TERRITORIES.find(t => t.id === a)?.n.includes(b);
  },
  hasWon(state, player) {
    const owned = Object.values(state.territories).filter(t => t.owner === player.id);
    const aliveEnemies = state.players.filter(p => !p.eliminated && p.id !== player.id);
    if (state.victoryMode === "total") return aliveEnemies.length === 0;
    const objective = player.objective;
    if (!objective) return false;
    if (objective.type === "territories") return owned.length >= objective.count;
    if (objective.type === "strong") return owned.filter(t => t.armies >= 2).length >= objective.count;
    if (objective.type === "continents") return objective.continents.every(cid => TERRITORIES.filter(t => t.c === cid).every(t => state.territories[t.id].owner === player.id));
    if (objective.type === "spread") return Object.keys(CONTINENTS).every(cid => TERRITORIES.filter(t => t.c === cid && state.territories[t.id].owner === player.id).length >= 2);
    return false;
  }
};

const Cards = {
  createDeck() {
    const cards = TERRITORIES.map((t, i) => ({ territory: t.id, symbol: CARD_SYMBOLS[i % 3] }));
    cards.push({ territory: null, symbol:"jolly" }, { territory: null, symbol:"jolly" });
    return this.shuffle(cards);
  },
  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = this.randomInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  randomInt(max) {
    if (window.crypto?.getRandomValues) {
      const values = new Uint32Array(1);
      window.crypto.getRandomValues(values);
      return values[0] % max;
    }
    return Math.floor(Math.random() * max);
  },
  draw(state) {
    if (!state.deck.length) state.deck = this.shuffle(state.discard.splice(0));
    return state.deck.pop();
  },
  validSet(cards) {
    if (cards.length !== 3) return false;
    const jokers = cards.filter(c => c.symbol === "jolly").length;
    const symbols = cards.filter(c => c.symbol !== "jolly").map(c => c.symbol);
    if (jokers === 1 && symbols.length === 2) return true;
    return new Set(symbols).size === 1 || new Set(symbols).size === 3;
  },
  setBonus(state) {
    const seq = [4,6,8,10,12,15];
    return state.cardSets < seq.length ? seq[state.cardSets] : 15 + (state.cardSets - seq.length + 1) * 5;
  },
  findValidHandSet(hand) {
    for (let a = 0; a < hand.length; a++) for (let b = a + 1; b < hand.length; b++) for (let c = b + 1; c < hand.length; c++) {
      const set = [hand[a], hand[b], hand[c]];
      if (this.validSet(set)) return [a,b,c];
    }
    return null;
  }
};

const Game = {
  state: null,
  selected: null,
  target: null,
  busy: false,
  objectives: [
    { type:"territories", text:"Conquista 24 territori", count:24 },
    { type:"strong", text:"Conquista 18 territori con almeno 2 armate", count:18 },
    { type:"continents", text:"Controlla Nord America e Africa", continents:["na","af"] },
    { type:"continents", text:"Controlla Europa e Oceania", continents:["eu","oc"] },
    { type:"continents", text:"Controlla Sud America e Asia", continents:["sa","as"] },
    { type:"spread", text:"Controlla almeno 2 territori in ogni continente" }
  ],
  start(config) {
    const players = Array.from({ length: config.playerCount }, (_, i) => ({
      id: i, name: config.humanCount > i ? `Umano ${i + 1}` : `Bot ${i + 1}`,
      human: config.humanCount > i, color: COLORS[i], cards: [], eliminated: false,
      objective: null, reserve: 0, stats: { conquered:0, lost:0 }
    }));
    const territories = this.assignTerritories(players);
    const extras = this.initialExtras(players.length);
    players.forEach(p => {
      let pool = extras;
      const owned = Object.keys(territories).filter(id => territories[id].owner === p.id);
      while (pool-- > 0) territories[owned[Math.floor(Math.random() * owned.length)]].armies++;
    });
    if (config.victoryMode === "objectives") {
      const obj = Cards.shuffle(this.objectives);
      players.forEach((p, i) => p.objective = obj[i % obj.length]);
    }
    this.state = {
      players, territories, deck: Cards.createDeck(), discard: [], cardSets: 0,
      current: 0, phase: "rinforzi", turn: 1, available: 0, conqueredThisTurn: false,
      victoryMode: config.victoryMode, botDifficulty: config.botDifficulty, log: []
    };
    this.beginTurn(true);
    UI.show("gameScreen");
  },
  assignTerritories(players) {
    const territories = {};
    const shuffledTerritories = Cards.shuffle(TERRITORIES);
    let queue = [];
    shuffledTerritories.forEach((territory, index) => {
      if (index % players.length === 0) queue = Cards.shuffle(players.map(p => p.id));
      territories[territory.id] = { owner: queue[index % players.length], armies: 1 };
    });
    return territories;
  },
  initialExtras(count) { return ({2:20,3:14,4:10,5:8,6:6})[count] || 8; },
  load(state) {
    this.state = state;
    this.state.players.forEach(p => {
      if (!Number.isFinite(p.reserve)) p.reserve = 0;
    });
    this.selected = null;
    this.target = null;
    UI.show("gameScreen");
    UI.render();
    this.maybeBot();
  },
  player() { return this.state.players[this.state.current]; },
  beginTurn(first = false) {
    const p = this.player();
    const gained = Rules.reinforcement(this.state, p);
    const carried = p.reserve || 0;
    this.state.phase = "rinforzi";
    this.state.available = gained + carried;
    p.reserve = 0;
    this.state.conqueredThisTurn = false;
    this.selected = null; this.target = null;
    this.log(`${p.name}: +${gained} rinforzi${carried ? `, ${carried} in riserva` : ""}`);
    if (!first) this.autosave();
    UI.render();
    this.maybeBot();
  },
  nextPhase() {
    const i = PHASES.indexOf(this.state.phase);
    if (i < 2) {
      this.state.phase = PHASES[i + 1];
      this.selected = null; this.target = null;
      UI.render(); this.autosave(); this.maybeBot();
    } else this.endTurn();
  },
  endTurn() {
    const p = this.player();
    p.reserve = this.state.available;
    if (p.reserve > 0) this.log(`${p.name} conserva ${p.reserve} armate`);
    this.state.available = 0;
    if (this.state.conqueredThisTurn) {
      const card = Cards.draw(this.state);
      if (card) { p.cards.push(card); this.log(`${p.name} pesca una carta`); }
    }
    if (Rules.hasWon(this.state, p)) return UI.endGame(p);
    this.state.current = (this.state.current + 1) % this.state.players.length;
    while (this.player().eliminated) this.state.current = (this.state.current + 1) % this.state.players.length;
    if (this.state.current === 0) this.state.turn++;
    this.beginTurn();
  },
  territory(id) { return this.state.territories[id]; },
  onTerritory(id) {
    if (this.busy || !this.player().human) return;
    const terr = this.territory(id);
    if (!this.selected) { this.select(id); return; }
    if (this.selected === id) { this.selected = null; this.target = null; UI.render(); return; }
    if (this.validTarget(id)) { this.target = id; UI.render(); return; }
    if (terr.owner === this.player().id) this.select(id);
    else UI.toast("Target non valido");
  },
  select(id) {
    this.selected = id;
    this.target = null;
    UI.render();
  },
  validTarget(id) {
    if (!this.selected) return false;
    const from = this.territory(this.selected), to = this.territory(id);
    if (!Rules.adjacent(this.selected, id)) return false;
    if (this.state.phase === "attacco") return from.owner === this.player().id && to.owner !== this.player().id && from.armies > 1;
    if (this.state.phase === "spostamento") return from.owner === this.player().id && to.owner === this.player().id && from.armies > 1;
    return false;
  },
  place() {
    if (this.state.phase !== "rinforzi" || !this.selected) return UI.toast("Seleziona un tuo territorio");
    const terr = this.territory(this.selected);
    if (terr.owner !== this.player().id) return UI.toast("Territorio nemico");
    if (this.state.available <= 0) return this.nextPhase();
    terr.armies++;
    this.state.available--;
    if (this.state.available <= 0) this.nextPhase();
    UI.render(); this.autosave();
  },
  attack() {
    if (this.state.phase !== "attacco" || !this.selected || !this.target) return UI.toast("Scegli attaccante e bersaglio");
    this.performAttack(this.selected, this.target);
    UI.render(); this.autosave();
  },
  performAttack(fromId, toId) {
    const from = this.territory(fromId), to = this.territory(toId);
    if (from.armies < 2 || from.owner === to.owner || !Rules.adjacent(fromId, toId)) return false;
    const attacker = this.state.players[from.owner], defender = this.state.players[to.owner];
    const result = Rules.resolveAttack(from, to);
    from.armies -= result.aLoss;
    to.armies -= result.dLoss;
    this.log(`${attacker.name} ${result.attackDice.join("-")} vs ${defender.name} ${result.defendDice.join("-")}`);
    if (to.armies <= 0) {
      const move = Math.max(1, Math.min(3, from.armies - 1));
      to.owner = from.owner;
      to.armies = move;
      from.armies -= move;
      attacker.stats.conquered++;
      defender.stats.lost++;
      this.state.conqueredThisTurn = true;
      this.log(`${attacker.name} conquista ${this.name(toId)}`);
      this.checkEliminated(defender);
      return true;
    }
    return false;
  },
  move() {
    if (this.state.phase !== "spostamento" || !this.selected || !this.target) return UI.toast("Scegli due territori confinanti");
    this.performMove(this.selected, this.target, Math.max(1, Math.floor((this.territory(this.selected).armies - 1) / 2)));
    this.endTurn();
  },
  performMove(fromId, toId, amount) {
    const from = this.territory(fromId), to = this.territory(toId);
    if (from.owner !== to.owner || !Rules.adjacent(fromId, toId) || from.armies <= 1) return false;
    amount = Math.max(1, Math.min(amount, from.armies - 1));
    from.armies -= amount; to.armies += amount;
    this.log(`Spostate ${amount} armate verso ${this.name(toId)}`);
    return true;
  },
  checkEliminated(player) {
    const owns = Object.values(this.state.territories).some(t => t.owner === player.id);
    if (!owns) {
      player.eliminated = true;
      this.player().cards.push(...player.cards);
      player.cards = [];
      this.log(`${player.name} eliminato`);
    }
  },
  tradeCards(indexes, player = this.player()) {
    const cards = indexes.map(i => player.cards[i]);
    if (!Cards.validSet(cards)) return false;
    const bonus = Cards.setBonus(this.state);
    this.state.cardSets++;
    this.state.available += bonus;
    indexes.sort((a,b) => b - a).forEach(i => this.state.discard.push(player.cards.splice(i, 1)[0]));
    cards.forEach(card => {
      if (card.territory && this.territory(card.territory)?.owner === player.id) this.territory(card.territory).armies += 2;
    });
    this.log(`${player.name} consegna carte: +${bonus}`);
    UI.render(); this.autosave();
    return true;
  },
  log(text) {
    this.state.log.unshift(text);
    this.state.log = this.state.log.slice(0, 12);
  },
  autosave() { Storage.save(this.state); },
  name(id) { return TERRITORIES.find(t => t.id === id)?.name || id; },
  maybeBot() {
    if (!this.state || this.player().human || this.busy) return;
    this.busy = true;
    setTimeout(() => {
      Bot.playTurn()
        .catch(error => {
          console.error(error);
          this.log(`Errore bot: ${this.player().name}`);
        })
        .finally(() => {
          this.busy = false;
          UI.render();
          this.maybeBot();
        });
    }, 300);
  }
};

const Bot = {
  async playTurn() {
    const p = Game.player();
    while (p.cards.length >= 5 || Cards.findValidHandSet(p.cards)) {
      const set = Cards.findValidHandSet(p.cards);
      if (!set) break;
      Game.tradeCards(set, p);
    }
    this.placeReinforcements(p);
    await this.wait();
    this.attackPhase(p);
    await this.wait();
    this.movePhase(p);
    Game.endTurn();
  },
  placeReinforcements(p) {
    const owned = this.owned(p);
    while (Game.state.available > 0) {
      const border = owned.filter(id => TERRITORIES.find(t => t.id === id).n.some(n => Game.territory(n).owner !== p.id));
      const pick = (border.length ? border : owned).sort((a,b) => Game.territory(a).armies - Game.territory(b).armies)[0];
      Game.territory(pick).armies++;
      Game.state.available--;
    }
    Game.log(`${p.name} piazza rinforzi`);
    Game.state.phase = "attacco";
    UI.render(); Game.autosave();
  },
  attackPhase(p) {
    const maxAttacks = Game.state.botDifficulty === "hard" ? 12 : Game.state.botDifficulty === "easy" ? 4 : 8;
    let conquered = false;
    for (let i = 0; i < maxAttacks; i++) {
      const option = this.bestAttack(p, conquered);
      if (!option) break;
      const won = Game.performAttack(option.from, option.to);
      conquered = conquered || won;
      if (conquered && Game.state.botDifficulty !== "hard" && Math.random() < .45) break;
    }
    Game.state.phase = "spostamento";
    UI.render(); Game.autosave();
  },
  bestAttack(p, needsConquest) {
    const options = [];
    for (const id of this.owned(p)) {
      const from = Game.territory(id);
      if (from.armies < 3) continue;
      for (const n of TERRITORIES.find(t => t.id === id).n) {
        const to = Game.territory(n);
        if (to.owner !== p.id && from.armies > to.armies + (needsConquest ? 1 : 0)) options.push({ from:id, to:n, score:from.armies - to.armies });
      }
    }
    return options.sort((a,b) => b.score - a.score)[0];
  },
  movePhase(p) {
    const candidates = this.owned(p)
      .filter(id => Game.territory(id).armies > 2)
      .map(id => ({ id, safe: TERRITORIES.find(t => t.id === id).n.every(n => Game.territory(n).owner === p.id) }))
      .filter(x => x.safe);
    for (const c of candidates) {
      const target = TERRITORIES.find(t => t.id === c.id).n.find(n => Game.territory(n).owner === p.id && TERRITORIES.find(t => t.id === n).n.some(nn => Game.territory(nn).owner !== p.id));
      if (target) { Game.performMove(c.id, target, Math.floor((Game.territory(c.id).armies - 1) / 2)); break; }
    }
  },
  owned(p) { return Object.keys(Game.state.territories).filter(id => Game.territory(id).owner === p.id); },
  wait() { return new Promise(r => setTimeout(r, 260)); }
};

const MapView = {
  scale: .72, tx: -60, ty: 20, pointers: new Map(), lastDist: 0, tapCandidate: null,
  init() {
    const layer = document.getElementById("mapLayer");
    layer.innerHTML = "";
    for (const t of TERRITORIES) {
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.dataset.id = t.id;
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", t.x); rect.setAttribute("y", t.y);
      rect.setAttribute("width", t.w); rect.setAttribute("height", t.h);
      rect.setAttribute("rx", 15);
      rect.classList.add("territory");
      const name = document.createElementNS("http://www.w3.org/2000/svg", "text");
      name.setAttribute("x", t.x + t.w/2); name.setAttribute("y", t.y + t.h/2 - 13);
      name.classList.add("territory-name"); name.textContent = t.name.split(" ")[0];
      const army = document.createElementNS("http://www.w3.org/2000/svg", "text");
      army.setAttribute("x", t.x + t.w/2); army.setAttribute("y", t.y + t.h/2 + 7);
      army.classList.add("army-label");
      g.append(rect, name, army);
      layer.appendChild(g);
    }
    const vp = document.getElementById("mapViewport");
    vp.addEventListener("pointerdown", e => this.down(e));
    vp.addEventListener("pointermove", e => this.move(e));
    vp.addEventListener("pointerup", e => this.up(e));
    vp.addEventListener("pointercancel", e => this.up(e));
    vp.addEventListener("wheel", e => this.wheel(e), { passive:false });
    this.apply();
  },
  render() {
    for (const g of document.querySelectorAll("#mapLayer g")) {
      const id = g.dataset.id, state = Game.territory(id), player = Game.state.players[state.owner];
      const rect = g.querySelector("rect"), army = g.querySelector(".army-label");
      rect.setAttribute("fill", player?.color || "#555");
      rect.classList.toggle("selected", Game.selected === id);
      rect.classList.toggle("valid", Game.validTarget(id));
      rect.classList.toggle("eliminated", player?.eliminated);
      army.textContent = state.armies;
    }
  },
  down(e) {
    const territoryNode = e.target.closest ? e.target.closest("g[data-id]") : null;
    this.pointers.set(e.pointerId, { x:e.clientX, y:e.clientY, startX:e.clientX, startY:e.clientY });
    this.tapCandidate = territoryNode ? { pointerId:e.pointerId, id:territoryNode.dataset.id, x:e.clientX, y:e.clientY, moved:false } : null;
    e.currentTarget.setPointerCapture(e.pointerId);
  },
  move(e) {
    if (!this.pointers.has(e.pointerId)) return;
    const prev = this.pointers.get(e.pointerId);
    this.pointers.set(e.pointerId, { x:e.clientX, y:e.clientY });
    if (this.tapCandidate?.pointerId === e.pointerId && Math.hypot(e.clientX - this.tapCandidate.x, e.clientY - this.tapCandidate.y) > 8) {
      this.tapCandidate.moved = true;
    }
    if (this.tapCandidate?.pointerId === e.pointerId && !this.tapCandidate.moved) return;
    const pts = [...this.pointers.values()];
    if (pts.length === 1) {
      this.tx += e.clientX - prev.x; this.ty += e.clientY - prev.y;
    } else if (pts.length >= 2) {
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      if (this.lastDist) this.zoom(d / this.lastDist, (pts[0].x + pts[1].x) / 2, (pts[0].y + pts[1].y) / 2);
      this.lastDist = d;
    }
    this.apply();
  },
  up(e) {
    const tap = this.tapCandidate;
    this.pointers.delete(e.pointerId);
    this.lastDist = 0;
    if (tap?.pointerId === e.pointerId) {
      const moved = tap.moved || Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 8;
      this.tapCandidate = null;
      if (!moved) Game.onTerritory(tap.id);
    }
  },
  wheel(e) { e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.12 : .88, e.clientX, e.clientY); this.apply(); },
  zoom(factor, cx, cy) {
    const old = this.scale;
    this.scale = Math.max(.38, Math.min(2.4, this.scale * factor));
    this.tx = cx - (cx - this.tx) * (this.scale / old);
    this.ty = cy - (cy - this.ty) * (this.scale / old);
  },
  apply() { document.getElementById("worldMap").style.transform = `translate(${this.tx}px, ${this.ty}px) scale(${this.scale})`; }
};

const UI = {
  init() {
    MapView.init();
    document.getElementById("newGameBtn").onclick = () => this.show("setupScreen");
    document.getElementById("backMenuBtn").onclick = () => this.show("menuScreen");
    document.getElementById("restartBtn").onclick = () => this.show("setupScreen");
    document.getElementById("endMenuBtn").onclick = () => this.show("menuScreen");
    document.getElementById("loadGameBtn").onclick = () => {
      const save = Storage.load();
      if (save) Game.load(save); else this.toast("Nessun salvataggio trovato");
    };
    document.getElementById("setupForm").onsubmit = e => {
      e.preventDefault();
      const playerCount = +document.getElementById("playerCount").value;
      const humanCount = Math.min(+document.getElementById("humanCount").value, playerCount);
      Game.start({
        playerCount, humanCount,
        botDifficulty: document.getElementById("botDifficulty").value,
        victoryMode: document.querySelector("[name=victoryMode]:checked").value
      });
    };
    document.getElementById("placeBtn").onclick = () => Game.place();
    document.getElementById("attackBtn").onclick = () => Game.attack();
    document.getElementById("moveBtn").onclick = () => Game.move();
    document.getElementById("skipBtn").onclick = () => Game.nextPhase();
    document.getElementById("cardsBtn").onclick = () => this.cardsModal();
    document.getElementById("objectiveBtn").onclick = () => this.objectiveModal();
    document.getElementById("pauseBtn").onclick = () => this.pauseModal();
    document.getElementById("rulesMenuBtn").onclick = () => this.rulesModal();
    document.getElementById("modalClose").onclick = () => this.closeModal();
    document.getElementById("modalBackdrop").onclick = e => { if (e.target.id === "modalBackdrop") this.closeModal(); };
  },
  show(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
    if (id === "gameScreen" && Game.state) this.render();
  },
  render() {
    if (!Game.state) return;
    const p = Game.player();
    document.getElementById("hudPlayer").textContent = p.name;
    document.getElementById("hudPlayer").style.color = p.color;
    document.getElementById("hudPhase").textContent = Game.state.phase;
    document.getElementById("hudTurn").textContent = Game.state.turn;
    document.getElementById("hudArmies").textContent = Game.state.available;
    document.getElementById("selectionInfo").textContent = this.selectionText();
    document.getElementById("placeBtn").disabled = Game.state.phase !== "rinforzi" || !p.human;
    document.getElementById("attackBtn").disabled = Game.state.phase !== "attacco" || !p.human;
    document.getElementById("moveBtn").disabled = Game.state.phase !== "spostamento" || !p.human;
    document.getElementById("skipBtn").disabled = !p.human;
    document.getElementById("log").innerHTML = Game.state.log.map(x => `<div>${this.escape(x)}</div>`).join("");
    MapView.render();
  },
  selectionText() {
    if (!Game.selected) return "Tocca un territorio";
    const a = Game.territory(Game.selected), p = Game.state.players[a.owner];
    const base = `${Game.name(Game.selected)} • ${p.name} • ${a.armies} armate`;
    if (Game.target) return `${base} → ${Game.name(Game.target)}`;
    return base;
  },
  toast(text) {
    const el = document.getElementById("toast");
    el.textContent = text; el.classList.add("show");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => el.classList.remove("show"), 1600);
  },
  modal(title, html) {
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalBody").innerHTML = html;
    document.getElementById("modalBackdrop").hidden = false;
  },
  closeModal() { document.getElementById("modalBackdrop").hidden = true; },
  cardsModal() {
    const p = Game.player();
    const rows = p.cards.map((c, i) => `<div class="card-row"><strong>${i + 1}. ${c.symbol}</strong><br>${c.territory ? Game.name(c.territory) : "Jolly"}</div>`).join("") || "<p>Nessuna carta.</p>";
    const set = Cards.findValidHandSet(p.cards);
    this.modal("Carte", `<div class="grid">${rows}</div><p>Prossimo bonus: <strong>${Cards.setBonus(Game.state)}</strong></p>${set && p.human ? '<button id="tradeBtn" class="primary">Consegna set valido</button>' : ""}`);
    const btn = document.getElementById("tradeBtn");
    if (btn) btn.onclick = () => { Game.tradeCards(set); this.closeModal(); };
  },
  objectiveModal() {
    const human = Game.state.players.find(p => p.human);
    const text = Game.state.victoryMode === "total" ? "Conquista tutti gli avversari." : human.objective.text;
    this.modal("Obiettivo", `<div class="rule-box">${this.escape(text)}</div>`);
  },
  pauseModal() {
    this.modal("Pausa", `<div class="grid">
      <button id="saveBtn" class="primary">Salva ora</button>
      <button id="rulesInGameBtn">Regole</button>
      <button id="menuPauseBtn">Torna al menu</button>
    </div>`);
    document.getElementById("saveBtn").onclick = () => { Game.autosave(); this.toast("Partita salvata"); this.closeModal(); };
    document.getElementById("rulesInGameBtn").onclick = () => this.rulesModal();
    document.getElementById("menuPauseBtn").onclick = () => { this.closeModal(); this.show("menuScreen"); };
  },
  rulesModal() {
    this.modal("Regole", `<div class="grid">
      <div class="rule-box"><strong>Turno:</strong> rinforzi, attacco, spostamento.</div>
      <div class="rule-box"><strong>Rinforzi:</strong> max(3, territori/3) + bonus continenti + carte.</div>
      <div class="rule-box"><strong>Attacco:</strong> massimo 3 dadi contro 2; i pareggi favoriscono il difensore.</div>
      <div class="rule-box"><strong>Carte:</strong> 3 uguali, 3 diverse o 2 carte + jolly. Bonus 4, 6, 8, 10, 12, 15, poi +5.</div>
    </div>`);
  },
  endGame(winner) {
    Storage.clear();
    document.getElementById("winnerTitle").textContent = `${winner.name} domina il mondo`;
    document.getElementById("statsBox").innerHTML = Game.state.players.map(p => {
      const owned = Object.values(Game.state.territories).filter(t => t.owner === p.id).length;
      return `<div><span>${this.escape(p.name)}</span><strong>${owned} territori, ${p.stats.conquered} conquiste</strong></div>`;
    }).join("");
    this.show("endScreen");
  },
  escape(text) {
    return String(text).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  }
};

UI.init();
window.WorldConquest = { Game, MapView, Rules, Cards, Bot, UI, Storage, TERRITORIES, CONTINENTS };
