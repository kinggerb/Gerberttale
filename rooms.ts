import { Room, Tile } from './types';

export const TILE_SIZE = 32;

function t(type: Tile['type'], extra?: Partial<Tile>): Tile {
  const solid = ['wall','wall_ruins','pillar','lava','bookshelf','counter','table','bed','fireplace','sink','couch','tv','fall','crystal','button'];
  const wl = type === 'door_locked' ? false : !solid.includes(type);
  return { type, walkable: wl, ...extra };
}
const F=()=>t('floor'),W=()=>t('wall'),WR=()=>t('wall_ruins'),G=()=>t('grass'),P=()=>t('pillar'),T=()=>t('torch');
const BS=()=>t('bookshelf'),CT=()=>t('counter'),TB=()=>t('table'),BD=()=>t('bed'),FP=()=>t('fireplace');
const RG=()=>t('rug'),TV=()=>t('tv'),CH=()=>t('couch'),SK=()=>t('sink');
const LV=()=>t('leaves');

function makeRoom(id: string, name: string, w: number, h: number, builder: (x: number, y: number) => Tile): Room {
  const tiles: Tile[][] = [];
  for (let y = 0; y < h; y++) { const row: Tile[] = []; for (let x = 0; x < w; x++) row.push(builder(x, y)); tiles.push(row); }
  return { id, name, width: w, height: h, tiles };
}
function tp(tx: number, ty: number) { return { x: tx * TILE_SIZE + TILE_SIZE / 2, y: ty * TILE_SIZE + TILE_SIZE / 2 }; }

const echoD = [
  ['* "I wish I could see the real stars..."','* (The flower echoes softly.)'],
  ['* "Do you think anyone will come?"','* (A hopeful whisper repeats.)'],
  ['* "Behind you."','* (Nothing is there.)'],
  ['* "Shhh... listen..."','* (Only dripping water.)'],
  ['* "Don\'t forget."','* (Forget what?)'],
  ['* "The king is kind... right?"','* (The voice trails off.)'],
  ['* "Three... two... one..."','* (Nothing happens.)'],
  ['* "I\'m going to get out someday."','* (The echo sounds determined.)'],
  ['* "tra la la."','* (A melody repeats.)'],
  ['* "I saw something in the dark."','* (The flower sounds scared.)'],
  ['* "If only flowers could walk..."','* (This one seems wistful.)'],
  ['* "A long time ago..."','* (The rest is too quiet to hear.)'],
];
function EF(x:number,y:number){return t('flower',{interactText:echoD[(x*7+y*13)%echoD.length]});}

export const rooms: Record<string, Room> = {};

// ═══════════════════════════════════════════
//              THE RUINS
// ═══════════════════════════════════════════

// 1. Flower Bed — pitch black, you wake up here
rooms['ruins_flowerbed'] = makeRoom('ruins_flowerbed','...',10,12,(x,y)=>{
  if(x===5&&y===0)return t('door',{walkable:true,doorTo:'ruins_entry',doorSpawn:tp(7,12)});
  if(y===0&&x!==5)return W();if(y===11)return W();if(x===0||x===9)return W();
  // Flower patch in center
  if(x>=3&&x<=6&&y>=6&&y<=8)return G();
  // Leaves scattered
  if(x===2&&y===4)return LV();if(x===7&&y===4)return LV();if(x===3&&y===10)return LV();if(x===6&&y===10)return LV();
  return F();
});

// 2. Entry hall — Flowey area, first purple corridor
rooms['ruins_entry'] = makeRoom('ruins_entry','Ruins',14,14,(x,y)=>{
  if(x===7&&y===13)return t('door',{walkable:true,doorTo:'ruins_flowerbed',doorSpawn:tp(5,1)});
  if(x===7&&y===0)return t('door',{walkable:true,doorTo:'ruins_hall1',doorSpawn:tp(7,13)});
  if(y===0&&x!==7)return WR();if(y===13&&x!==7)return WR();if(x===0||x===13)return WR();
  // Toriel's silhouette NPC
  if(x===7&&y===4)return t('npc',{walkable:false,npcName:'toriel_intro',interactText:['* Greetings, little one.','* I am TORIEL, caretaker of the RUINS.','* Follow me. I will guide you through.']});
  // Pillars
  if(x===3&&y===3)return P();if(x===10&&y===3)return P();
  if(x===3&&y===10)return P();if(x===10&&y===10)return P();
  // Save
  if(x===7&&y===8)return t('save',{walkable:true,interactText:['* The shadow of the ruins looms above you.','* ...but it fills you with determination.','* HP fully restored!']});
  // Leaves
  if(x===5&&y===6)return LV();if(x===9&&y===6)return LV();
  return F();
});

// 3. First hall — Toriel explains puzzles
rooms['ruins_hall1'] = makeRoom('ruins_hall1','Ruins',30,9,(x,y)=>{
  if(x===0&&y===5)return t('door',{walkable:true,doorTo:'ruins_entry',doorSpawn:tp(7,1)});
  if(x===29&&y===5)return t('door',{walkable:true,doorTo:'ruins_puzzle1',doorSpawn:tp(1,6)});
  if(y===0||y===8)return WR();if(x===0&&y!==5)return WR();if(x===29&&y!==5)return WR();
  // Signs
  if(x===8&&y===4)return t('sign',{walkable:false,interactText:['* "Only the fearless may proceed."','* "Brave ones, foolish ones."','* "Both walk not the middle road."']});
  if(x===20&&y===4)return t('sign',{walkable:false,interactText:['* "The western room is the eastern room\'s blueprint."']});
  // Pillars
  if(x===5&&y===2)return P();if(x===14&&y===2)return P();if(x===24&&y===2)return P();
  if(x===5&&y===6)return P();if(x===14&&y===6)return P();if(x===24&&y===6)return P();
  // Leaves
  if(x===10&&y===3)return LV();if(x===18&&y===6)return LV();if(x===26&&y===3)return LV();
  // Froggit NPC
  if(x===12&&y===5)return t('npc',{walkable:false,npcName:'froggit_npc',interactText:['* Ribbit ribbit.','* (It seems to be saying something about mercy.)']});
  return F();
});

// 4. Puzzle room 1 — button on floor
rooms['ruins_puzzle1'] = makeRoom('ruins_puzzle1','Ruins - Puzzle',14,14,(x,y)=>{
  if(x===0&&y===6)return t('door',{walkable:true,doorTo:'ruins_hall1',doorSpawn:tp(28,5)});
  if(x===7&&y===0)return t('door',{walkable:true,doorTo:'ruins_hall2',doorSpawn:tp(5,11)});
  if(y===0&&x!==7)return WR();if(y===13)return WR();if(x===0&&y!==6)return WR();if(x===13)return WR();
  // Button puzzle — step on button to open path
  if(x===7&&y===7)return t('button',{walkable:false,interactText:['* You pressed the button.','* A click echoes through the room.']});
  // Water/spikes decorative
  if(y===4&&x>=3&&x<=10)return t('water');
  // Pillars
  if(x===3&&y===3)return P();if(x===10&&y===3)return P();
  if(x===3&&y===10)return P();if(x===10&&y===10)return P();
  // Leaves
  if(x===5&&y===9)return LV();if(x===9&&y===9)return LV();
  return F();
});

