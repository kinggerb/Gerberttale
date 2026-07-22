import { useState, useEffect, useCallback, useRef } from 'react';
import { BattleState, Monster, Player, Bullet } from './types';
import { getActResult } from './monsters';

interface BattleScreenProps {
  battleState: BattleState;
  player: Player;
  onBattleEnd: (result: 'win' | 'flee' | 'spare', monster: Monster, player: Player) => void;
}

function PixelMonster({ sprite }: { sprite: string }) {
  const s = 80;
  const st: React.CSSProperties = { imageRendering: 'pixelated', shapeRendering: 'crispEdges' };
  if (sprite === 'snowdrake') {
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      <rect x="12" y="2" width="8" height="5" fill="#aaddff"/>
      <rect x="10" y="7" width="12" height="10" fill="#88bbee"/>
      <rect x="7" y="9" width="5" height="6" fill="#aaddff"/>
      <rect x="20" y="9" width="5" height="6" fill="#aaddff"/>
      <rect x="6" y="10" width="3" height="4" fill="#99ccee"/>
      <rect x="23" y="10" width="3" height="4" fill="#99ccee"/>
      <rect x="11" y="10" width="4" height="3" fill="#1a1a2e"/>
      <rect x="17" y="10" width="4" height="3" fill="#1a1a2e"/>
      <rect x="12" y="11" width="2" height="1" fill="#fff"/>
      <rect x="18" y="11" width="2" height="1" fill="#fff"/>
      <rect x="13" y="14" width="6" height="2" fill="#ffaa44"/>
      <rect x="14" y="15" width="4" height="1" fill="#dd8822"/>
      <rect x="12" y="17" width="8" height="6" fill="#88bbee"/>
      <rect x="11" y="23" width="4" height="4" fill="#aaddff"/>
      <rect x="17" y="23" width="4" height="4" fill="#aaddff"/>
      <rect x="12" y="25" width="2" height="2" fill="#99ccee"/>
      <rect x="18" y="25" width="2" height="2" fill="#99ccee"/>
    </svg>;
  }
  if (sprite === 'chilldrake') {
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      <rect x="11" y="1" width="10" height="4" fill="#667799"/>
      <rect x="13" y="0" width="3" height="2" fill="#8899bb"/>
      <rect x="18" y="1" width="3" height="2" fill="#8899bb"/>
      <rect x="9" y="5" width="14" height="10" fill="#556688"/>
      <rect x="6" y="7" width="5" height="7" fill="#667799"/>
      <rect x="21" y="7" width="5" height="7" fill="#667799"/>
      <rect x="10" y="7" width="4" height="3" fill="#ff4444"/>
      <rect x="18" y="7" width="4" height="3" fill="#ff4444"/>
      <rect x="11" y="8" width="2" height="1" fill="#ff8888"/>
      <rect x="19" y="8" width="2" height="1" fill="#ff8888"/>
      <rect x="12" y="11" width="8" height="2" fill="#445566"/>
      <rect x="11" y="15" width="10" height="7" fill="#556688"/>
      <rect x="10" y="22" width="5" height="6" fill="#445566"/>
      <rect x="17" y="22" width="5" height="6" fill="#445566"/>
      <rect x="11" y="24" width="3" height="4" fill="#556688" opacity="0.5"/>
      <rect x="18" y="24" width="3" height="4" fill="#556688" opacity="0.5"/>
    </svg>;
  }
  if (sprite === 'papyrus') {
    // Papyrus — tall skeleton in battle armor, red scarf
    const ps = 100;
    return <svg width={ps} height={ps} viewBox="0 0 32 40" style={st}>
      {/* Skull */}
      <rect x="10" y="1" width="12" height="10" fill="#eee"/>
      <rect x="11" y="2" width="10" height="8" fill="#fff"/>
      <rect x="12" y="3" width="3" height="3" fill="#111"/>
      <rect x="17" y="3" width="3" height="3" fill="#111"/>
      <rect x="13" y="4" width="1" height="1" fill="#fff" opacity="0.6"/>
      <rect x="18" y="4" width="1" height="1" fill="#fff" opacity="0.6"/>
      <rect x="12" y="8" width="8" height="2" fill="#ccc"/>
      <rect x="13" y="8" width="2" height="1" fill="#888"/>
      <rect x="15" y="8" width="2" height="1" fill="#888"/>
      <rect x="17" y="8" width="2" height="1" fill="#888"/>
      {/* Scarf */}
      <rect x="9" y="10" width="14" height="4" fill="#dd3333"/>
      <rect x="10" y="11" width="12" height="2" fill="#ee4444"/>
      <rect x="7" y="12" width="4" height="6" fill="#dd3333"/>
      <rect x="8" y="13" width="2" height="4" fill="#cc2222"/>
      {/* Body armor */}
      <rect x="10" y="14" width="12" height="12" fill="#eee"/>
      <rect x="11" y="15" width="10" height="10" fill="#fff"/>
      <rect x="13" y="16" width="6" height="3" fill="#ddd"/>
      <rect x="14" y="19" width="4" height="2" fill="#ccc"/>
      {/* Arms (bones) */}
      <rect x="6" y="16" width="4" height="2" fill="#eee"/>
      <rect x="22" y="16" width="4" height="2" fill="#eee"/>
      <rect x="5" y="18" width="3" height="6" fill="#ddd"/>
      <rect x="24" y="18" width="3" height="6" fill="#ddd"/>
      {/* Legs */}
      <rect x="11" y="26" width="4" height="6" fill="#eee"/>
      <rect x="17" y="26" width="4" height="6" fill="#eee"/>
      {/* Boots */}
      <rect x="10" y="32" width="5" height="4" fill="#dd3333"/>
      <rect x="17" y="32" width="5" height="4" fill="#dd3333"/>
      <rect x="11" y="33" width="3" height="2" fill="#ee4444"/>
      <rect x="18" y="33" width="3" height="2" fill="#ee4444"/>
    </svg>;
  }
  if (sprite === 'woshua') {
    // Woshua: washing machine-shaped, green body, water dripping, big round eyes
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      {/* Body — round green washing machine shape */}
      <rect x="8" y="6" width="16" height="16" fill="#44aa66"/>
      <rect x="9" y="7" width="14" height="14" fill="#55bb77"/>
      <rect x="10" y="8" width="12" height="12" fill="#66cc88"/>
      {/* Eyes — round and big */}
      <rect x="11" y="10" width="4" height="4" fill="#fff"/>
      <rect x="17" y="10" width="4" height="4" fill="#fff"/>
      <rect x="12" y="11" width="2" height="2" fill="#112"/>
      <rect x="18" y="11" width="2" height="2" fill="#112"/>
      {/* Water dripping */}
      <rect x="10" y="22" width="2" height="4" fill="#88ddff"/>
      <rect x="14" y="22" width="2" height="6" fill="#88ddff"/>
      <rect x="20" y="22" width="2" height="3" fill="#88ddff"/>
      {/* Little feet */}
      <rect x="10" y="22" width="4" height="3" fill="#338855"/>
      <rect x="18" y="22" width="4" height="3" fill="#338855"/>
      {/* Spout on top */}
      <rect x="14" y="2" width="4" height="5" fill="#44aa66"/>
      <rect x="12" y="2" width="2" height="3" fill="#55bb77"/>
      <rect x="18" y="2" width="2" height="3" fill="#55bb77"/>
      {/* Water droplet on spout */}
      <rect x="15" y="0" width="2" height="2" fill="#88ddff"/>
    </svg>;
  }
  if (sprite === 'shyren') {
    // Shyren: fish-like lower body, humanoid upper, music notes, shy expression
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      {/* Lower body — fish tail */}
      <rect x="10" y="18" width="12" height="6" fill="#7799bb"/>
      <rect x="11" y="19" width="10" height="4" fill="#88aacc"/>
      {/* Tail fins */}
      <rect x="8" y="24" width="6" height="4" fill="#7799bb"/>
      <rect x="18" y="24" width="6" height="4" fill="#7799bb"/>
      <rect x="6" y="26" width="4" height="3" fill="#6688aa"/>
      <rect x="22" y="26" width="4" height="3" fill="#6688aa"/>
      {/* Upper body */}
      <rect x="11" y="10" width="10" height="9" fill="#dde0ee"/>
      <rect x="12" y="11" width="8" height="7" fill="#eef0ff"/>
      {/* Head */}
      <rect x="11" y="4" width="10" height="8" fill="#dde0ee"/>
      <rect x="12" y="5" width="8" height="6" fill="#eef0ff"/>
      {/* Hair */}
      <rect x="10" y="2" width="12" height="4" fill="#6688aa"/>
      <rect x="9" y="3" width="3" height="6" fill="#7799bb"/>
      <rect x="20" y="3" width="3" height="6" fill="#7799bb"/>
      {/* Eyes — shy, half-closed */}
      <rect x="13" y="7" width="2" height="1" fill="#334"/>
      <rect x="17" y="7" width="2" height="1" fill="#334"/>
      {/* Blush */}
      <rect x="12" y="8" width="2" height="1" fill="#ffaaaa" opacity="0.5"/>
      <rect x="18" y="8" width="2" height="1" fill="#ffaaaa" opacity="0.5"/>
      {/* Music note */}
      <rect x="24" y="4" width="2" height="6" fill="#ffdd44"/>
      <rect x="22" y="4" width="4" height="2" fill="#ffdd44"/>
    </svg>;
  }
  if (sprite === 'onionsan') {
    // Onionsan: onion with tentacles, watery eyes
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      {/* Tentacles */}
      <rect x="2" y="22" width="3" height="2" fill="#ccddbb"/>
      <rect x="0" y="24" width="4" height="2" fill="#bbccaa"/>
      <rect x="1" y="26" width="3" height="3" fill="#aabb99"/>
      <rect x="27" y="22" width="3" height="2" fill="#ccddbb"/>
      <rect x="28" y="24" width="4" height="2" fill="#bbccaa"/>
      <rect x="28" y="26" width="3" height="3" fill="#aabb99"/>
      <rect x="4" y="26" width="4" height="2" fill="#99aa88"/>
      <rect x="24" y="26" width="4" height="2" fill="#99aa88"/>
      {/* Sprout */}
      <rect x="14" y="0" width="2" height="4" fill="#88aa44"/>
      <rect x="17" y="1" width="2" height="3" fill="#88aa44"/>
      {/* Body */}
      <rect x="6" y="4" width="20" height="20" fill="#dde0cc"/>
      <rect x="8" y="6" width="16" height="16" fill="#eeefdd"/>
      <rect x="10" y="8" width="12" height="12" fill="#f8f8ee"/>
      {/* Eyes */}
      <rect x="11" y="12" width="3" height="4" fill="#1a1a2e"/>
      <rect x="18" y="12" width="3" height="4" fill="#1a1a2e"/>
      <rect x="12" y="13" width="1" height="1" fill="#fff"/>
      <rect x="19" y="13" width="1" height="1" fill="#fff"/>
      {/* Tears */}
      <rect x="12" y="16" width="1" height="6" fill="#88ccee"/>
      <rect x="19" y="16" width="1" height="6" fill="#88ccee"/>
      <rect x="11" y="22" width="3" height="2" fill="#88ccee" opacity=".5"/>
      <rect x="18" y="22" width="3" height="2" fill="#88ccee" opacity=".5"/>
      {/* Mouth */}
      <rect x="14" y="19" width="4" height="1" fill="#557744"/>
      <rect x="13" y="20" width="2" height="1" fill="#668855" opacity=".5"/>
      <rect x="17" y="20" width="2" height="1" fill="#668855" opacity=".5"/>
    </svg>;
  }
  if (sprite === 'froggit') {
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      <rect x="8" y="6" width="16" height="14" fill="#448844"/>
      <rect x="10" y="8" width="12" height="10" fill="#55aa55"/>
      <rect x="11" y="10" width="4" height="4" fill="#fff"/><rect x="17" y="10" width="4" height="4" fill="#fff"/>
      <rect x="12" y="11" width="2" height="2" fill="#224"/><rect x="18" y="11" width="2" height="2" fill="#224"/>
      <rect x="14" y="15" width="4" height="2" fill="#338833"/>
      <rect x="9" y="20" width="6" height="6" fill="#448844"/><rect x="17" y="20" width="6" height="6" fill="#448844"/>
      <rect x="10" y="22" width="4" height="4" fill="#55aa55"/><rect x="18" y="22" width="4" height="4" fill="#55aa55"/>
      <rect x="6" y="4" width="4" height="4" fill="#448844"/><rect x="22" y="4" width="4" height="4" fill="#448844"/>
    </svg>;
  }
  if (sprite === 'loox') {
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      <rect x="8" y="4" width="16" height="18" fill="#ddbb88"/>
      <rect x="10" y="6" width="12" height="14" fill="#eecc99"/>
      <rect x="12" y="9" width="8" height="8" fill="#fff"/>
      <rect x="14" y="11" width="4" height="4" fill="#224"/>
      <rect x="15" y="12" width="2" height="2" fill="#446"/>
      <rect x="10" y="22" width="5" height="6" fill="#ccaa77"/><rect x="17" y="22" width="5" height="6" fill="#ccaa77"/>
      <rect x="6" y="10" width="4" height="6" fill="#ddbb88"/><rect x="22" y="10" width="4" height="6" fill="#ddbb88"/>
    </svg>;
  }
  if (sprite === 'vegetoid') {
    return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
      <rect x="8" y="10" width="16" height="14" fill="#44aa44"/>
      <rect x="10" y="12" width="12" height="10" fill="#55cc55"/>
      <rect x="12" y="4" width="4" height="8" fill="#228822"/><rect x="17" y="6" width="4" height="6" fill="#228822"/>
      <rect x="11" y="15" width="4" height="3" fill="#224"/><rect x="17" y="15" width="4" height="3" fill="#224"/>
      <rect x="14" y="20" width="4" height="2" fill="#338833"/>
      <rect x="10" y="24" width="5" height="4" fill="#44aa44"/><rect x="17" y="24" width="5" height="4" fill="#44aa44"/>
    </svg>;
  }
  if (sprite === 'toriel_boss') {
    const ps = 100;
    return <svg width={ps} height={ps} viewBox="0 0 32 40" style={st}>
      <rect x="10" y="2" width="12" height="10" fill="#eeddcc"/>
      <rect x="8" y="0" width="4" height="4" fill="#eeddcc"/><rect x="20" y="0" width="4" height="4" fill="#eeddcc"/>
      <rect x="12" y="5" width="3" height="3" fill="#442244"/><rect x="17" y="5" width="3" height="3" fill="#442244"/>
      <rect x="13" y="6" width="1" height="1" fill="#fff"/><rect x="18" y="6" width="1" height="1" fill="#fff"/>
      <rect x="14" y="9" width="4" height="1" fill="#ccaa88"/>
      <rect x="8" y="12" width="16" height="16" fill="#6a3a8a"/>
      <rect x="10" y="14" width="12" height="12" fill="#7a4a9a"/>
      <rect x="12" y="14" width="8" height="3" fill="#8a5aaa" opacity=".5"/>
      <rect x="6" y="14" width="4" height="8" fill="#eeddcc"/>
      <rect x="22" y="14" width="4" height="8" fill="#eeddcc"/>
      <rect x="10" y="28" width="5" height="6" fill="#6a3a8a"/><rect x="17" y="28" width="5" height="6" fill="#6a3a8a"/>
      <rect x="11" y="30" width="3" height="4" fill="#7a4a9a"/><rect x="18" y="30" width="3" height="4" fill="#7a4a9a"/>
    </svg>;
  }
  // icecap (default)
  return <svg width={s} height={s} viewBox="0 0 32 32" style={st}>
    <rect x="13" y="0" width="6" height="3" fill="#ccddff"/>
    <rect x="12" y="3" width="8" height="4" fill="#aaccee"/>
    <rect x="11" y="7" width="10" height="4" fill="#88aadd"/>
    <rect x="10" y="11" width="12" height="10" fill="#eee"/>
    <rect x="11" y="12" width="10" height="8" fill="#fff"/>
    <rect x="12" y="14" width="4" height="3" fill="#1a1a2e"/>
    <rect x="18" y="14" width="4" height="3" fill="#1a1a2e"/>
    <rect x="13" y="15" width="2" height="1" fill="#fff"/>
    <rect x="19" y="15" width="2" height="1" fill="#fff"/>
    <rect x="14" y="18" width="4" height="2" fill="#999"/>
    <rect x="11" y="21" width="5" height="5" fill="#ddd"/>
    <rect x="16" y="21" width="5" height="5" fill="#ddd"/>
    <rect x="12" y="23" width="3" height="3" fill="#eee" opacity="0.5"/>
    <rect x="17" y="23" width="3" height="3" fill="#eee" opacity="0.5"/>
  </svg>;
}

