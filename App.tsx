import { useState, useEffect, useCallback, useRef } from 'react';
import { GameState, Direction, Position, Player, BattleState, Monster } from './types';
import { rooms, TILE_SIZE } from './rooms';
import { createMonster } from './monsters';
import RoomRenderer from './RoomRenderer';
import PlayerSprite from './PlayerSprite';
import BattleScreen from './BattleScreen';
import Joystick from './Joystick';
import { startMusic, setTrack, returnToAreaTrack } from './music';

// ── constants ──────────────────────────────────────────────
const PLAYER_SPEED = 5;            // fast movement
const PLAYER_HITBOX = 10;
const INTERACT_RANGE = TILE_SIZE * 1.5;
const WALK_FRAME_INTERVAL = 6;

const VP_W = 640;
const VP_H = 360;

// ── helpers ────────────────────────────────────────────────
function pxToTile(px: number, max: number) {
  return Math.max(0, Math.min(max - 1, Math.floor(px / TILE_SIZE)));
}

function isBlocked(cx: number, cy: number, halfW: number, room: typeof rooms[string], flags: Record<string, boolean> = {}): boolean {
  const l = pxToTile(cx - halfW, room.width);
  const r = pxToTile(cx + halfW, room.width);
  const t = pxToTile(cy - halfW, room.height);
  const b = pxToTile(cy + halfW, room.height);
  for (let ty = t; ty <= b; ty++)
    for (let tx = l; tx <= r; tx++) {
      const tile = room.tiles[ty][tx];
      // Locked doors become walkable once their flag is set
      if (tile.type === 'door_locked' && tile.doorRequiresFlag && flags[tile.doorRequiresFlag]) continue;
      if (!tile.walkable) return true;
    }
  return false;
}

// ── initial state ──────────────────────────────────────────
const initialPlayer: Player = {
  name: 'FRISK',
  hp: 20, maxHp: 20,
  atk: 15, def: 2,
  baseAtk: 15, baseDef: 2,
  lv: 1, exp: 0, gold: 10,
  items: ['Monster Candy', 'Monster Candy'],
  weapon: 'Stick', armor: 'Bandage',
};

const startRoom = 'ruins_flowerbed';
const startPos: Position = {
  x: 5 * TILE_SIZE + TILE_SIZE / 2,
  y: 7 * TILE_SIZE + TILE_SIZE / 2,
};

const initialState: GameState = {
  screen: 'title',
  player: { ...initialPlayer },
  position: { ...startPos },
  direction: 'down',
  currentRoom: startRoom,
  walkFrame: 0,
  isMoving: false,
  dialogueLines: [],
  dialogueIndex: 0,
  flags: {},
};

// ═══════════════════════════════════════════════════════════
//  Title Screen — snowy forest theme
// ═══════════════════════════════════════════════════════════

function TitleScreen({ onStart, onTpSnow, onTpWater }: { onStart: () => void; onTpSnow: () => void; onTpWater: () => void }) {
  const [sel, setSel] = useState(0);
  const opts = [onStart, onTpSnow, onTpWater];
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w') setSel(p => Math.max(0, p - 1));
      if (e.key === 'ArrowDown' || e.key === 's') setSel(p => Math.min(2, p + 1));
      if (e.key === 'z' || e.key === 'Enter' || e.key === ' ') opts[sel]();
    };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [onStart, onTpSnow, onTpWater, sel]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden select-none"
      style={{ background: '#000' }}
    >
      {/* Undertale-themed dark background with golden delta rune motif */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 40%, #1a0a28 0%, #0a0410 50%, #000 100%)' }} />
      {/* Delta rune symbol — SVG */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <svg width="300" height="300" viewBox="0 0 100 100" style={{ shapeRendering: 'crispEdges' }}>
          <polygon points="50,8 90,75 10,75" fill="none" stroke="#ffdd44" strokeWidth="2"/>
          <circle cx="50" cy="52" r="12" fill="none" stroke="#ffdd44" strokeWidth="2"/>
          <polygon points="50,30 58,52 42,52" fill="none" stroke="#ffdd44" strokeWidth="1.5"/>
          <rect x="36" y="75" width="28" height="3" fill="#ffdd44" opacity="0.5"/>
        </svg>
      </div>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 20%, rgba(0,0,0,0.85) 100%)' }} />
      {/* Floating particles — golden/purple */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} className="absolute rounded-full" style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            backgroundColor: i % 2 === 0 ? 'rgba(255,220,68,0.4)' : 'rgba(180,120,255,0.3)',
            left: `${(i * 4 + 3) % 100}%`,
            top: `${(i * 7 + 10) % 100}%`,
            animation: `float ${3 + (i % 4)}s ease-in-out infinite ${i * 0.3}s`,
          }} />
        ))}
      </div>

      <div className="relative z-10 text-center">
        <div className="mb-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-wider" style={{
            color: '#fff',
            textShadow: '0 0 30px rgba(180,200,255,0.4), 0 4px 8px rgba(0,0,0,0.8)',
            fontFamily: 'serif',
          }}>
            UNDERTALE
          </h1>
        </div>
        <div className="mb-8">
          <h2 className="text-lg md:text-2xl tracking-[0.4em]" style={{
            color: '#8899bb',
            fontFamily: 'serif',
          }}>
            A I
          </h2>
        </div>
        <div className="mt-6 space-y-2 font-mono text-base">
          <button className={`block mx-auto tracking-wider ${sel===0?'text-yellow-400':'text-gray-500'}`} onClick={onStart}>
            {sel===0&&<span className="text-red-500 mr-2">❤</span>}START
          </button>
          <button className={`block mx-auto tracking-wider ${sel===1?'text-yellow-400':'text-gray-500'}`} onClick={onTpSnow}>
            {sel===1&&<span className="text-red-500 mr-2">❤</span>}SNOWDIN
          </button>
          <button className={`block mx-auto tracking-wider ${sel===2?'text-yellow-400':'text-gray-500'}`} onClick={onTpWater}>
            {sel===2&&<span className="text-red-500 mr-2">❤</span>}WATERFALL
          </button>
          <p className="text-gray-700 text-xs mt-1">(Teleport to area)</p>
        </div>
        <div className="mt-8 text-gray-600 text-xs space-y-1">
          <p>Arrow Keys / WASD — Move</p>
          <p>Z — Interact • X — Inventory</p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  Dialogue Box — Undertale style white-on-black