// 5. Second hall — longer, with encounters
rooms['ruins_hall2'] = makeRoom('ruins_hall2','Ruins',35,9,(x,y)=>{
  if(x===0&&y===5)return t('door',{walkable:true,doorTo:'ruins_puzzle1',doorSpawn:tp(7,1)});
  if(x===34&&y===5)return t('door',{walkable:true,doorTo:'ruins_puzzle2',doorSpawn:tp(1,7)});
  if(y===0||y===8)return WR();if(x===0&&y!==5)return WR();if(x===34&&y!==5)return WR();
  // Monsters
  if(x===10&&y===4)return t('monster',{walkable:true,monsterType:'froggit'});
  if(x===22&&y===5)return t('monster',{walkable:true,monsterType:'loox'});
  // Pillars
  if(x===6&&y===2)return P();if(x===17&&y===2)return P();if(x===28&&y===2)return P();
  // Leaves
  if(x===8&&y===6)return LV();if(x===15&&y===3)return LV();if(x===24&&y===6)return LV();if(x===31&&y===3)return LV();
  // Sign
  if(x===14&&y===4)return t('sign',{walkable:false,interactText:['* "Three out of four grey rocks recommend you push them."']});
  return F();
});

// 6. Puzzle room 2 — rock pushing concept
rooms['ruins_puzzle2'] = makeRoom('ruins_puzzle2','Ruins - Puzzle',12,14,(x,y)=>{
  if(x===0&&y===7)return t('door',{walkable:true,doorTo:'ruins_hall2',doorSpawn:tp(33,5)});
  if(x===6&&y===0)return t('door',{walkable:true,doorTo:'ruins_hall3',doorSpawn:tp(5,12)});
  if(y===0&&x!==6)return WR();if(y===13)return WR();if(x===0&&y!==7)return WR();if(x===11)return WR();
  // Buttons
  if(x===4&&y===5)return t('button',{walkable:false,interactText:['* Click!','* Something opened nearby.']});
  if(x===8&&y===9)return t('button',{walkable:false,interactText:['* Click!','* A distant rumble...']});
  // Pillars (rocks)
  if(x===3&&y===3)return P();if(x===9&&y===3)return P();
  if(x===6&&y===7)return P();
  // Leaves
  if(x===2&&y===11)return LV();if(x===9&&y===11)return LV();if(x===5&&y===4)return LV();
  return F();
});

// 7. Third hall — encounters, leads to leaf room
rooms['ruins_hall3'] = makeRoom('ruins_hall3','Ruins',28,9,(x,y)=>{
  if(x===0&&y===5)return t('door',{walkable:true,doorTo:'ruins_puzzle2',doorSpawn:tp(6,1)});
  if(x===27&&y===5)return t('door',{walkable:true,doorTo:'ruins_leaves',doorSpawn:tp(1,7)});
  if(y===0||y===8)return WR();if(x===0&&y!==5)return WR();if(x===27&&y!==5)return WR();
  // Monsters
  if(x===9&&y===4)return t('monster',{walkable:true,monsterType:'vegetoid'});
  if(x===20&&y===5)return t('monster',{walkable:true,monsterType:'froggit'});
  // Leaves everywhere
  if(x===4&&y===3)return LV();if(x===7&&y===6)return LV();if(x===13&&y===3)return LV();
  if(x===16&&y===6)return LV();if(x===22&&y===3)return LV();if(x===25&&y===6)return LV();
  // Sign
  if(x===14&&y===4)return t('sign',{walkable:false,interactText:['* "Did you miss it? Spider Bake Sale down south."']});
  // Pillars
  if(x===6&&y===2)return P();if(x===18&&y===2)return P();
  return F();
});

// 8. Leaf room — big room with leaves pile, spider shop south
rooms['ruins_leaves'] = makeRoom('ruins_leaves','Ruins',18,14,(x,y)=>{
  if(x===0&&y===7)return t('door',{walkable:true,doorTo:'ruins_hall3',doorSpawn:tp(26,5)});
  if(x===17&&y===7)return t('door',{walkable:true,doorTo:'ruins_hall4',doorSpawn:tp(1,5)});
  // Spider shop entrance south
  if(x===9&&y===13)return t('door',{walkable:true,doorTo:'ruins_spider',doorSpawn:tp(5,1)});
  if(y===0)return WR();if(y===13&&x!==9)return WR();if(x===0&&y!==7)return WR();if(x===17&&y!==7)return WR();
  // Big leaf pile
  if(x>=6&&x<=11&&y>=4&&y<=8)return LV();
  // Pillars
  if(x===3&&y===3)return P();if(x===14&&y===3)return P();
  if(x===3&&y===10)return P();if(x===14&&y===10)return P();
  // Monster
  if(x===14&&y===6)return t('monster',{walkable:true,monsterType:'loox'});
  // Save
  if(x===4&&y===7)return t('save',{walkable:true,interactText:['* Playfully crinkling through the leaves...','* ...fills you with determination.','* HP fully restored!']});
  return F();
});

// 9. Spider bake sale (side room)
rooms['ruins_spider'] = makeRoom('ruins_spider','Spider Bake Sale',11,9,(x,y)=>{
  if(x===5&&y===0)return t('door',{walkable:true,doorTo:'ruins_leaves',doorSpawn:tp(9,12)});
  if(y===0&&x!==5)return WR();if(y===8||x===0||x===10)return WR();
  // Spider web decorations
  if(x===2&&y===2)return G();if(x===8&&y===2)return G();
  // Spider donut stand
  if(x===5&&y===4)return t('npc',{walkable:false,npcName:'spider',interactText:['* Ahuhuhu~ Welcome to our bake sale!','* Spider Donut — 7G','* All proceeds go to spiders.']});
  // Sign
  if(x===3&&y===6)return t('sign',{walkable:false,interactText:['* "Spider Bake Sale!"','* "All proceeds go to real spiders."']});
  if(x===7&&y===6)return t('chest',{walkable:false,chestContents:'Spider Donut',interactText:['* You bought a Spider Donut!','* It restores 12 HP.']});
  return F();
});

// 10. Fourth hall — more encounters, leads to balcony
rooms['ruins_hall4'] = makeRoom('ruins_hall4','Ruins',30,9,(x,y)=>{
  if(x===0&&y===5)return t('door',{walkable:true,doorTo:'ruins_leaves',doorSpawn:tp(16,7)});
  if(x===29&&y===5)return t('door',{walkable:true,doorTo:'ruins_balcony',doorSpawn:tp(1,6)});
  if(y===0||y===8)return WR();if(x===0&&y!==5)return WR();if(x===29&&y!==5)return WR();
  // Monsters
  if(x===8&&y===4)return t('monster',{walkable:true,monsterType:'vegetoid'});
  if(x===18&&y===5)return t('monster',{walkable:true,monsterType:'froggit'});
  if(x===25&&y===4)return t('monster',{walkable:true,monsterType:'loox'});
  // Leaves
  if(x===5&&y===6)return LV();if(x===12&&y===3)return LV();if(x===21&&y===6)return LV();if(x===27&&y===3)return LV();
  // Pillars
  if(x===10&&y===2)return P();if(x===22&&y===2)return P();
  return F();
});