function MonsterSprite({ monster, shake }: { monster: Monster; shake: number }) {
  const hpPercent = (monster.hp / monster.maxHp) * 100;
  const isHurt = shake > 0;

  return (
    <div className="flex flex-col items-center" style={{
      transform: isHurt ? `translateX(${Math.sin(Date.now() / 30) * shake}px)` : 'none',
    }}>
      <div className="relative mb-2" style={{
        filter: isHurt ? 'brightness(3) saturate(0)' : 'none',
      }}>
        <PixelMonster sprite={monster.sprite} />
      </div>

      <div className="text-white font-bold text-sm tracking-wide mb-1 font-mono">{monster.name}</div>

      {/* HP bar — Undertale style */}
      <div className="w-28 h-3 bg-red-900 overflow-hidden">
        <div className="h-full transition-all duration-300 bg-green-500" style={{ width: `${hpPercent}%` }} />
      </div>

      {monster.mercyProgress > 0 && (
        <div className="mt-1 w-28 h-2 bg-gray-800 overflow-hidden">
          <div className="h-full transition-all duration-300 bg-yellow-400" style={{
            width: `${Math.min(100, (monster.mercyProgress / monster.mercyThreshold) * 100)}%`,
          }} />
        </div>
      )}
    </div>
  );
}