// ═══════════════════════════════════════════════════════════

function DialogueBox({ lines, index, onAdvance }: { lines: string[]; index: number; onAdvance: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'z' || e.key === 'Enter' || e.key === ' ') onAdvance(); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [onAdvance]);
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-lg cursor-pointer" onClick={onAdvance}>
      <div className="p-4" style={{
        background: '#000',
        border: '3px solid #fff',
        imageRendering: 'pixelated',
      }}>
        <p className="text-white font-mono text-sm leading-relaxed whitespace-pre-line">{lines[index]}</p>
        {index < lines.length - 1 && <div className="text-right mt-2"><span className="text-yellow-400 animate-bounce inline-block text-xs">▼</span></div>}
        {index === lines.length - 1 && <div className="text-right mt-2"><span className="text-gray-500 text-xs">[Z]</span></div>}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  Game Over
// ═══════════════════════════════════════════════════════════

function GameOverScreen({ onRestart }: { onRestart: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'z' || e.key === 'Enter' || e.key === ' ') onRestart(); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [onRestart]);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black select-none" onClick={onRestart}>
      <div className="text-center">
        <div className="mb-6 text-4xl">💔</div>
        <h1 className="text-3xl font-bold text-red-600 mb-4 font-mono">YOU DIED</h1>
        <p className="text-gray-500 text-sm mb-8 font-mono">The cold claims another soul...</p>
        <p className="text-yellow-400 animate-pulse font-mono text-sm">❤ Press Z to try again ❤</p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  Inventory — Undertale stat screen style
// ═══════════════════════════════════════════════════════════

// Item database
const WEAPONS: Record<string,{atk:number;desc:string}> = {
  'Stick':{atk:0,desc:'Its bark is worse than its bite.'},
  'Tough Glove':{atk:5,desc:'A worn pink leather glove. +5 AT'},
  'Ballet Shoes':{atk:3,desc:'These used shoes make you feel agile. +3 AT'},
  'Torn Notebook':{atk:2,desc:'Contains illegible scrawls. +2 AT'},
};
const ARMORS: Record<string,{def:number;desc:string}> = {
  'Bandage':{def:0,desc:'It has already been used several times.'},
  'Old Tutu':{def:3,desc:'Finally, a protective piece of clothing. +3 DF'},
  'Cloudy Glasses':{def:2,desc:'Glasses with a frosted lens. +2 DF'},
  'temy armor':{def:10,desc:'da ultimate armor!!! +10 DF'},
};
const HEALS: Record<string,number> = {
  'Monster Candy':10,'Cinnamon Bunny':22,'Bisicle':15,'Spider Donut':15,'Sea Tea':10,'Nice Cream':15,'Astronaut Food':21,
};
function isWeapon(n:string){return n in WEAPONS;}
function isArmor(n:string){return n in ARMORS;}