// 11. Balcony — overlook, then path to Toriel's home
rooms['ruins_balcony'] = makeRoom('ruins_balcony','Ruins - Balcony',16,12,(x,y)=>{
  if(x===0&&y===6)return t('door',{walkable:true,doorTo:'ruins_hall4',doorSpawn:tp(28,5)});
  if(x===8&&y===0)return t('door',{walkable:true,doorTo:'ruins_toriel_yard',doorSpawn:tp(8,11)});
  if(y===0&&x!==8)return WR();if(y===11)return WR();if(x===0&&y!==6)return WR();if(x===15)return WR();
  // Railing/overlook at top
  if(y===2&&x>=2&&x<=13)return P();
  // Froggit NPC
  if(x===5&&y===5)return t('npc',{walkable:false,npcName:'froggit_npc',interactText:['* Ribbit.','* (The view from here is breathtaking.)']});
  // Leaves
  if(x===3&&y===8)return LV();if(x===12&&y===8)return LV();if(x===7&&y===9)return LV();
  // Pillar
  if(x===4&&y===4)return P();if(x===12&&y===4)return P();
  return F();
});

// 12. Toriel's yard — tree, leads to home
rooms['ruins_toriel_yard'] = makeRoom('ruins_toriel_yard','Home',14,14,(x,y)=>{
  if(x===8&&y===13)return t('door',{walkable:true,doorTo:'ruins_balcony',doorSpawn:tp(8,1)});
  if(x===7&&y===3)return t('door',{walkable:true,doorTo:'toriel_home',doorSpawn:tp(8,9)});
  if(y===0)return WR();if(y===13&&x!==8)return WR();if(x===0||x===13)return WR();
  // Big tree
  if(x===7&&y===7)return P();if(x===6&&y===7)return P();if(x===8&&y===7)return P();
  if(x===7&&y===6)return P();
  // Leaves under tree
  if(x>=5&&x<=9&&y>=8&&y<=10)return LV();
  // Save
  if(x===4&&y===5)return t('save',{walkable:true,interactText:['* Seeing such a cute, tidy house...','* ...fills you with determination.','* HP fully restored!']});
  // House front (wall_ruins as house walls)
  if(x>=5&&x<=9&&y>=1&&y<=2)return WR();
  if(x===6&&y===3)return WR();if(x===8&&y===3)return WR();if(x===9&&y===3)return WR();
  return F();
});

// 13. Toriel's home — main floor
rooms['toriel_home'] = makeRoom('toriel_home',"Toriel's Home",18,12,(x,y)=>{
  // Main door (south exit back to yard)
  if(x===8&&y===11)return t('door',{walkable:true,doorTo:'ruins_toriel_yard',doorSpawn:tp(7,4)});
  // Your room (west)
  if(x===3&&y===3)return t('door',{walkable:true,doorTo:'toriel_yourroom',doorSpawn:tp(5,8)});
  // Basement (east)
  if(x===15&&y===8)return t('door',{walkable:true,doorTo:'toriel_basement',doorSpawn:tp(2,5)});
  // Walls — wooden house interior
  if(y===0||y===11&&x!==8)return WR();if(x===0||x===17)return WR();
  // Toriel NPC
  if(x===5&&y===5)return t('npc',{walkable:false,npcName:'toriel_home',interactText:['* Welcome to your new home, my child!','* I have prepared a room for you.','* And I made your favorite... Butterscotch Pie!','* ...you do like butterscotch, don\'t you?']});
  // Furniture
  if(x===3&&y===1)return FP();if(x===4&&y===1)return FP();
  if(x===7&&y===1)return BS();if(x===8&&y===1)return BS();
  if(x===12&&y===1)return BS();if(x===13&&y===1)return BS();
  if(x===9&&y===5)return TB();if(x===10&&y===5)return TB();// dining table
  if(x===9&&y===6)return CH();if(x===10&&y===6)return CH();
  if(x===14&&y===2)return CT();if(x===15&&y===2)return CT();if(x===16&&y===2)return CT();// kitchen
  if(x===16&&y===3)return SK();
  // Rug
  if(x>=7&&x<=10&&y>=8&&y<=9)return RG();
  // Stairs down sign
  if(x===15&&y===7)return t('sign',{walkable:false,interactText:['* Stairs leading down...','* "Do not go down there." — Toriel']});
  return F();
});

// 14. Your room — Toriel gives you pie here
rooms['toriel_yourroom'] = makeRoom('toriel_yourroom','Your Room',10,10,(x,y)=>{
  if(x===5&&y===9)return t('door',{walkable:true,doorTo:'toriel_home',doorSpawn:tp(4,4)});
  if(y===0||y===9&&x!==5)return WR();if(x===0||x===9)return WR();
  // Bed
  if(x===7&&y===2)return BD();if(x===8&&y===2)return BD();
  // Toy box
  if(x===2&&y===2)return t('chest',{walkable:false,chestContents:'Butterscotch Pie',interactText:['* A slice of Butterscotch Pie!','* Made by Toriel with love.','* It restores 99 HP.']});
  // Rug
  if(x===5&&y===5)return RG();if(x===4&&y===5)return RG();
  // Lamp
  if(x===2&&y===4)return T();
  // Drawer
  if(x===8&&y===5)return TB();
  return F();
});

// 15. Basement — long corridor to Toriel fight
rooms['toriel_basement'] = makeRoom('toriel_basement','Basement',35,7,(x,y)=>{
  if(x===0&&y===4)return t('door',{walkable:true,doorTo:'toriel_home',doorSpawn:tp(14,8)});
  if(x===34&&y===4)return t('door',{walkable:true,doorTo:'toriel_fight',doorSpawn:tp(7,12)});
  if(y===0||y===6)return WR();if(x===0&&y!==4)return WR();if(x===34&&y!==4)return WR();
  // Long empty corridor — ominous
  if(x===8&&y===3)return P();if(x===16&&y===3)return P();if(x===24&&y===3)return P();
  // Leaves
  if(x===5&&y===5)return LV();if(x===12&&y===5)return LV();if(x===20&&y===5)return LV();if(x===28&&y===5)return LV();
  return F();
});

// 16. Toriel boss fight room — then door to Snowdin
rooms['toriel_fight'] = makeRoom('toriel_fight','Ruins Exit',15,15,(x,y)=>{
  if(x===7&&y===14)return t('door',{walkable:true,doorTo:'toriel_basement',doorSpawn:tp(33,4)});
  // Door to Snowdin — locked until Toriel is defeated
  if(x===7&&y===0)return t('door_locked',{walkable:true,doorTo:'snow_gate',doorSpawn:tp(6,8),doorRequiresFlag:'toriel_defeated',interactText:['* A massive door. It won\'t budge.']});
  if(y===0&&x!==7)return WR();if(y===1)return WR();if(y===14&&x!==7)return WR();if(x===0||x===14)return WR();
  // Pillars
  if(x===3&&y===4)return P();if(x===11&&y===4)return P();
  if(x===3&&y===10)return P();if(x===11&&y===10)return P();
  // Toriel boss
  if(x===7&&y===5)return t('monster',{walkable:true,monsterType:'toriel'});
  // Save
  if(x===7&&y===12)return t('save',{walkable:true,interactText:['* Knowing the mouse might one day escape...','* ...it fills you with determination.','* HP fully restored!']});
  return F();
});

// ══════════ SNOWDIN AREA ══════════