export default function BattleScreen({ battleState, player, onBattleEnd }: BattleScreenProps) {
  const [bs, setBs] = useState<BattleState>(battleState);
  const [p, setP] = useState<Player>({ ...player });
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [dodgeActive, setDodgeActive] = useState(false);
  const dodgeRef = useRef<HTMLDivElement>(null);
  const soulPosRef = useRef({ x: 140, y: 120 });
  const bulletsRef = useRef<Bullet[]>([]);
  const animFrameRef = useRef<number>(0);
  const keysRef = useRef<Record<string, boolean>>({});

  const menuItems = ['FIGHT', 'ACT', 'ITEM', 'MERCY'];

  const advanceText = useCallback(() => {
    if (bs.textIndex < bs.text.length - 1) {
      setBs(prev => ({ ...prev, textIndex: prev.textIndex + 1 }));
    } else {
      // Text done, determine next phase
      if (bs.phase === 'text') {
        if (bs.monster.hp <= 0) {
          onBattleEnd('win', bs.monster, p);
          return;
        }
        if (bs.monster.mercyProgress >= bs.monster.mercyThreshold) {
          onBattleEnd('spare', bs.monster, p);
          return;
        }
        // Start enemy turn
        startEnemyTurn();
      } else if (bs.phase === 'enemy_turn') {
        setBs(prev => ({ ...prev, phase: 'menu', text: [], textIndex: 0 }));
      }
    }
  }, [bs, p]);

  const turnCountRef = useRef(0);

  const startEnemyTurn = useCallback(() => {
    setDodgeActive(true);
    soulPosRef.current = { x: 140, y: 100 };
    bulletsRef.current = [];
    turnCountRef.current++;
    const turn = turnCountRef.current;

    const pattern: Bullet[] = [];
    const isPapyrus = bs.monster.sprite === 'papyrus';

    if (isPapyrus) {
      // Papyrus BONE attacks — tall vertical bones rising from ground
      const attackType = turn % 4;
      if (attackType === 0) {
        // Bone fence: tall bones rise from bottom with gaps to dodge through
        for (let i = 0; i < 12; i++) {
          const bx = 15 + i * 22;
          if (i === 4 || i === 8) continue; // safe gaps
          // Each bone is a vertical column of 3 bullets stacked
          pattern.push({ x: bx, y: 200, dx: 0, dy: -1.8, size: 4, type: 'normal', timer: 180 + i * 8 });
          pattern.push({ x: bx, y: 210, dx: 0, dy: -1.8, size: 4, type: 'normal', timer: 180 + i * 8 });
          pattern.push({ x: bx, y: 220, dx: 0, dy: -1.8, size: 4, type: 'normal', timer: 180 + i * 8 });
        }
      } else if (attackType === 1) {
        // Bone rain: bones fall from top in staggered columns
        for (let i = 0; i < 10; i++) {
          const bx = 20 + (i * 27) % 240;
          if (i === 2 || i === 6) continue;
          pattern.push({ x: bx, y: -10 - i * 20, dx: 0, dy: 2.2, size: 4, type: 'normal', timer: 200 + i * 12 });
          pattern.push({ x: bx, y: -20 - i * 20, dx: 0, dy: 2.2, size: 4, type: 'normal', timer: 200 + i * 12 });
        }
      } else if (attackType === 2) {
        // Bone wall sweep: horizontal bones sweep left to right at different heights
        const heights = [30, 70, 110, 150];
        const safeH = heights[turn % 4];
        for (const h of heights) {
          if (h === safeH) continue;
          for (let i = 0; i < 6; i++) {
            pattern.push({ x: -20 - i * 35, y: h, dx: 2, dy: 0, size: 5, type: 'normal', timer: 200 + i * 15 });
            pattern.push({ x: -30 - i * 35, y: h, dx: 2, dy: 0, size: 5, type: 'normal', timer: 200 + i * 15 });
          }
        }
      } else {
        // Bone cage: bones close in from all 4 sides leaving a small center gap
        for (let i = 0; i < 5; i++) {
          const off = 20 + i * 35;
          // Left bones
          pattern.push({ x: -10, y: off, dx: 1.8, dy: 0, size: 5, type: 'normal', timer: 200 + i * 12 });
          // Right bones
          pattern.push({ x: 290, y: off + 20, dx: -1.8, dy: 0, size: 5, type: 'normal', timer: 200 + i * 12 });
          // Top bones
          pattern.push({ x: off + 30, y: -10, dx: 0, dy: 1.8, size: 5, type: 'normal', timer: 210 + i * 12 });
          // Bottom bones
          pattern.push({ x: off + 50, y: 210, dx: 0, dy: -1.8, size: 5, type: 'normal', timer: 210 + i * 12 });
        }
      }
    } else {
      // Normal monster — simple radial pattern
      const numBullets = Math.min(8 + bs.monster.atk, 18);
      for (let i = 0; i < numBullets; i++) {
        const angle = (Math.PI * 2 * i) / numBullets;
        pattern.push({
          x: 140 + Math.cos(angle) * 130,
          y: 100 + Math.sin(angle) * 90,
          dx: -Math.cos(angle) * (1 + Math.random()),
          dy: -Math.sin(angle) * (1 + Math.random()),
          size: 5, type: 'normal', timer: 160 + Math.random() * 50,
        });
      }
    }
    bulletsRef.current = pattern;

    setBs(prev => ({
      ...prev,
      phase: 'enemy_turn',
      text: [prev.monster.flavorTexts[Math.floor(Math.random() * prev.monster.flavorTexts.length)]],
      textIndex: 0,
      dodgeTimer: isPapyrus ? 360 : 300,
    }));
  }, [bs.monster]);

  // Dodge phase game loop
  useEffect(() => {
    if (!dodgeActive) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    let timer = bs.dodgeTimer || 300;
    const speed = 4;

    const gameLoop = () => {
      // Move soul
      const soul = soulPosRef.current;
      if (keysRef.current['ArrowLeft'] || keysRef.current['a']) soul.x = Math.max(10, soul.x - speed);
      if (keysRef.current['ArrowRight'] || keysRef.current['d']) soul.x = Math.min(270, soul.x + speed);
      if (keysRef.current['ArrowUp'] || keysRef.current['w']) soul.y = Math.max(10, soul.y - speed);
      if (keysRef.current['ArrowDown'] || keysRef.current['s']) soul.y = Math.min(230, soul.y + speed);

      // Update bullets
      bulletsRef.current = bulletsRef.current.map(b => ({
        ...b,
        x: b.x + b.dx,
        y: b.y + b.dy,
        timer: b.timer - 1,
      })).filter(b => b.timer > 0 && b.x > -20 && b.x < 300 && b.y > -20 && b.y < 260);

      // Check collision
      for (const b of bulletsRef.current) {
        const dist = Math.sqrt((b.x - soul.x) ** 2 + (b.y - soul.y) ** 2);
        if (dist < b.size + 6) {
          // Papyrus deals half damage
          const rawDmg = Math.max(1, bs.monster.atk - p.def);
          const dmg = bs.monster.sprite === 'papyrus' ? Math.max(1, Math.floor(rawDmg / 2)) : rawDmg;
          setP(prev => ({ ...prev, hp: Math.max(0, prev.hp - dmg) }));
          // Remove bullet
          bulletsRef.current = bulletsRef.current.filter(bb => bb !== b);
          break;
        }
      }

      timer--;
      if (timer <= 0 || p.hp <= 0) {
        setDodgeActive(false);
        keysRef.current = {};
        if (p.hp <= 0) {
          onBattleEnd('flee', bs.monster, p);
        } else {
          setBs(prev => ({ ...prev, phase: 'menu', text: [], textIndex: 0 }));
        }
        return;
      }

      // Force re-render
      if (dodgeRef.current) {
        // Update soul position display
        const soulEl = dodgeRef.current.querySelector('.soul');
        if (soulEl) {
          (soulEl as HTMLElement).style.left = `${soul.x - 8}px`;
          (soulEl as HTMLElement).style.top = `${soul.y - 8}px`;
        }
        // Update bullets display
        const bulletEls = dodgeRef.current.querySelectorAll('.bullet');
        bulletsRef.current.forEach((b, i) => {
          if (bulletEls[i]) {
            (bulletEls[i] as HTMLElement).style.left = `${b.x - b.size}px`;
            (bulletEls[i] as HTMLElement).style.top = `${b.y - b.size}px`;
          }
        });
      }

      animFrameRef.current = requestAnimationFrame(gameLoop);
    };

    animFrameRef.current = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [dodgeActive]);

  // Keyboard controls for menus
  useEffect(() => {
    if (dodgeActive) return;

    const handleKey = (e: KeyboardEvent) => {
      if (bs.phase === 'text' || (bs.phase === 'enemy_turn' && !dodgeActive)) {
        if (e.key === 'z' || e.key === 'Enter' || e.key === ' ') {
          advanceText();
        }
        return;
      }

      if (bs.phase === 'menu') {
        if (e.key === 'ArrowLeft' || e.key === 'a') setSelectedMenu(prev => Math.max(0, prev - 1));
        if (e.key === 'ArrowRight' || e.key === 'd') setSelectedMenu(prev => Math.min(3, prev + 1));
        if (e.key === 'z' || e.key === 'Enter' || e.key === ' ') {
          handleMenuSelect(selectedMenu);
        }
      }

      if (bs.phase === 'act' && bs.actOptions) {
        if (e.key === 'ArrowUp' || e.key === 'w') setSelectedMenu(prev => Math.max(0, prev - 1));
        if (e.key === 'ArrowDown' || e.key === 's') setSelectedMenu(prev => Math.min(bs.actOptions!.length - 1, prev + 1));
        if (e.key === 'z' || e.key === 'Enter' || e.key === ' ') {
          handleActSelect(selectedMenu);
        }
        if (e.key === 'x' || e.key === 'Escape') {
          setBs(prev => ({ ...prev, phase: 'menu' }));
          setSelectedMenu(0);
        }
      }

      if (bs.phase === 'item') {
        if (e.key === 'ArrowUp' || e.key === 'w') setSelectedMenu(prev => Math.max(0, prev - 1));
        if (e.key === 'ArrowDown' || e.key === 's') setSelectedMenu(prev => Math.min(p.items.length - 1, prev + 1));
        if (e.key === 'z' || e.key === 'Enter' || e.key === ' ') {
          handleItemSelect(selectedMenu);
        }
        if (e.key === 'x' || e.key === 'Escape') {
          setBs(prev => ({ ...prev, phase: 'menu' }));
          setSelectedMenu(0);
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [bs.phase, selectedMenu, advanceText, dodgeActive, bs.actOptions, p.items]);

  const handleMenuSelect = (index: number) => {
    switch (menuItems[index]) {
      case 'FIGHT': {
        const dmg = Math.max(1, p.atk - bs.monster.def + Math.floor(Math.random() * 3));
        const newMonster = { ...bs.monster, hp: Math.max(0, bs.monster.hp - dmg) };
        setBs(prev => ({
          ...prev,
          monster: newMonster,
          phase: 'text',
          text: [`* You strike ${prev.monster.name}!`, `* ${dmg} damage!`, ...(newMonster.hp <= 0 ? [`* ${prev.monster.name} was defeated!`, `* You earned ${prev.monster.exp} EXP and ${prev.monster.gold} gold.`] : [])],
          textIndex: 0,
          shakeAmount: 5,
        }));
        setTimeout(() => setBs(prev => ({ ...prev, shakeAmount: 0 })), 300);
        break;
      }
      case 'ACT':
        setBs(prev => ({ ...prev, phase: 'act', actOptions: prev.monster.acts }));
        setSelectedMenu(0);
        break;
      case 'ITEM':
        if (p.items.length === 0) {
          setBs(prev => ({ ...prev, phase: 'text', text: ['* You have no items.'], textIndex: 0 }));
        } else {
          setBs(prev => ({ ...prev, phase: 'item' }));
          setSelectedMenu(0);
        }
        break;
      case 'MERCY': {
        if (bs.monster.mercyProgress >= bs.monster.mercyThreshold) {
          setBs(prev => ({
            ...prev,
            phase: 'text',
            text: [`* You spared ${prev.monster.name}.`, '* It fades away peacefully...'],
            textIndex: 0,
          }));
        } else {
          setBs(prev => ({
            ...prev,
            phase: 'text',
            text: [`* You tried to spare ${prev.monster.name}...`, '* But it wasn\'t ready to be spared.'],
            textIndex: 0,
          }));
        }
        break;
      }
    }
  };

  const handleActSelect = (index: number) => {
    if (!bs.actOptions) return;
    const act = bs.actOptions[index];
    const result = getActResult(bs.monster, act);
    const newMonster = { ...bs.monster, mercyProgress: bs.monster.mercyProgress + result.mercyGain };
    setBs(prev => ({
      ...prev,
      monster: newMonster,
      phase: 'text',
      text: result.text,
      textIndex: 0,
    }));
  };

  const handleItemSelect = (index: number) => {
    if (index >= p.items.length) return;
    const item = p.items[index];
    const newItems = [...p.items];
    newItems.splice(index, 1);
    let healAmount = 10;
    if (item === 'Monster Candy') healAmount = 10;
    if (item === 'Cinnamon Bunny') healAmount = 22;
    if (item === 'Bisicle') healAmount = 15;
    if (item === 'Spider Donut') healAmount = 15;
    if (item === 'Butterscotch Pie') healAmount = 99;
    
    const newHp = Math.min(p.maxHp, p.hp + healAmount);
    setP(prev => ({ ...prev, hp: newHp, items: newItems }));
    setBs(prev => ({
      ...prev,
      phase: 'text',
      text: [`* You used ${item}.`, `* Restored ${healAmount} HP! (${newHp}/${p.maxHp})`],
      textIndex: 0,
    }));
  };

  // Touch controls for mobile dodge
  const handleDodgeTouch = useCallback((e: React.TouchEvent) => {
    if (!dodgeActive || !dodgeRef.current) return;
    const rect = dodgeRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    soulPosRef.current = {
      x: Math.max(10, Math.min(270, touch.clientX - rect.left)),
      y: Math.max(10, Math.min(230, touch.clientY - rect.top)),
    };
  }, [dodgeActive]);

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto select-none font-mono">
      {/* Battle container — pure black, white border like Undertale */}
      <div className="w-full relative overflow-hidden" style={{ background: '#000', border: '3px solid #fff' }}>

        {/* Monster area */}
        <div className="relative z-10 flex justify-center pt-6 pb-4">
          <MonsterSprite monster={bs.monster} shake={bs.shakeAmount} />
        </div>

        {/* Dodge area (during enemy turn) */}
        {dodgeActive && (
          <div
            ref={dodgeRef}
            className="relative mx-auto"
            style={{ width: 280, height: 200, border: '3px solid #fff', background: '#000' }}
            onTouchMove={handleDodgeTouch}
            onTouchStart={handleDodgeTouch}
          >
            {/* Soul — red pixel heart */}
            <div className="soul absolute" style={{ left: soulPosRef.current.x - 8, top: soulPosRef.current.y - 8, width: 16, height: 16 }}>
              <svg width="16" height="16" viewBox="0 0 8 8" style={{ shapeRendering: 'crispEdges' }}>
                <rect x="1" y="0" width="2" height="2" fill="#ff0000"/>
                <rect x="5" y="0" width="2" height="2" fill="#ff0000"/>
                <rect x="0" y="1" width="8" height="2" fill="#ff0000"/>
                <rect x="0" y="3" width="8" height="2" fill="#ff0000"/>
                <rect x="1" y="5" width="6" height="1" fill="#ff0000"/>
                <rect x="2" y="6" width="4" height="1" fill="#ff0000"/>
                <rect x="3" y="7" width="2" height="1" fill="#ff0000"/>
              </svg>
            </div>
            {/* Bullets — white squares */}
            {bulletsRef.current.map((b, i) => (
              <div key={i} className="bullet absolute" style={{
                left: b.x - b.size, top: b.y - b.size,
                width: b.size * 2, height: b.size * 2,
                background: '#fff',
              }} />
            ))}
          </div>
        )}

        {/* Text box */}
        <div className="relative z-10 mx-3 my-3 p-3 min-h-[60px] cursor-pointer" style={{ border: '3px solid #fff', background: '#000' }} onClick={advanceText}>
          {bs.text.length > 0 && <p className="text-white text-sm leading-relaxed">{bs.text[bs.textIndex]}</p>}
          {bs.text.length > 0 && bs.textIndex < bs.text.length - 1 && <div className="absolute bottom-1 right-3 text-yellow-400 animate-bounce text-xs">▼</div>}
        </div>

        {/* Menu buttons — Undertale style: orange text, heart selector */}
        {bs.phase === 'menu' && (
          <div className="relative z-10 grid grid-cols-4 gap-1 px-3 pb-3">
            {menuItems.map((item, i) => (
              <button key={item}
                className={`py-2 px-1 text-xs tracking-wider font-bold border-2 ${selectedMenu === i ? 'border-orange-400 text-orange-400' : 'border-gray-600 text-gray-500 hover:text-gray-300'}`}
                style={{ background: '#000' }}
                onClick={() => { setSelectedMenu(i); handleMenuSelect(i); }}
              >
                {selectedMenu === i && <span className="text-red-500 mr-1">❤</span>}
                {item}
              </button>
            ))}
          </div>
        )}

        {/* ACT submenu */}
        {bs.phase === 'act' && bs.actOptions && (
          <div className="relative z-10 px-4 pb-3">
            {bs.actOptions.map((act, i) => (
              <button key={act} className={`block w-full text-left py-1 px-2 text-sm mb-1 ${selectedMenu === i ? 'text-yellow-400' : 'text-gray-400 hover:text-white'}`}
                onClick={() => { setSelectedMenu(i); handleActSelect(i); }}
              >
                {selectedMenu === i && <span className="text-red-500 mr-2">❤</span>}{act}
              </button>
            ))}
          </div>
        )}

        {/* ITEM submenu */}
        {bs.phase === 'item' && (
          <div className="relative z-10 px-4 pb-3">
            {p.items.length === 0 ? <div className="text-gray-500 text-sm">No items</div> : (
              p.items.map((item, i) => (
                <button key={`${item}-${i}`} className={`block w-full text-left py-1 px-2 text-sm mb-1 ${selectedMenu === i ? 'text-yellow-400' : 'text-gray-400 hover:text-white'}`}
                  onClick={() => { setSelectedMenu(i); handleItemSelect(i); }}
                >
                  {selectedMenu === i && <span className="text-red-500 mr-2">❤</span>}{item}
                </button>
              ))
            )}
          </div>
        )}

        {/* Player stats bar — Undertale style */}
        <div className="relative z-10 flex items-center justify-between px-3 py-2 border-t border-gray-700" style={{ background: '#000' }}>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-white font-bold">{p.name}</span>
            <span className="text-white">LV {p.lv}</span>
          </div>
          <div className="flex items-center gap-1 text-xs">
            <span className="text-white font-bold">HP</span>
            <div className="w-20 h-3 bg-red-800 overflow-hidden">
              <div className="h-full bg-yellow-400 transition-all duration-300" style={{ width: `${(p.hp / p.maxHp) * 100}%` }} />
            </div>
            <span className="text-white">{p.hp}/{p.maxHp}</span>
          </div>
        </div>
      </div>

      {dodgeActive && <div className="mt-2 text-gray-500 text-xs text-center">Arrow keys to dodge • Touch to move</div>}
    </div>
  );
}