function InventoryOverlay({ player, onClose, onEquip }: { player: Player; onClose: () => void; onEquip: (p: Player) => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'x' || e.key === 'Escape' || e.key === 'i') onClose(); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [onClose]);

  const healing = player.items.filter(i => !isWeapon(i) && !isArmor(i));
  const weapons = player.items.filter(i => isWeapon(i));
  const armors = player.items.filter(i => isArmor(i));

  const equipWeapon = (w: string) => {
    const newItems = [...player.items];
    const idx = newItems.indexOf(w);
    if (idx === -1) return;
    newItems.splice(idx, 1);
    if (player.weapon !== 'Stick') newItems.push(player.weapon);
    const wData = WEAPONS[w] || {atk:0};
    onEquip({ ...player, items: newItems, weapon: w, atk: player.baseAtk + wData.atk });
  };

  const equipArmor = (a: string) => {
    const newItems = [...player.items];
    const idx = newItems.indexOf(a);
    if (idx === -1) return;
    newItems.splice(idx, 1);
    if (player.armor !== 'Bandage') newItems.push(player.armor);
    const aData = ARMORS[a] || {def:0};
    onEquip({ ...player, items: newItems, armor: a, def: player.baseDef + aData.def });
  };

  const useHeal = (item: string) => {
    const heal = HEALS[item] || 10;
    const newItems = [...player.items];
    const idx = newItems.indexOf(item);
    if (idx === -1) return;
    newItems.splice(idx, 1);
    onEquip({ ...player, items: newItems, hp: Math.min(player.maxHp, player.hp + heal) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={onClose}>
      <div className="p-4 max-w-sm w-full mx-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()} style={{ background: '#000', border: '3px solid #fff' }}>
        <h2 className="text-yellow-400 text-base font-bold mb-3 text-center font-mono">— {player.name} —</h2>
        <div className="space-y-1 font-mono text-xs">
          <div className="flex justify-between"><span className="text-gray-400">LV</span><span className="text-white">{player.lv}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">HP</span><span className="text-white">{player.hp}/{player.maxHp}</span></div>
          <div className="w-full h-2 bg-red-900"><div className="h-full bg-yellow-400" style={{ width: `${(player.hp / player.maxHp) * 100}%` }} /></div>
          <div className="flex justify-between"><span className="text-gray-400">AT</span><span className="text-white">{player.atk}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">DF</span><span className="text-white">{player.def}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">EXP</span><span className="text-white">{player.exp}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">GOLD</span><span className="text-yellow-400">{player.gold}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">WEAPON</span><span className="text-orange-400">{player.weapon}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">ARMOR</span><span className="text-blue-400">{player.armor}</span></div>
        </div>

        {healing.length > 0 && <div className="mt-3 pt-2 border-t border-gray-700 font-mono">
          <h3 className="text-green-400 text-xs font-bold mb-1">HEALING</h3>
          {healing.map((item, i) => (
            <button key={`h${i}`} className="block w-full text-left text-xs text-white hover:text-green-300 py-0.5 px-1 hover:bg-white/5" onClick={() => useHeal(item)}>
              • {item} <span className="text-green-600">(+{HEALS[item]||10} HP)</span>
            </button>
          ))}
        </div>}

        {weapons.length > 0 && <div className="mt-2 pt-2 border-t border-gray-700 font-mono">
          <h3 className="text-orange-400 text-xs font-bold mb-1">WEAPONS</h3>
          {weapons.map((item, i) => (
            <button key={`w${i}`} className="block w-full text-left text-xs text-white hover:text-orange-300 py-0.5 px-1 hover:bg-white/5" onClick={() => equipWeapon(item)}>
              ⚔ {item} <span className="text-orange-600">(+{WEAPONS[item]?.atk||0} AT)</span>
            </button>
          ))}
        </div>}

        {armors.length > 0 && <div className="mt-2 pt-2 border-t border-gray-700 font-mono">
          <h3 className="text-blue-400 text-xs font-bold mb-1">ARMOR</h3>
          {armors.map((item, i) => (
            <button key={`a${i}`} className="block w-full text-left text-xs text-white hover:text-blue-300 py-0.5 px-1 hover:bg-white/5" onClick={() => equipArmor(item)}>
              🛡 {item} <span className="text-blue-600">(+{ARMORS[item]?.def||0} DF)</span>
            </button>
          ))}
        </div>}

        {healing.length === 0 && weapons.length === 0 && armors.length === 0 && <div className="mt-3 pt-2 border-t border-gray-700 font-mono">
          <p className="text-gray-600 text-xs">No items</p>
        </div>}

        <button className="mt-3 w-full py-1 text-white text-xs font-mono border border-white hover:bg-white/10" onClick={onClose}>CLOSE [X]</button>
      </div>
    </div>
  );
}

// Shop overlay
function ShopOverlay({ items, player, onBuy, onClose }: {
  items: {name:string;price:number;desc:string}[];
  player: Player;
  onBuy: (item:string, price:number) => void;
  onClose: () => void;
}) {
  const healCount = player.items.filter(i => !isWeapon(i) && !isArmor(i)).length;
  const isHealItem = (n:string) => !isWeapon(n) && !isArmor(n);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={onClose}>
      <div className="p-4 max-w-xs w-full mx-4" onClick={e => e.stopPropagation()} style={{ background: '#000', border: '3px solid #fff' }}>
        <h2 className="text-yellow-400 text-sm font-bold mb-3 text-center font-mono">— SHOP —</h2>
        <p className="text-gray-400 text-xs font-mono mb-2 text-center">GOLD: {player.gold}</p>
        {healCount >= 8 && <p className="text-red-400 text-[10px] font-mono mb-2 text-center">Healing items full (8/8)</p>}
        <div className="space-y-1 font-mono">
          {items.map((it, i) => {
            const tooMany = isHealItem(it.name) && healCount >= 8;
            const cantAfford = player.gold < it.price;
            const disabled = cantAfford || tooMany;
            return (
              <button key={i} className={`block w-full text-left text-xs py-1 px-2 ${disabled ? 'text-gray-600 cursor-not-allowed' : 'text-white hover:bg-white/10 hover:text-yellow-300'}`}
                onClick={() => { if (!disabled) onBuy(it.name, it.price); }}
                disabled={disabled}
              >
                {it.name} — <span className="text-yellow-500">{it.price}G</span>
                <span className="text-gray-500 ml-1 text-[10px]">{it.desc}</span>
                {tooMany && <span className="text-red-500 ml-1 text-[10px]">(FULL)</span>}
              </button>
            );
          })}
        </div>
        <button className="mt-3 w-full py-1 text-white text-xs font-mono border border-white hover:bg-white/10" onClick={onClose}>LEAVE</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
//  Main App
// ═══════════════════════════════════════════════════════════

export default function App() {
  const [state, setState] = useState<GameState>(initialState);
  const [inventoryOpen, setInventoryOpen] = useState(false);
  // encounteredRef no longer needed — using flags instead
  const keysRef = useRef<Set<string>>(new Set());
  const joystickRef = useRef({ dx: 0, dy: 0 });
  const stateRef = useRef(state);
  stateRef.current = state;
  const frameCountRef = useRef(0);

  const calcVp = () => ({ w: Math.max(200, Math.min(VP_W, window.innerWidth - 8)), h: Math.max(150, Math.min(VP_H, window.innerHeight - 60)) });
  const [vpSize, setVpSize] = useState(() => calcVp());
  useEffect(() => {
    const onResize = () => setVpSize(calcVp());
    window.addEventListener('resize', onResize);
    // Recalculate after a short delay to handle late layout
    const t = setTimeout(onResize, 100);
    return () => { window.removeEventListener('resize', onResize); clearTimeout(t); };
  }, []);

  // ── Game loop ──
  useEffect(() => {
    if (state.screen !== 'overworld') return;
    if (state.dialogueLines.length > 0) return;
    if (inventoryOpen) return;

    let rafId: number;
    const loop = () => {
      const s = stateRef.current;
      if (s.screen !== 'overworld' || s.dialogueLines.length > 0) { rafId = requestAnimationFrame(loop); return; }

      let dx = 0, dy = 0;
      const keys = keysRef.current;
      if (keys.has('ArrowUp') || keys.has('w') || keys.has('W')) dy -= 1;
      if (keys.has('ArrowDown') || keys.has('s') || keys.has('S')) dy += 1;
      if (keys.has('ArrowLeft') || keys.has('a') || keys.has('A')) dx -= 1;
      if (keys.has('ArrowRight') || keys.has('d') || keys.has('D')) dx += 1;
      const j = joystickRef.current;
      if (Math.abs(j.dx) > 0.15 || Math.abs(j.dy) > 0.15) { dx = j.dx; dy = j.dy; }

      const mag = Math.sqrt(dx * dx + dy * dy);
      if (mag > 1) { dx /= mag; dy /= mag; }
      const moving = mag > 0.1;
      if (!moving) {
        if (s.isMoving) setState(prev => ({ ...prev, isMoving: false }));
        rafId = requestAnimationFrame(loop); return;
      }

      let dir: Direction = s.direction;
      if (Math.abs(dx) > Math.abs(dy)) dir = dx > 0 ? 'right' : 'left';
      else if (Math.abs(dy) > 0.1) dir = dy > 0 ? 'down' : 'up';

      const room = rooms[s.currentRoom];
      // Check if player is standing on water — slow to 60%
      const curTileX = pxToTile(s.position.x, room.width);
      const curTileY = pxToTile(s.position.y, room.height);
      const onWater = room.tiles[curTileY]?.[curTileX]?.type === 'water';
      const speed = PLAYER_SPEED * Math.min(mag, 1) * (onWater ? 0.6 : 1);
      let nx = s.position.x + dx * speed;
      let ny = s.position.y + dy * speed;
      const margin = PLAYER_HITBOX + 1;
      nx = Math.max(margin, Math.min(room.width * TILE_SIZE - margin, nx));
      ny = Math.max(margin, Math.min(room.height * TILE_SIZE - margin, ny));

      if (!isBlocked(nx, ny, PLAYER_HITBOX, room, s.flags)) { /* ok */ }
      else if (!isBlocked(nx, s.position.y, PLAYER_HITBOX, room, s.flags)) ny = s.position.y;
      else if (!isBlocked(s.position.x, ny, PLAYER_HITBOX, room, s.flags)) nx = s.position.x;
      else { nx = s.position.x; ny = s.position.y; }

      frameCountRef.current++;
      const wf = moving ? Math.floor(frameCountRef.current / WALK_FRAME_INTERVAL) : s.walkFrame;

      const tileX = pxToTile(nx, room.width);
      const tileY = pxToTile(ny, room.height);
      const tile = room.tiles[tileY][tileX];

      if ((tile.type === 'door' || (tile.type === 'door_locked' && tile.doorRequiresFlag && s.flags[tile.doorRequiresFlag])) && tile.doorTo && tile.doorSpawn) {
        // Switch music track when entering different areas
        const entering = tile.doorTo!;
        if (entering === 'temmie_village') setTrack('temmie');
        else if (entering.startsWith('wf_')) setTrack('waterfall');
        else if (entering.startsWith('ruins_') || entering.startsWith('toriel_')) setTrack('ruins');
        else if (entering.startsWith('snow_') || entering === 'grillbys' || entering === 'inn' || entering === 'shop' || entering === 'library' || entering === 'skelebros') setTrack('snow');
        setState(prev => ({ ...prev, currentRoom: entering, position: { ...tile.doorSpawn! }, direction: dir, walkFrame: wf, isMoving: true }));
        rafId = requestAnimationFrame(loop); return;
      }

      if (tile.type === 'monster' && tile.monsterType) {
        const key = `m_${s.currentRoom}_${tileX}_${tileY}`;
        if (!s.flags[key]) {
          const monster = createMonster(tile.monsterType);
          const bs: BattleState = { monster, turn: 'player', phase: 'text', text: [`* ${monster.name} blocks the way!`, ...monster.flavorTexts.slice(0, 1)], textIndex: 0, playerSoulPos: { x: 140, y: 120 }, bullets: [], dodgeTimer: 0, shakeAmount: 0 };
          setTrack('battle');
          setState(prev => ({ ...prev, position: { x: nx, y: ny }, direction: dir, walkFrame: wf, isMoving: true, screen: 'battle', battleState: bs, flags: { ...prev.flags, _lastMonsterKey: key as unknown as boolean } }));
          return;
        }
      }

      setState(prev => ({ ...prev, position: { x: nx, y: ny }, direction: dir, walkFrame: wf, isMoving: true }));
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [state.screen, state.dialogueLines.length, inventoryOpen]);

  // ── keyboard ──
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keysRef.current.add(e.key);
      if (e.key === 'z' || e.key === 'Enter') tryInteract();
      if (e.key === 'i' || e.key === 'c') setInventoryOpen(v => !v);
    };
    const up = (e: KeyboardEvent) => { keysRef.current.delete(e.key); };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  });

  const tryInteract = useCallback(() => {
    const s = stateRef.current;
    if (s.screen !== 'overworld' || s.dialogueLines.length > 0) return;
    const room = rooms[s.currentRoom];
    const ptx = pxToTile(s.position.x, room.width);
    const pty = pxToTile(s.position.y, room.height);
    let bestDist = Infinity;
    let bestTile: typeof room.tiles[0][0] | null = null;
    for (let dy = -2; dy <= 2; dy++)
      for (let dx = -2; dx <= 2; dx++) {
        const tx = ptx + dx, ty = pty + dy;
        if (tx < 0 || tx >= room.width || ty < 0 || ty >= room.height) continue;
        const t = room.tiles[ty][tx];
        if (!t.interactText || t.interactText.length === 0) continue;
        const dist = Math.sqrt((s.position.x - (tx * TILE_SIZE + TILE_SIZE / 2)) ** 2 + (s.position.y - (ty * TILE_SIZE + TILE_SIZE / 2)) ** 2);
        if (dist < INTERACT_RANGE && dist < bestDist) { bestDist = dist; bestTile = t; }
      }
    if (!bestTile) return;
    if (bestTile.type === 'chest' && !bestTile.opened && bestTile.chestContents) {
      bestTile.opened = true;
      setState(prev => ({ ...prev, player: { ...prev.player, items: [...prev.player.items, bestTile!.chestContents!] }, dialogueLines: bestTile!.interactText!, dialogueIndex: 0 }));
      return;
    }
    if (bestTile.type === 'save') {
      setState(prev => ({ ...prev, player: { ...prev.player, hp: prev.player.maxHp }, dialogueLines: bestTile!.interactText!, dialogueIndex: 0, lastSaveRoom: prev.currentRoom, lastSavePos: { ...prev.position } }));
      return;
    }
    setState(prev => ({ ...prev, dialogueLines: bestTile!.interactText!, dialogueIndex: 0 }));
  }, []);

  const handleDialogueAdvance = useCallback(() => {
    setState(prev => {
      if (prev.dialogueIndex < prev.dialogueLines.length - 1) return { ...prev, dialogueIndex: prev.dialogueIndex + 1 };
      return { ...prev, dialogueLines: [], dialogueIndex: 0 };
    });
  }, []);

  const handleBattleEnd = useCallback((result: string, monster: Monster, updatedPlayer: Player) => {
    setState(prev => {
      let p = { ...updatedPlayer };
      let newFlags = { ...prev.flags };
      const isBoss = monster.sprite === 'papyrus' || monster.sprite === 'onionsan';

      // Mark enemy as defeated so its overworld sprite disappears
      const mKey = newFlags._lastMonsterKey;
      if (mKey) { newFlags[mKey as unknown as string] = true; delete newFlags._lastMonsterKey; }

      if (result === 'win') {
        p.exp += monster.exp;
        p.gold += monster.gold;
        // Track kills — level up every 2 kills (bosses = instant level up)
        if (!isBoss) {
          const kills = (newFlags._killCount ? Number(newFlags._killCount) : 0) + 1;
          newFlags._killCount = kills as unknown as boolean;
          if (kills % 2 === 0) {
            p.lv++;
            p.baseAtk += 2;
            p.atk = p.baseAtk + (WEAPONS[p.weapon]?.atk || 0);
            p.maxHp = 16 + (4 * p.lv);
            p.hp = p.maxHp;
          }
        }
        if (isBoss) {
          p.lv++;
          p.baseAtk += 2;
          p.atk = p.baseAtk + (WEAPONS[p.weapon]?.atk || 0);
          p.maxHp = 16 + (4 * p.lv);
          p.hp = p.maxHp;
        }
      } else if (result === 'spare') {
        // Spare: 0 EXP, 1.5x gold, no stat gains
        p.gold += Math.floor(monster.gold * 1.5);
      }

      // Boss flags
      if (monster.sprite === 'papyrus') newFlags.papyrus_defeated = true;
      if (monster.sprite === 'toriel_boss') newFlags.toriel_defeated = true;
      if (monster.sprite === 'onionsan') newFlags.onionsan_defeated = true;

      if (result === 'flee' || p.hp <= 0) return { ...prev, screen: 'gameover' as const };

      // Build dialogue
      let dl: string[] | undefined;
      if (monster.sprite === 'papyrus') {
        dl = result === 'spare'
          ? ['* PAPYRUS takes a deep breath.', '* "WOWIE! YOU SPARED ME!"', '* "I... I THINK THIS MAKES US FRIENDS!"', '* The door at the top of the arena unlocks...']
          : ['* PAPYRUS is defeated!', '* "NGAHH! I\'LL GET YOU NEXT TIME!"', '* The door at the top of the arena unlocks...'];
      } else if (monster.sprite === 'toriel_boss') {
        dl = result === 'spare'
          ? ['* TORIEL lowers her hands.', '* "You really want to leave so badly...?"', '* "Then go, my child. Be good, won\'t you?"', '* She steps aside. The door ahead opens...']
          : ['* TORIEL falls to her knees.', '* "You... you are stronger than I thought."', '* "Take care of yourself, my child..."', '* She fades away. The door ahead opens...'];
      } else if (monster.sprite === 'onionsan') {
        dl = result === 'spare'
          ? ['* ONIONSAN sniffles quietly.', '* "Y-you\'re not going to hurt me...?"', '* "Nobody\'s ever been that nice to me..."', '* "Maybe... maybe the water isn\'t so lonely after all."', '* ONIONSAN sinks back into the depths, smiling.']
          : ['* ONIONSAN lets out a long, wavering cry.', '* "I just... wanted someone to talk to..."', '* The massive creature slowly sinks beneath the surface.', '* The water grows still. A single tear floats on the surface.'];
      }

      returnToAreaTrack();
      return { ...prev, screen: 'overworld' as const, player: p, battleState: undefined, flags: newFlags,
        dialogueLines: dl || (result === 'spare' ? ['* You showed mercy.', `* Got ${Math.floor(monster.gold * 1.5)} gold.`] : ['* You won!', `* Got ${monster.exp} EXP and ${monster.gold} gold.`]),
        dialogueIndex: 0 };
    });
  }, []);

  const handleRestart = useCallback(() => {
    setState(prev => {
      const room = prev.lastSaveRoom || startRoom;
      const pos = prev.lastSavePos || { ...startPos };
      // Switch music back to the correct area track
      if (room.startsWith('wf_')) setTrack('waterfall');
      else if (room === 'temmie_village') setTrack('temmie');
      else if (room.startsWith('ruins_') || room.startsWith('toriel_')) setTrack('ruins');
      else setTrack('snow');
      return { ...prev, screen: 'overworld' as const, player: { ...prev.player, hp: prev.player.maxHp }, position: pos, currentRoom: room, battleState: undefined, dialogueLines: [], dialogueIndex: 0 };
    });
  }, []);

  const handleJoystick = useCallback((dx: number, dy: number) => { joystickRef.current = { dx, dy }; }, []);

  // Must be called before any conditional returns (React hooks rules)
  const handleUpdatePlayer = useCallback((p: Player) => { setState(prev => ({ ...prev, player: p })); }, []);

  if (state.screen === 'title') return <TitleScreen
    onStart={() => { startMusic(); setTrack('ruins'); setState(prev => ({ ...prev, screen: 'overworld' })); }}
    onTpSnow={() => { startMusic(); setTrack('snow'); setState(prev => ({ ...prev, screen: 'overworld', currentRoom: 'snow_gate', position: {x:6*TILE_SIZE+TILE_SIZE/2,y:8*TILE_SIZE+TILE_SIZE/2} })); }}
    onTpWater={() => { startMusic(); setTrack('waterfall'); setState(prev => ({ ...prev, screen: 'overworld', currentRoom: 'wf_entry', position: {x:9*TILE_SIZE+TILE_SIZE/2,y:6*TILE_SIZE+TILE_SIZE/2} })); }}
  />;
  if (state.screen === 'gameover') return <GameOverScreen onRestart={handleRestart} />;
  if (state.screen === 'battle' && state.battleState) {
    return <div className="min-h-screen bg-black flex items-center justify-center p-2">
      <BattleScreen battleState={state.battleState} player={state.player} onBattleEnd={handleBattleEnd} />
    </div>;
  }

  return <OverworldView state={state} vpSize={vpSize} inventoryOpen={inventoryOpen} setInventoryOpen={setInventoryOpen} handleDialogueAdvance={handleDialogueAdvance} handleJoystick={handleJoystick} tryInteract={tryInteract} onUpdatePlayer={handleUpdatePlayer} />;
}

// ═══════════════════════════════════════════════════════════
//  Overworld
// ═══════════════════════════════════════════════════════════

interface OverworldProps {
  state: GameState;
  vpSize: { w: number; h: number };
  inventoryOpen: boolean;
  setInventoryOpen: (v: boolean) => void;
  handleDialogueAdvance: () => void;
  handleJoystick: (dx: number, dy: number) => void;
  tryInteract: () => void;
  onUpdatePlayer: (p: Player) => void;
}

const SNOWDIN_SHOP = [
  {name:'Cinnamon Bunny',price:25,desc:'+22 HP'},
  {name:'Bisicle',price:15,desc:'+15 HP (2 uses)'},
  {name:'Nice Cream',price:15,desc:'+15 HP'},
];
const TEMMIE_SHOP = [
  {name:'temy armor',price:50,desc:'+10 DF armor'},
  {name:'Astronaut Food',price:25,desc:'+21 HP'},
  {name:'Nice Cream',price:8,desc:'+15 HP'},
];

function OverworldView({ state, vpSize, inventoryOpen, setInventoryOpen, handleDialogueAdvance, handleJoystick, tryInteract, onUpdatePlayer }: OverworldProps) {
  const [shopItems, setShopItems] = useState<{name:string;price:number;desc:string}[]|null>(null);
  const room = rooms[state.currentRoom];

  // After shopkeeper/temmie shop dialogue ends, open the shop
  const prevDlgLen = useRef(0);
  useEffect(() => {
    if (prevDlgLen.current > 0 && state.dialogueLines.length === 0) {
      try {
        if (state.currentRoom === 'shop') {
          const r2 = rooms['shop'];
          if (r2) {
            const ptx = pxToTile(state.position.x, r2.width);
            const pty = pxToTile(state.position.y, r2.height);
            for (let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++){
              const tx=ptx+dx, ty=pty+dy;
              if(tx>=0&&tx<r2.width&&ty>=0&&ty<r2.height&&r2.tiles[ty]?.[tx]?.npcName==='shopkeeper') { setShopItems(SNOWDIN_SHOP); break; }
            }
          }
        }
        if (state.currentRoom === 'temmie_village') {
          // Only the temmie_shop NPC triggers the shop
          const r2 = rooms['temmie_village'];
          if (r2) {
            const ptx = pxToTile(state.position.x, r2.width);
            const pty = pxToTile(state.position.y, r2.height);
            for (let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++){
              const tx=ptx+dx, ty=pty+dy;
              if(tx>=0&&tx<r2.width&&ty>=0&&ty<r2.height&&r2.tiles[ty]?.[tx]?.npcName==='temmie_shop') { setShopItems(TEMMIE_SHOP); break; }
            }
          }
        }
      } catch { /* ignore */ }
    }
    prevDlgLen.current = state.dialogueLines.length;
  }, [state.dialogueLines.length, state.currentRoom, state.position]);
  const rpw = room.width * TILE_SIZE;
  const rph = room.height * TILE_SIZE;
  const camX = Math.max(0, Math.min(rpw - vpSize.w, state.position.x - vpSize.w / 2));
  const camY = Math.max(0, Math.min(rph - vpSize.h, state.position.y - vpSize.h / 2));

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center select-none overflow-hidden">
      {/* Room name — subtle */}
      <div className="mb-1 text-center">
        <h2 className="text-gray-600 text-xs tracking-[0.15em] uppercase font-mono">{room.name}</h2>
      </div>

      {/* Viewport */}
      <div className="relative overflow-hidden" style={{
        width: vpSize.w, height: vpSize.h,
        border: '3px solid #333',
        imageRendering: 'pixelated',
      }}>
        <RoomRenderer room={room} camX={camX} camY={camY} vpW={vpSize.w} vpH={vpSize.h} flags={state.flags} />
        <div className="absolute" style={{ width: rpw, height: rph, transform: `translate(${-camX}px,${-camY}px)`, pointerEvents: 'none' }}>
          {(() => {
            const ptx = pxToTile(state.position.x, room.width);
            const pty = pxToTile(state.position.y, room.height);
            const inWater = room.tiles[pty]?.[ptx]?.type === 'water';
            return <PlayerSprite direction={state.direction} walkFrame={state.walkFrame} isMoving={state.isMoving} size={TILE_SIZE} px={state.position.x} py={state.position.y} inWater={inWater} />;
          })()}
        </div>
      </div>

      {/* HUD — Undertale style */}
      <div className="mt-1 flex items-center gap-4 text-xs font-mono" style={{ color: '#fff' }}>
        <div className="flex items-center gap-1">
          <span className="text-red-500 font-bold">❤</span>
          <span>{state.player.hp}/{state.player.maxHp}</span>
        </div>
        <span className="text-gray-500">LV {state.player.lv}</span>
        <span className="text-yellow-500">{state.player.gold}G</span>
        <button className="text-gray-500 hover:text-gray-300 underline" onClick={() => setInventoryOpen(true)}>[I]</button>
      </div>

      {state.dialogueLines.length > 0 && <DialogueBox lines={state.dialogueLines} index={state.dialogueIndex} onAdvance={handleDialogueAdvance} />}
      {inventoryOpen && <InventoryOverlay player={state.player} onClose={() => setInventoryOpen(false)} onEquip={onUpdatePlayer} />}
      {shopItems && <ShopOverlay items={shopItems} player={state.player} onClose={() => setShopItems(null)} onBuy={(name, price) => {
        onUpdatePlayer({ ...state.player, gold: state.player.gold - price, items: [...state.player.items, name] });
      }} />}

      <div className="fixed bottom-3 left-0 right-0 z-40 flex justify-between items-end px-4 md:hidden">
        <Joystick onChange={handleJoystick} size={100} />
        <div className="flex gap-2">
          <button className="w-12 h-12 rounded-full border-2 border-yellow-500/50 text-yellow-400 font-bold text-sm flex items-center justify-center" style={{ background: 'rgba(200,180,0,0.1)' }} onTouchStart={() => setInventoryOpen(true)}>X</button>
          <button className="w-12 h-12 rounded-full border-2 border-white/40 text-white font-bold text-sm flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.1)' }} onTouchStart={tryInteract}>Z</button>
        </div>
      </div>
    </div>
  );
}