// ══════════ 1. Forest Gate (13×18) ══════════
rooms['snow_gate'] = makeRoom('snow_gate', 'Forest Gate', 13, 18, (x, y) => {
  if (x === 6 && y === 17) return t('door', { walkable: true, doorTo: 'snow_path1', doorSpawn: tp(2, 3) });
  if (y === 0) return W();
  if (y === 17 && x !== 6) return W();
  if (x <= 2 || x >= 10) return W();
  if (x === 3 && y <= 12) return W();
  if (x === 9 && y <= 12) return W();
  if (y <= 3 && (x === 5 || x === 7)) return W();
  if (x === 5 && y === 6) return t('sign', { walkable: false, interactText: ['* "Welcome to Snowdin Forest."', '* "Watch your step — the path ahead is long."'] });
  if (x === 7 && y === 10) return T();
  if (x === 4 && y === 14) return G();
  if (x === 8 && y === 14) return G();
  if (x === 4 && y === 4) return G();
  if (x === 8 && y === 4) return G();
  // Tough Glove chest near start
  if (x === 7 && y === 8) return t('chest', { walkable: false, chestContents: 'Tough Glove', interactText: ['* You found the Tough Glove!', '* A worn pink leather glove. +5 AT'] });
  return F();
});

// ══════════ 2. Long Forest Path (40×11) ══════════
rooms['snow_path1'] = makeRoom('snow_path1', 'Snowdin Forest', 40, 11, (x, y) => {
  if (x === 0 && y === 1) return t('door', { walkable: true, doorTo: 'snow_gate', doorSpawn: tp(6, 15) });
  if (x === 39 && y === 6) return t('door', { walkable: true, doorTo: 'snow_clearing', doorSpawn: tp(1, 6) });
  if (y <= 1 && x !== 0) return W();
  if (x === 0 && y === 0) return W();
  if (y >= 9) return W();
  if (x === 8 && y === 3) return P();
  if (x === 15 && y === 7) return P();
  if (x === 22 && y === 3) return P();
  if (x === 30 && y === 7) return P();
  if (x === 6 && y === 2) return T();
  if (x === 18 && y === 2) return T();
  if (x === 33 && y === 2) return T();
  if (x === 10 && y === 4) return t('sign', { walkable: false, interactText: ['* "Absolutely no moving!!!"', '* ...'] });
  if (x === 25 && y === 5) return t('sign', { walkable: false, interactText: ['* "Turn around and go back."', '* (You feel like this is a joke.)'] });
  if (x === 5 && y === 8) return G();
  if (x === 13 && y === 8) return G();
  if (x === 20 && y === 8) return G();
  if (x === 28 && y === 8) return G();
  if (x === 36 && y === 8) return G();
  if (x === 12 && y === 5) return t('monster', { walkable: true, monsterType: 'icecap' });
  if (x === 27 && y === 4) return t('monster', { walkable: true, monsterType: 'snowdrake' });
  return F();
});

// ══════════ 3. Forest Clearing (22×14) ══════════
rooms['snow_clearing'] = makeRoom('snow_clearing', 'Forest Clearing', 22, 14, (x, y) => {
  if (x === 0 && y === 6) return t('door', { walkable: true, doorTo: 'snow_path1', doorSpawn: tp(38, 6) });
  if (x === 21 && y === 6) return t('door', { walkable: true, doorTo: 'snow_path2', doorSpawn: tp(1, 5) });
  if (y === 0 || y === 13) return W();
  if (x === 0 && y !== 6) return W();
  if (x === 21 && y !== 6) return W();
  if (x >= 1 && x <= 3 && y >= 1 && y <= 3) return W();
  if (x >= 18 && x <= 20 && y >= 1 && y <= 3) return W();
  if (x >= 1 && x <= 3 && y >= 10 && y <= 12) return W();
  if (x >= 18 && x <= 20 && y >= 10 && y <= 12) return W();
  if (x === 11 && y === 7) return t('save', { walkable: true, interactText: ['* The sound of the frozen wind fills you with determination.', '* HP fully restored!'] });
  if (x === 15 && y === 4) return t('chest', { walkable: false, chestContents: 'Cinnamon Bunny', interactText: ['* You found a Cinnamon Bunny!', '* It restores 22 HP.'] });
  if (x === 7 && y === 3) return T();
  if (x === 14 && y === 10) return T();
  if (x === 8 && y === 9) return t('sign', { walkable: false, interactText: ['* "Box — put items in or take them out."', '* "Same box. Different places."'] });
  if (x === 5 && y === 5) return G();
  if (x === 16 && y === 8) return G();
  if (x === 10 && y === 11) return G();
  if (x === 17 && y === 7) return t('monster', { walkable: true, monsterType: 'icecap' });
  return F();
});

// ══════════ 4. Second Forest Path (45×11) ══════════
rooms['snow_path2'] = makeRoom('snow_path2', 'Snowdin Forest', 45, 11, (x, y) => {
  if (x === 0 && y === 5) return t('door', { walkable: true, doorTo: 'snow_clearing', doorSpawn: tp(20, 6) });
  if (x === 44 && y === 5) return t('door', { walkable: true, doorTo: 'snow_town', doorSpawn: tp(2, 8) });
  if (y <= 1) return W();
  if (y >= 9) return W();
  if (x === 0 && y !== 5) return W();
  if (x === 44 && y !== 5) return W();
  if (y >= 6 && y <= 7 && x >= 15 && x <= 19) return t('water', { walkable: false });
  if (x === 7 && y === 3) return P();
  if (x === 13 && y === 7) return P();
  if (x === 24 && y === 3) return P();
  if (x === 32 && y === 7) return P();
  if (x === 38 && y === 3) return P();
  if (x === 5 && y === 2) return T();
  if (x === 21 && y === 2) return T();
  if (x === 35 && y === 2) return T();
  if (x === 42 && y === 8) return T();
  if (x === 10 && y === 4) return t('sign', { walkable: false, interactText: ['* "Warning: Dog zone ahead."', '* "Proceed with caution."'] });
  if (x === 30 && y === 4) return t('sign', { walkable: false, interactText: ['* "Welcome to Snowdin!"', '* "Population: we don\'t really know."'] });
  if (x === 3 && y === 8) return G();
  if (x === 11 && y === 8) return G();
  if (x === 22 && y === 8) return G();
  if (x === 28 && y === 8) return G();
  if (x === 40 && y === 8) return G();
  if (x === 9 && y === 5) return t('monster', { walkable: true, monsterType: 'snowdrake' });
  if (x === 26 && y === 5) return t('monster', { walkable: true, monsterType: 'icecap' });
  if (x === 37 && y === 5) return t('monster', { walkable: true, monsterType: 'chilldrake' });
  return F();
});

// ══════════ 5. Snowdin Town — main street (50×16) ══════════
// Town uses W() = tree walls for all buildings (exterior is forest)
rooms['snow_town'] = makeRoom('snow_town', 'Snowdin Town', 50, 16, (x, y) => {
  if (x === 0 && y === 8) return t('door', { walkable: true, doorTo: 'snow_path2', doorSpawn: tp(43, 5) });
  if (x === 49 && y === 8) return t('door', { walkable: true, doorTo: 'snow_east', doorSpawn: tp(1, 6) });
  if (y === 0 || y === 15) return W();
  if (x === 0 && y !== 8) return W();
  if (x === 49 && y !== 8) return W();
  // Buildings — all tree walls (W) on the outside
  if (x >= 5 && x <= 10 && y >= 1 && y <= 4) return W();
  if (x === 7 && y === 5) return t('door', { walkable: true, doorTo: 'grillbys', doorSpawn: tp(5, 8) });
  if (x >= 14 && x <= 19 && y >= 1 && y <= 4) return W();
  if (x === 16 && y === 5) return t('door', { walkable: true, doorTo: 'inn', doorSpawn: tp(5, 7) });
  if (x >= 23 && x <= 28 && y >= 1 && y <= 4) return W();
  if (x === 25 && y === 5) return t('door', { walkable: true, doorTo: 'shop', doorSpawn: tp(4, 7) });
  if (x >= 32 && x <= 38 && y >= 1 && y <= 4) return W();
  if (x === 35 && y === 5) return t('door', { walkable: true, doorTo: 'library', doorSpawn: tp(5, 8) });
  if (x >= 42 && x <= 47 && y >= 1 && y <= 5) return W();
  if (x === 44 && y === 6) return t('door', { walkable: true, doorTo: 'skelebros', doorSpawn: tp(6, 10) });
  if (x >= 6 && x <= 11 && y >= 11 && y <= 14) return W();
  if (x >= 20 && x <= 25 && y >= 11 && y <= 14) return W();
  if (x >= 36 && x <= 41 && y >= 11 && y <= 14) return W();

  // Save point
  if (x === 3 && y === 8) return t('save', { walkable: true, interactText: ['* Snowdin Town.', '* The cheery lights fill you with determination.', '* HP fully restored!'] });

  // Christmas tree
  if (x === 30 && y === 9) return P();
  if (x === 30 && y === 8) return P();

  // Lamp posts
  if (x === 4 && y === 6) return T();
  if (x === 13 && y === 6) return T();
  if (x === 22 && y === 6) return T();
  if (x === 31 && y === 6) return T();
  if (x === 41 && y === 6) return T();
  if (x === 48 && y === 6) return T();

  // Signs on buildings
  if (x === 7 && y === 6) return t('sign', { walkable: false, interactText: ['* "Grillby\'s"'] });
  if (x === 16 && y === 6) return t('sign', { walkable: false, interactText: ['* "Snowed Inn"'] });
  if (x === 25 && y === 6) return t('sign', { walkable: false, interactText: ['* "Snowdin Shop"'] });
  if (x === 35 && y === 6) return t('sign', { walkable: false, interactText: ['* "Librarby"', '* (sic)'] });
  if (x === 44 && y === 7) return t('sign', { walkable: false, interactText: ['* "SANS & PAPYRUS"', '* The mailbox is stuffed full.'] });

  // Town NPCs
  if (x === 15 && y === 9) return t('npc', { walkable: false, npcName: 'bunny', interactText: [
    '* Oh! A human!',
    '* Don\'t worry, we\'re all friendly here.',
    '* Mostly.',
  ]});
  if (x === 28 && y === 9) return t('npc', { walkable: false, npcName: 'bear', interactText: [
    '* I run the shop next door.',
    '* Business has been slow lately...',
    '* Not many travelers come through the forest.',
  ]});
  if (x === 38 && y === 9) return t('npc', { walkable: false, npcName: 'kid', interactText: [
    '* Yo! You\'re a human, right?!',
    '* That\'s SO cool!',
    '* Have you met PAPYRUS yet?',
    '* He\'s been trying to capture a human for ages!',
  ]});

  // Snow bushes
  if (x === 2 && y === 12) return G();
  if (x === 16 && y === 10) return G();
  if (x === 33 && y === 10) return G();
  if (x === 46 && y === 10) return G();

  return F();
});

// ══════════ 6. Grillby's Interior (11×10) ══════════
rooms['grillbys'] = makeRoom('grillbys', "Grillby's", 11, 10, (x, y) => {
  if (x === 5 && y === 9) return t('door', { walkable: true, doorTo: 'snow_town', doorSpawn: tp(7, 7) });
  if (y === 0) return W();
  if (y === 9 && x !== 5) return W();
  if (x === 0 || x === 10) return W();
  // Bar counter
  if (y === 3 && x >= 2 && x <= 8) return CT();
  // Dining tables
  if (x === 2 && y === 6) return TB();
  if (x === 8 && y === 6) return TB();
  if (x === 5 && y === 7) return TB();
  // Fireplace
  if (x === 1 && y === 1) return FP();
  // Stools (decorative signs)
  if (x === 3 && y === 4) return t('npc', { walkable: false, npcName: 'sans', interactText: [
    '* hey kid.',
    '* want some ketchup?',
    '* ...',
    '* heh. just kidding.',
    '* or am i?',
    '* anyway, my brother\'s been looking for a human.',
    '* you might want to head east out of town.',
    '* but don\'t worry. he\'s harmless.',
    '* probably.',
  ]});
  // Grillby behind bar
  if (x === 5 && y === 2) return t('npc', { walkable: false, npcName: 'grillby', interactText: ['* .........', '* (Grillby silently polishes a glass.)'] });
  // Jukebox
  if (x === 9 && y === 1) return t('sign', { walkable: false, interactText: ['* It\'s a jukebox.', '* It\'s playing a cozy tune.'] });
  return F();
});

// ══════════ 7. Inn Interior (10×9) ══════════
rooms['inn'] = makeRoom('inn', 'Snowed Inn', 10, 9, (x, y) => {
  if (x === 5 && y === 8) return t('door', { walkable: true, doorTo: 'snow_town', doorSpawn: tp(16, 7) });
  if (y === 0 || (y === 8 && x !== 5)) return W();
  if (x === 0 || x === 9) return W();
  // Front desk
  if (y === 3 && x >= 3 && x <= 6) return CT();
  // Innkeeper
  if (x === 5 && y === 2) return t('npc', { walkable: false, npcName: 'innkeeper', interactText: [
    '* Welcome to the Snowed Inn!',
    '* A room for the night? It\'s free for travelers.',
    '* ...we don\'t get many visitors.',
  ]});
  // Beds in the back
  if (x === 2 && y === 1) return BD();
  if (x === 7 && y === 1) return BD();
  // Rug in lobby
  if (x === 4 && y === 6) return RG();
  if (x === 5 && y === 6) return RG();
  if (x === 6 && y === 6) return RG();
  // Fireplace
  if (x === 1 && y === 5) return FP();
  // Potted plant (sign)
  if (x === 8 && y === 5) return t('sign', { walkable: false, interactText: ['* A potted plant.', '* It looks surprisingly healthy for being underground.'] });
  return F();
});

// ══════════ 8. Shop Interior (9×9) ══════════
rooms['shop'] = makeRoom('shop', 'Snowdin Shop', 9, 9, (x, y) => {
  if (x === 4 && y === 8) return t('door', { walkable: true, doorTo: 'snow_town', doorSpawn: tp(25, 7) });
  if (y === 0 || (y === 8 && x !== 4)) return W();
  if (x === 0 || x === 8) return W();
  // Counter
  if (y === 3 && x >= 2 && x <= 6) return CT();
  // Shopkeeper
  if (x === 4 && y === 2) return t('npc', { walkable: false, npcName: 'shopkeeper', interactText: [
    '* Welcome! What can I get you?',
    '* We\'ve got Cinnamon Bunnies, Bisicles...',
    '* ...and a lot of snow. The snow is free.',
  ]});
  // Shelves with goods
  if (x === 1 && y === 1) return BS();
  if (x === 7 && y === 1) return BS();
  if (x === 1 && y === 5) return BS();
  // Chest with item
  if (x === 7 && y === 5) return t('chest', { walkable: false, chestContents: 'Bisicle', interactText: ['* You found a Bisicle!', '* It restores 15 HP.'] });
  // Barrel (sign)
  if (x === 1 && y === 7) return t('sign', { walkable: false, interactText: ['* A barrel full of cinnamon.', '* The whole shop smells amazing.'] });
  return F();
});

// ══════════ 9. Library Interior (11×10) ══════════
rooms['library'] = makeRoom('library', 'Librarby', 11, 10, (x, y) => {
  if (x === 5 && y === 9) return t('door', { walkable: true, doorTo: 'snow_town', doorSpawn: tp(35, 7) });
  if (y === 0 || (y === 9 && x !== 5)) return W();
  if (x === 0 || x === 10) return W();
  // Bookshelves — actual bookshelf tiles
  if (x === 2 && y >= 1 && y <= 4) return BS();
  if (x === 8 && y >= 1 && y <= 4) return BS();
  if (x === 5 && y >= 1 && y <= 2) return BS();
  // Reading desk
  if (x === 5 && y === 5) return TB();
  // Librarian
  if (x === 5 && y === 4) return t('npc', { walkable: false, npcName: 'librarian', interactText: [
    '* Welcome to the Librarby!',
    '* Yes, the sign is misspelled.',
    '* No, we will not be fixing it.',
    '* It has... character.',
  ]});
  // Books on tables (interactable)
  if (x === 3 && y === 7) return t('sign', { walkable: false, interactText: ['* "Monster history, vol. 1"', '* "Humans and monsters once lived in harmony..."', '* The rest of the pages are covered in snow.'] });
  if (x === 7 && y === 7) return t('sign', { walkable: false, interactText: ['* "Puzzle Solutions, by Dr. Alphys"', '* The pages are all blank.', '* How helpful.'] });
  // Reading chairs
  if (x === 3 && y === 5) return TB();
  if (x === 7 && y === 5) return TB();
  // Rug
  if (x === 5 && y === 7) return RG();
  return F();
});

// ══════════ 10. Skelebros House (13×12) ══════════
rooms['skelebros'] = makeRoom('skelebros', "Sans & Papyrus's House", 13, 12, (x, y) => {
  if (x === 6 && y === 11) return t('door', { walkable: true, doorTo: 'snow_town', doorSpawn: tp(44, 8) });
  if (y === 0 || (y === 11 && x !== 6)) return W();
  if (x === 0 || x === 12) return W();
  // Couch
  if (x >= 3 && x <= 5 && y === 5) return CH();
  // TV
  if (x === 4 && y === 3) return TV();
  // Kitchen counter + sink
  if (x >= 9 && x <= 11 && y === 3) return CT();
  if (x === 8 && y === 3) return SK();
  // Stairs to upstairs
  if (x === 1 && y >= 1 && y <= 3) return W();
  // Rug in living room
  if (x === 4 && y === 6) return RG();
  if (x === 5 && y === 6) return RG();
  // Table with spaghetti
  if (x === 8 && y === 5) return TB();
  // Pet rock
  if (x === 8 && y === 7) return t('sign', { walkable: false, interactText: ['* It\'s a pet rock.', '* It looks well cared for.', '* ...someone sprinkled glitter on it.'] });
  // Papyrus
  if (x === 9 && y === 6) return t('npc', { walkable: false, npcName: 'papyrus_home', interactText: [
    '* HUMAN!!!',
    '* I, THE GREAT PAPYRUS, HAVE BEEN EXPECTING YOU!',
    '* WELL... NOT REALLY.',
    '* BUT NOW THAT YOU\'RE HERE...',
    '* I CHALLENGE YOU TO A DUEL!',
    '* MEET ME EAST OF TOWN!',
    '* NYEH HEH HEH!',
  ]});
  // Sock
  if (x === 3 && y === 8) return t('sign', { walkable: false, interactText: ['* It\'s a dirty sock.', '* There\'s a note: "SANS, PICK UP YOUR SOCK."', '* There\'s another note: "ok."', '* And another: "DON\'T PUT IT BACK DOWN."', '* And another: "ok."'] });
  // Bookshelf
  if (x === 11 && y === 1) return BS();
  // Fireplace
  if (x === 6 && y === 1) return FP();
  return F();
});

// ══════════ 11. East of Town — Papyrus Encounter Road (40×11) ══════════
rooms['snow_east'] = makeRoom('snow_east', 'Snowdin Outskirts', 40, 11, (x, y) => {
  if (x === 0 && y === 6) return t('door', { walkable: true, doorTo: 'snow_town', doorSpawn: tp(48, 8) });
  if (x === 39 && y === 5) return t('door', { walkable: true, doorTo: 'papyrus_arena', doorSpawn: tp(7, 13) });
  if (y <= 1) return W();
  if (y >= 9) return W();
  if (x === 0 && y !== 6) return W();
  if (x === 39 && y !== 5) return W();
  // Trees
  if (x === 6 && y === 3) return P();
  if (x === 14 && y === 7) return P();
  if (x === 20 && y === 3) return P();
  if (x === 28 && y === 7) return P();
  if (x === 34 && y === 3) return P();
  // Lamps
  if (x === 4 && y === 2) return T();
  if (x === 18 && y === 2) return T();
  if (x === 30 && y === 2) return T();
  if (x === 37 && y === 8) return T();
  // Signs
  if (x === 10 && y === 5) return t('sign', { walkable: false, interactText: ['* "Danger ahead."', '* "Papyrus is waiting."'] });
  // Monsters
  if (x === 12 && y === 5) return t('monster', { walkable: true, monsterType: 'chilldrake' });
  if (x === 25 && y === 5) return t('monster', { walkable: true, monsterType: 'icecap' });
  // Snow bushes
  if (x === 8 && y === 8) return G();
  if (x === 22 && y === 8) return G();
  if (x === 35 && y === 8) return G();
  // Sans watching
  if (x === 36 && y === 5) return t('npc', { walkable: false, npcName: 'sans_watch', interactText: [
    '* hey.',
    '* my brother\'s up ahead.',
    '* good luck.',
    '* you\'ll be fine. probably.',
  ]});
  return F();
});

// ══════════ 12. Papyrus Boss Arena (15×15) ══════════
rooms['papyrus_arena'] = makeRoom('papyrus_arena', 'Papyrus Battle', 15, 15, (x, y) => {
  if (x === 7 && y === 14) return t('door', { walkable: true, doorTo: 'snow_east', doorSpawn: tp(38, 5) });
  // Locked door to Waterfall at top — opens after Papyrus is beaten
  if ((x === 7 || x === 8) && y === 2) return t('door_locked', {
    walkable: true,
    doorTo: 'wf_entry',
    doorSpawn: tp(9, 6),
    doorRequiresFlag: 'papyrus_defeated',
    interactText: ['* A mysterious door. It is locked.', '* Something pulls you through it...'],
  });
  if (y === 0 || y === 1) return W();
  if (y === 2 && x !== 7 && x !== 8) return W();
  if (y === 14 && x !== 7) return W();
  if (x === 0 || x === 14) return W();
  // Pillars
  if (x === 3 && y === 3) return P();
  if (x === 11 && y === 3) return P();
  if (x === 3 && y === 11) return P();
  if (x === 11 && y === 11) return P();
  // Lamps
  if (x === 3 && y === 4) return T();
  if (x === 11 && y === 4) return T();
  if (x === 1 && y === 7) return T();
  if (x === 13 && y === 7) return T();
  // The boss encounter
  if (x === 7 && y === 8) return t('monster', { walkable: true, monsterType: 'papyrus' });
  // Save before boss
  if (x === 7 && y === 12) return t('save', { walkable: true, interactText: ['* The chill of an impending battle...', '* ...fills you with determination.', '* HP fully restored!'] });
  return F();
});

// ═══════════════════ WATERFALL ═══════════════════
// Linear: entry → corridor → falls → tunnel → onionsan
// 3 optional side rooms: crystal grotto, echo pool, shrine

rooms['wf_entry'] = makeRoom('wf_entry', 'Waterfall Entrance', 18, 12, (x, y) => {
  if (x === 0 && y === 6) return t('door', { walkable: true, doorTo: 'papyrus_arena', doorSpawn: tp(7, 3) });
  if (x === 17 && y === 6) return t('door', { walkable: true, doorTo: 'wf_corridor', doorSpawn: tp(1, 5) });
  if (y === 0 || y === 11) return W();
  if (x === 0 && y !== 6) return W();
  if (x === 17 && y !== 6) return W();
  // Crystals — some blue, some pink
  if (x === 3 && y === 2) return t('crystal', { walkable: false });
  if (x === 14 && y === 2) return t('crystal', { walkable: false });
  if (x === 3 && y === 9) return t('crystal', { walkable: false });
  if (x === 14 && y === 9) return t('crystal', { walkable: false });
  // Water patches (walkable now)
  if (y === 8 && x >= 6 && x <= 11) return t('water');
  // Flowers & lilypads
  if (x === 7 && y === 8) return t('lilypad');
  if (x === 5 && y === 9) return EF(x,y);
  if (x === 13 && y === 9) return EF(x,y);
  // Save
  if (x === 9 && y === 4) return t('save', { walkable: true, interactText: ['* The dripping echoes fill you with determination.', '* HP fully restored!'] });
  if (x === 6 && y === 3) return t('sign', { walkable: false, interactText: ['* "Welcome to Waterfall."'] });
  return F();
});

rooms['wf_corridor'] = makeRoom('wf_corridor', 'Crystal Corridor', 35, 9, (x, y) => {
  // ALL doors must be checked BEFORE wall checks
  if (x === 0 && y === 5) return t('door', { walkable: true, doorTo: 'wf_entry', doorSpawn: tp(16, 6) });
  if (x === 34 && y === 5) return t('door', { walkable: true, doorTo: 'wf_falls', doorSpawn: tp(1, 6) });
  if (x === 17 && y === 0) return t('door', { walkable: true, doorTo: 'wf_grotto', doorSpawn: tp(6, 9) });
  // Hidden Temmie Village entrance at bottom wall
  if (x === 28 && y === 8) return t('door', { walkable: true, doorTo: 'temmie_village', doorSpawn: tp(7, 2) });
  // Walls
  if (y === 0 && x !== 17) return W();
  if (y === 8) return W();
  if (x === 0 && y !== 5) return W();
  if (x === 34 && y !== 5) return W();
  // Crystals
  if (x === 5 && y === 2) return t('crystal', { walkable: false });
  if (x === 12 && y === 6) return t('crystal', { walkable: false });
  if (x === 22 && y === 2) return t('crystal', { walkable: false });
  if (x === 30 && y === 6) return t('crystal', { walkable: false });
  // Water stream along bottom
  if (y === 7 && x >= 4 && x <= 30) return t('water');
  // Echo Flowers
  if (x === 8 && y === 4) return EF(x,y);
  if (x === 18 && y === 4) return EF(x,y);
  if (x === 27 && y === 4) return EF(x,y);
  // Monsters
  if (x === 10 && y === 4) return t('monster', { walkable: true, monsterType: 'woshua' });
  if (x === 25 && y === 4) return t('monster', { walkable: true, monsterType: 'shyren' });
  // NPC
  if (x === 15 && y === 4) return t('npc', { walkable: false, npcName: 'echo_flower', interactText: ['* "I just want to see the stars..."','* (The flower repeats what it heard.)'] });
  return F();
});

// Optional: Crystal Grotto (small, treasure)
rooms['wf_grotto'] = makeRoom('wf_grotto', 'Crystal Grotto', 13, 11, (x, y) => {
  if (x === 6 && y === 10) return t('door', { walkable: true, doorTo: 'wf_corridor', doorSpawn: tp(17, 1) });
  if (y === 0 || x === 0 || x === 12 || (y === 10 && x !== 6)) return W();
  // Dense crystals
  if (x === 2 && y === 2) return t('crystal', { walkable: false });
  if (x === 10 && y === 2) return t('crystal', { walkable: false });
  if (x === 6 && y === 3) return t('crystal', { walkable: false });
  if (x === 4 && y === 6) return t('crystal', { walkable: false });
  if (x === 8 && y === 6) return t('crystal', { walkable: false });
  // Chest
  if (x === 6 && y === 5) return t('chest', { walkable: false, chestContents: 'Old Tutu', interactText: ['* You found the Old Tutu!', '* It looks graceful.'] });
  // Water pool
  if (y === 8 && x >= 3 && x <= 9) return t('water');
  if (x === 6 && y === 8) return t('lilypad');
  // Flowers
  if (x === 3 && y === 4) return EF(x,y);
  if (x === 9 && y === 4) return EF(x,y);
  // Woshua
  if (x === 4 && y === 8) return t('monster', { walkable: true, monsterType: 'woshua' });
  return F();
});

rooms['wf_falls'] = makeRoom('wf_falls', 'Mellow Falls', 22, 14, (x, y) => {
  if (x === 0 && y === 6) return t('door', { walkable: true, doorTo: 'wf_corridor', doorSpawn: tp(33, 5) });
  if (x === 21 && y === 6) return t('door', { walkable: true, doorTo: 'wf_tunnel', doorSpawn: tp(1, 5) });
  // Optional side room south
  if (x === 11 && y === 13) return t('door', { walkable: true, doorTo: 'wf_pool', doorSpawn: tp(6, 1) });
  if (y === 0) return W();
  if (y === 13 && x !== 11) return W();
  if (x === 0 && y !== 6) return W();
  if (x === 21 && y !== 6) return W();
  // Cascading water
  if (x >= 8 && x <= 9 && y >= 2 && y <= 8) return t('water');
  // Pool at base
  if (y >= 9 && y <= 10 && x >= 6 && x <= 12) return t('water');
  if (x === 9 && y === 9) return t('lilypad');
  // Crystals
  if (x === 3 && y === 3) return t('crystal', { walkable: false });
  if (x === 18 && y === 3) return t('crystal', { walkable: false });
  if (x === 3 && y === 10) return t('crystal', { walkable: false });
  if (x === 18 && y === 10) return t('crystal', { walkable: false });
  // Flowers
  if (x === 5 && y === 8) return EF(x,y);
  if (x === 15 && y === 8) return EF(x,y);
  if (x === 14 && y === 4) return EF(x,y);
  // Shyren
  if (x === 16 && y === 7) return t('monster', { walkable: true, monsterType: 'shyren' });
  // Save
  if (x === 16 && y === 11) return t('save', { walkable: true, interactText: ['* The rushing water soothes your soul.', '* HP fully restored!'] });
  return F();
});

// Optional: Echo Pool
rooms['wf_pool'] = makeRoom('wf_pool', 'Echo Pool', 12, 10, (x, y) => {
  if (x === 6 && y === 0) return t('door', { walkable: true, doorTo: 'wf_falls', doorSpawn: tp(11, 12) });
  if (y === 0 && x !== 6) return W();
  if (y === 9 || x === 0 || x === 11) return W();
  // Pool
  if (y >= 4 && y <= 7 && x >= 2 && x <= 9) return t('water');
  if (x === 5 && y === 5) return t('lilypad');
  // Crystals
  if (x === 2 && y === 2) return t('crystal', { walkable: false });
  if (x === 9 && y === 2) return t('crystal', { walkable: false });
  // Flowers
  if (x === 3 && y === 8) return EF(x,y);
  if (x === 8 && y === 8) return EF(x,y);
  // Woshua
  if (x === 7 && y === 3) return t('monster', { walkable: true, monsterType: 'woshua' });
  return F();
});

rooms['wf_tunnel'] = makeRoom('wf_tunnel', 'Echo Tunnel', 28, 9, (x, y) => {
  if (x === 0 && y === 5) return t('door', { walkable: true, doorTo: 'wf_falls', doorSpawn: tp(20, 6) });
  if (x === 27 && y === 5) return t('door', { walkable: true, doorTo: 'wf_onion', doorSpawn: tp(7, 10) });
  // Optional side room
  if (x === 14 && y === 0) return t('door', { walkable: true, doorTo: 'wf_shrine', doorSpawn: tp(5, 8) });
  if (y === 0 && x !== 14) return W();
  if (y === 8) return W();
  if (x === 0 && y !== 5) return W();
  if (x === 27 && y !== 5) return W();
  // Crystals
  if (x === 5 && y === 2) return t('crystal', { walkable: false });
  if (x === 22 && y === 2) return t('crystal', { walkable: false });
  if (x === 10 && y === 6) return t('crystal', { walkable: false });
  if (x === 18 && y === 6) return t('crystal', { walkable: false });
  // Water puddles
  if (x === 8 && y === 4) return t('water');
  if (x === 20 && y === 4) return t('water');
  // Flowers
  if (x === 4 && y === 4) return EF(x,y);
  if (x === 24 && y === 4) return EF(x,y);
  // Monsters
  if (x === 12 && y === 4) return t('monster', { walkable: true, monsterType: 'shyren' });
  if (x === 21 && y === 4) return t('monster', { walkable: true, monsterType: 'woshua' });
  // Sign
  if (x === 16 && y === 4) return t('sign', { walkable: false, interactText: ['* "Something stirs in the depths..."'] });
  return F();
});

// Optional: Quiet Shrine
rooms['wf_shrine'] = makeRoom('wf_shrine', 'Quiet Shrine', 10, 10, (x, y) => {
  if (x === 5 && y === 9) return t('door', { walkable: true, doorTo: 'wf_tunnel', doorSpawn: tp(14, 1) });
  if (y === 0 || x === 0 || x === 9 || (y === 9 && x !== 5)) return W();
  // Central crystal
  if (x === 5 && y === 4) return t('crystal', { walkable: false, interactText: ['* A crystal glows softly.', '* You feel at peace.'] });
  // Smaller crystals
  if (x === 2 && y === 2) return t('crystal', { walkable: false });
  if (x === 7 && y === 2) return t('crystal', { walkable: false });
  // Water
  if (y === 6 && x >= 3 && x <= 6) return t('water');
  // Flowers
  if (x === 3 && y === 7) return EF(x,y);
  if (x === 6 && y === 7) return EF(x,y);
  // Chest
  if (x === 5 && y === 2) return t('chest', { walkable: false, chestContents: 'Sea Tea', interactText: ['* You found Sea Tea!', '* It restores 10 HP.'] });
  return F();
});

// Onionsan Boss Arena
rooms['wf_onion'] = makeRoom('wf_onion', 'The Depths', 15, 12, (x, y) => {
  if (x === 7 && y === 11) return t('door', { walkable: true, doorTo: 'wf_tunnel', doorSpawn: tp(26, 5) });
  if (y === 0 || y === 1) return W();
  if (y === 11 && x !== 7) return W();
  if (x === 0 || x === 14) return W();
  // Crystal pillars
  if (x === 3 && y === 3) return t('crystal', { walkable: false });
  if (x === 11 && y === 3) return t('crystal', { walkable: false });
  if (x === 3 && y === 8) return t('crystal', { walkable: false });
  if (x === 11 && y === 8) return t('crystal', { walkable: false });
  // Water across middle
  if (y === 6 && x >= 2 && x <= 12) return t('water');
  // Boss
  if (x === 7 && y === 5) return t('monster', { walkable: true, monsterType: 'onionsan' });
  // Save
  if (x === 7 && y === 9) return t('save', { walkable: true, interactText: ['* Something massive lurks nearby...', '* ...but you are determined.', '* HP fully restored!'] });
  // Flowers
  if (x === 4 && y === 9) return EF(x,y);
  if (x === 10 && y === 9) return EF(x,y);
  return F();
});

// ── Temmie Village (hidden room) ──
rooms['temmie_village'] = makeRoom('temmie_village', 'tEMMIE vILLAGE!!!', 16, 12, (x, y) => {
  if (x === 7 && y === 0) return t('door', { walkable: true, doorTo: 'wf_corridor', doorSpawn: tp(28, 7) });
  if (y === 0 && x !== 7) return W();
  if (y === 11 || x === 0 || x === 15) return W();
  // Temmie NPCs
  if (x === 4 && y === 4) return t('npc', { walkable: false, npcName: 'temmie', interactText: ['* hOI!!! im tEMMIE!!','* tems got allergies...'] });
  if (x === 11 && y === 4) return t('npc', { walkable: false, npcName: 'temmie', interactText: ['* hOI!!! im tEMMIE!!','* dis is... tEMMIE vILLAGE!!!'] });
  if (x === 4 && y === 8) return t('npc', { walkable: false, npcName: 'temmie', interactText: ['* hOI!!! im tEMMIE!!','* u shud... com to... TEM SHOP!!!'] });
  if (x === 11 && y === 8) return t('npc', { walkable: false, npcName: 'temmie_shop', interactText: ['* hOI!!! welcom to...','* da TEM SHOP!!!','* wat u wanna buy???'] });
  if (x === 8 && y === 6) return t('npc', { walkable: false, npcName: 'bob', interactText: ['* Hi. My name is Bob.'] });
  // Mushroom decorations
  if (x === 2 && y === 2) return EF(x,y);
  if (x === 13 && y === 2) return EF(x,y);
  if (x === 2 && y === 9) return EF(x,y);
  if (x === 13 && y === 9) return EF(x,y);
  // Crystals
  if (x === 7 && y === 3) return t('crystal', { walkable: false });
  if (x === 8 && y === 9) return t('crystal', { walkable: false });
  // Water puddle
  if (x === 7 && y === 8) return t('water');
  if (x === 8 && y === 8) return t('water');
  // Save
  if (x === 8 && y === 3) return t('save', { walkable: true, interactText: ['* The Tems vibrate with excitement...','* You feel... determined? Maybe?','* HP fully restored!'] });
  return F();
});
