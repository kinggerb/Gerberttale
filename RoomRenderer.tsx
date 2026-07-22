import { useMemo } from 'react';
import { Room, Tile } from './types';
import { TILE_SIZE } from './rooms';

const darkBg = '#101018';
const ruinsBg = '#1a0a20';
const ruinsFloor = `radial-gradient(ellipse at 50% 50%,#2a1838 0%,#1a0a20 70%)`;
const THEMES: Record<string, { bg: string; floor: string }> = {
  // Ruins — dark purple
  ruins_flowerbed:{ bg: '#000', floor: `radial-gradient(ellipse at 50% 60%,#0a0410 0%,#000 70%)` },
  ruins_entry:    { bg: ruinsBg, floor: ruinsFloor },
  ruins_hall1:    { bg: ruinsBg, floor: ruinsFloor },
  ruins_puzzle1:  { bg: ruinsBg, floor: ruinsFloor },
  ruins_hall2:    { bg: ruinsBg, floor: ruinsFloor },
  ruins_puzzle2:  { bg: ruinsBg, floor: ruinsFloor },
  ruins_hall3:    { bg: ruinsBg, floor: ruinsFloor },
  ruins_leaves:   { bg: ruinsBg, floor: ruinsFloor },
  ruins_spider:   { bg: '#1a0a20', floor: `radial-gradient(ellipse at 50% 50%,#2a1838 0%,#1a0a20 80%)` },
  ruins_hall4:    { bg: ruinsBg, floor: ruinsFloor },
  ruins_balcony:  { bg: ruinsBg, floor: ruinsFloor },
  ruins_toriel_yard:{ bg: '#1a1020', floor: `radial-gradient(ellipse at 50% 50%,#2a1838 0%,#1a0a20 70%)` },
  toriel_home:    { bg: '#6a4a28', floor: `repeating-linear-gradient(90deg,#5a3a1a 0px,#5a3a1a 31px,#4a2a10 31px,#4a2a10 32px)` },
  toriel_yourroom:{ bg: '#6a4a28', floor: `repeating-linear-gradient(90deg,#5a3a1a 0px,#5a3a1a 31px,#4a2a10 31px,#4a2a10 32px)` },
  toriel_basement:{ bg: '#1a0a20', floor: `linear-gradient(180deg,#1a0a20 0%,#2a1838 50%,#1a0a20 100%)` },
  toriel_fight:   { bg: '#1a0a20', floor: `radial-gradient(ellipse at 50% 50%,#2a1838 0%,#1a0a20 70%)` },
  // Snowdin
  snow_gate:      { bg: '#7a90b8', floor: `linear-gradient(180deg,#8498be 0%,#96a8cc 50%,#8498be 100%)` },
  snow_path1:     { bg: '#7e94ba', floor: `linear-gradient(180deg,#889cc0 0%,#9aaace 50%,#889cc0 100%)` },
  snow_clearing:  { bg: '#7e94ba', floor: `radial-gradient(ellipse at 50% 50%,#9aaace 0%,#8498be 70%)` },
  snow_path2:     { bg: '#7e94ba', floor: `linear-gradient(180deg,#889cc0 0%,#9aaace 50%,#889cc0 100%)` },
  snow_town:      { bg: '#8298be', floor: `radial-gradient(ellipse at 50% 40%,#9aaace 0%,#8a9ec4 60%)` },
  grillbys:       { bg: '#6a4a28', floor: `repeating-linear-gradient(90deg, #5a3a1a 0px, #5a3a1a 31px, #4a2a10 31px, #4a2a10 32px),radial-gradient(ellipse at 50% 30%,rgba(255,180,80,0.1) 0%,rgba(120,80,40,0) 60%)` },
  inn:            { bg: '#6a4a28', floor: `repeating-linear-gradient(90deg, #5a3a1a 0px, #5a3a1a 31px, #4a2a10 31px, #4a2a10 32px)` },
  shop:           { bg: '#6a4a28', floor: `repeating-linear-gradient(90deg, #5a3a1a 0px, #5a3a1a 31px, #4a2a10 31px, #4a2a10 32px)` },
  library:        { bg: '#6a4a28', floor: `repeating-linear-gradient(90deg, #5a3a1a 0px, #5a3a1a 31px, #4a2a10 31px, #4a2a10 32px)` },
  skelebros:      { bg: '#6a4a28', floor: `repeating-linear-gradient(90deg, #5a3a1a 0px, #5a3a1a 31px, #4a2a10 31px, #4a2a10 32px)` },
  snow_east:      { bg: '#7e94ba', floor: `linear-gradient(180deg,#889cc0 0%,#9aaace 50%,#889cc0 100%)` },
  papyrus_arena:  { bg: '#7088b0', floor: `radial-gradient(ellipse at 50% 50%,#8a9ec4 0%,#7088b0 70%)` },
  // Waterfall - navy/dark blue
  wf_entry:       { bg: '#0a1830', floor: `radial-gradient(ellipse at 50% 50%,#142848 0%,#0a1830 70%)` },
  wf_corridor:    { bg: '#0c1c38', floor: `linear-gradient(180deg,#0a1830 0%,#142848 50%,#0a1830 100%)` },
  wf_grotto:      { bg: '#081428', floor: `radial-gradient(ellipse at 50% 50%,#1a3060 0%,#081428 70%)` },
  wf_falls:       { bg: '#0a1830', floor: `radial-gradient(ellipse at 40% 40%,#162c50 0%,#0a1830 70%)` },
  wf_pool:        { bg: '#0a1830', floor: `radial-gradient(ellipse at 50% 50%,#142848 0%,#0a1830 70%)` },
  wf_tunnel:      { bg: '#060c18', floor: `linear-gradient(180deg,#081428 0%,#0a1830 50%,#060c18 100%)` },
  wf_shrine:      { bg: '#081428', floor: `radial-gradient(ellipse at 50% 50%,#142848 0%,#081428 70%)` },
  wf_onion:       { bg: '#060c18', floor: `radial-gradient(ellipse at 50% 50%,#101838 0%,#060c18 70%)` },
  temmie_village: { bg: '#1a2a18', floor: `radial-gradient(ellipse at 50% 50%,#2a4a28 0%,#1a2a18 70%)` },
};
const defTheme = { bg: darkBg, floor: '' };

function SnowGround({ roomW, roomH, roomId }: { roomW: number; roomH: number; roomId: string }) {
  const pw = roomW * TILE_SIZE;
  const ph = roomH * TILE_SIZE;
  const isInterior = ['grillbys','inn','shop','library','skelebros'].includes(roomId);
  if (isInterior) return <div className="absolute pointer-events-none" style={{
    left: TILE_SIZE, top: TILE_SIZE, width: pw - 2*TILE_SIZE, height: ph - 2*TILE_SIZE,
    background: roomId === 'grillbys' ? 'radial-gradient(ellipse at 50% 30%,rgba(255,180,80,0.06) 0%,transparent 60%)'
      : roomId === 'library' ? 'radial-gradient(ellipse at 50% 60%,rgba(200,180,140,0.04) 0%,transparent 60%)'
      : 'radial-gradient(ellipse at 50% 50%,rgba(200,210,230,0.04) 0%,transparent 60%)',
  }} />;
  if (roomId === 'snow_gate') return <div className="absolute pointer-events-none" style={{
    left: 3*TILE_SIZE, top: TILE_SIZE, width: 7*TILE_SIZE, height: ph - 2*TILE_SIZE,
    background: 'linear-gradient(180deg,rgba(200,210,230,0.06) 0%,rgba(220,225,240,0.1) 50%,rgba(200,210,230,0.06) 100%)',
  }} />;
  if (roomId === 'snow_town' || roomId === 'papyrus_arena') return <div className="absolute pointer-events-none" style={{
    left: TILE_SIZE, top: 5*TILE_SIZE, width: pw - 2*TILE_SIZE, height: 5*TILE_SIZE,
    background: 'linear-gradient(180deg,rgba(220,225,240,0.15) 0%,rgba(235,240,248,0.25) 50%,rgba(220,225,240,0.15) 100%)',
  }} />;
  if (roomW > roomH * 1.5) return <div className="absolute pointer-events-none" style={{
    left: 0, top: TILE_SIZE*2, width: pw, height: (roomH-4)*TILE_SIZE,
    background: 'linear-gradient(180deg,rgba(200,210,230,0.04) 0%,rgba(220,225,240,0.09) 40%,rgba(220,225,240,0.09) 60%,rgba(200,210,230,0.04) 100%)',
  }} />;
  return <div className="absolute pointer-events-none" style={{
    left: TILE_SIZE, top: TILE_SIZE, width: pw - 2*TILE_SIZE, height: ph - 2*TILE_SIZE,
    background: 'radial-gradient(ellipse at 50% 50%,rgba(220,225,240,0.08) 0%,transparent 80%)',
  }} />;
}

// ── Unique NPC sprites ──
function NpcSprite({ npcName, s }: { npcName?: string; s: number }) {
  const vb = "0 0 32 32";
  const se: React.CSSProperties = { shapeRendering: 'crispEdges' };
  switch (npcName) {
    case 'sans':
    case 'sans_watch':
      // Sans: short, round skull, blue hoodie, black shorts, pink slippers
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="2" width="12" height="10" fill="#eee"/>
        <rect x="11" y="3" width="10" height="8" fill="#fff"/>
        <rect x="12" y="5" width="4" height="3" fill="#111"/>
        <rect x="18" y="5" width="4" height="3" fill="#111"/>
        <rect x="13" y="6" width="2" height="1" fill="#fff" opacity="0.8"/>
        <rect x="19" y="6" width="2" height="1" fill="#fff" opacity="0.8"/>
        <rect x="14" y="9" width="4" height="1" fill="#bbb"/>
        <rect x="8" y="12" width="16" height="10" fill="#4466aa"/>
        <rect x="9" y="13" width="14" height="8" fill="#5577bb"/>
        <rect x="9" y="12" width="14" height="2" fill="#eee"/>
        <rect x="6" y="14" width="4" height="6" fill="#4466aa"/>
        <rect x="22" y="14" width="4" height="6" fill="#4466aa"/>
        <rect x="10" y="22" width="5" height="4" fill="#222"/>
        <rect x="17" y="22" width="5" height="4" fill="#222"/>
        <rect x="9" y="26" width="6" height="3" fill="#ff88aa"/>
        <rect x="17" y="26" width="6" height="3" fill="#ff88aa"/>
        <ellipse cx="16" cy="30" rx="8" ry="2" fill="#000" opacity="0.15"/>
      </svg>;
    case 'grillby':
      // Grillby: fire elemental, orange/yellow flame body, glasses, bartender vest
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="0" width="12" height="6" fill="#ff8800"/>
        <rect x="11" y="1" width="10" height="4" fill="#ffaa22"/>
        <rect x="12" y="0" width="8" height="3" fill="#ffcc44"/>
        <rect x="14" y="2" width="4" height="1" fill="#ffee66"/>
        <rect x="10" y="6" width="12" height="6" fill="#ff6600"/>
        <rect x="11" y="7" width="10" height="4" fill="#ff8800"/>
        <rect x="11" y="7" width="4" height="2" fill="#fff" opacity="0.6"/>
        <rect x="17" y="7" width="4" height="2" fill="#fff" opacity="0.6"/>
        <rect x="12" y="8" width="2" height="1" fill="#222"/>
        <rect x="18" y="8" width="2" height="1" fill="#222"/>
        <rect x="8" y="12" width="16" height="12" fill="#333"/>
        <rect x="9" y="13" width="14" height="10" fill="#444"/>
        <rect x="12" y="13" width="8" height="2" fill="#eee"/>
        <rect x="14" y="15" width="4" height="6" fill="#555"/>
        <rect x="6" y="14" width="4" height="6" fill="#ff6600"/>
        <rect x="22" y="14" width="4" height="6" fill="#ff6600"/>
        <rect x="10" y="24" width="5" height="5" fill="#333"/>
        <rect x="17" y="24" width="5" height="5" fill="#333"/>
        <ellipse cx="16" cy="30" rx="8" ry="2" fill="#000" opacity="0.15"/>
      </svg>;
    case 'papyrus_home':
      // Papyrus: tall skeleton, red scarf, "COOL DUDE" armor
      return <svg width={s} height={s} viewBox="0 0 32 36" style={se}>
        <rect x="11" y="0" width="10" height="8" fill="#eee"/>
        <rect x="12" y="1" width="8" height="6" fill="#fff"/>
        <rect x="13" y="2" width="3" height="3" fill="#111"/>
        <rect x="18" y="2" width="3" height="3" fill="#111"/>
        <rect x="13" y="6" width="6" height="1" fill="#bbb"/>
        <rect x="10" y="8" width="12" height="3" fill="#dd3333"/>
        <rect x="7" y="9" width="4" height="5" fill="#dd3333"/>
        <rect x="10" y="11" width="12" height="10" fill="#eee"/>
        <rect x="11" y="12" width="10" height="8" fill="#fff"/>
        <rect x="13" y="13" width="6" height="3" fill="#ddd"/>
        <rect x="6" y="13" width="4" height="2" fill="#eee"/>
        <rect x="22" y="13" width="4" height="2" fill="#eee"/>
        <rect x="5" y="15" width="3" height="5" fill="#ddd"/>
        <rect x="24" y="15" width="3" height="5" fill="#ddd"/>
        <rect x="12" y="21" width="4" height="6" fill="#eee"/>
        <rect x="18" y="21" width="4" height="6" fill="#eee"/>
        <rect x="11" y="27" width="5" height="4" fill="#dd3333"/>
        <rect x="17" y="27" width="5" height="4" fill="#dd3333"/>
      </svg>;
    case 'innkeeper':
      // Bunny innkeeper: rabbit ears, pink, apron
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="11" y="0" width="4" height="5" fill="#f0c0d0"/>
        <rect x="17" y="0" width="4" height="5" fill="#f0c0d0"/>
        <rect x="10" y="4" width="12" height="9" fill="#f0c0d0"/>
        <rect x="12" y="7" width="3" height="2" fill="#111"/>
        <rect x="17" y="7" width="3" height="2" fill="#111"/>
        <rect x="14" y="10" width="4" height="1" fill="#d090a0"/>
        <rect x="8" y="13" width="16" height="10" fill="#fff"/>
        <rect x="10" y="14" width="12" height="8" fill="#eee"/>
        <rect x="12" y="14" width="8" height="3" fill="#88aadd"/>
        <rect x="6" y="15" width="4" height="5" fill="#f0c0d0"/>
        <rect x="22" y="15" width="4" height="5" fill="#f0c0d0"/>
        <rect x="10" y="23" width="5" height="5" fill="#8866aa"/>
        <rect x="17" y="23" width="5" height="5" fill="#8866aa"/>
        <ellipse cx="16" cy="30" rx="8" ry="2" fill="#000" opacity="0.12"/>
      </svg>;
    case 'shopkeeper':
      // Bear shopkeeper: brown fur, yellow scarf, round
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="9" y="2" width="14" height="12" fill="#8B6540"/>
        <rect x="10" y="3" width="12" height="10" fill="#A07850"/>
        <rect x="9" y="2" width="4" height="3" fill="#8B6540"/>
        <rect x="19" y="2" width="4" height="3" fill="#8B6540"/>
        <rect x="12" y="6" width="3" height="2" fill="#222"/>
        <rect x="17" y="6" width="3" height="2" fill="#222"/>
        <rect x="14" y="9" width="4" height="2" fill="#6a4a2a"/>
        <rect x="8" y="14" width="16" height="10" fill="#ddcc44"/>
        <rect x="10" y="15" width="12" height="8" fill="#ccbb33"/>
        <rect x="6" y="16" width="4" height="5" fill="#8B6540"/>
        <rect x="22" y="16" width="4" height="5" fill="#8B6540"/>
        <rect x="10" y="24" width="5" height="5" fill="#6a4a2a"/>
        <rect x="17" y="24" width="5" height="5" fill="#6a4a2a"/>
        <ellipse cx="16" cy="30" rx="8" ry="2" fill="#000" opacity="0.12"/>
      </svg>;
    case 'librarian':
      // Librarian: turtle-like, green, glasses, bowtie
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="3" width="12" height="10" fill="#4a8844"/>
        <rect x="11" y="4" width="10" height="8" fill="#5a9955"/>
        <rect x="11" y="5" width="4" height="3" fill="#fff" opacity="0.5"/>
        <rect x="17" y="5" width="4" height="3" fill="#fff" opacity="0.5"/>
        <rect x="12" y="6" width="2" height="2" fill="#222"/>
        <rect x="18" y="6" width="2" height="2" fill="#222"/>
        <rect x="14" y="9" width="4" height="1" fill="#3a6a33"/>
        <rect x="14" y="12" width="4" height="2" fill="#cc3333"/>
        <rect x="8" y="14" width="16" height="10" fill="#4a7744"/>
        <rect x="10" y="15" width="12" height="8" fill="#5a8855"/>
        <rect x="6" y="16" width="4" height="5" fill="#4a8844"/>
        <rect x="22" y="16" width="4" height="5" fill="#4a8844"/>
        <rect x="10" y="24" width="5" height="5" fill="#3a6a33"/>
        <rect x="17" y="24" width="5" height="5" fill="#3a6a33"/>
        <ellipse cx="16" cy="30" rx="8" ry="2" fill="#000" opacity="0.12"/>
      </svg>;
    case 'bunny':
      // Town bunny: white rabbit, blue dress
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="12" y="0" width="3" height="5" fill="#eee"/>
        <rect x="17" y="0" width="3" height="5" fill="#eee"/>
        <rect x="10" y="4" width="12" height="9" fill="#eee"/>
        <rect x="12" y="7" width="3" height="2" fill="#c44"/>
        <rect x="17" y="7" width="3" height="2" fill="#c44"/>
        <rect x="14" y="10" width="4" height="1" fill="#ccc"/>
        <rect x="8" y="13" width="16" height="10" fill="#5588cc"/>
        <rect x="10" y="14" width="12" height="8" fill="#6699dd"/>
        <rect x="6" y="15" width="4" height="5" fill="#eee"/>
        <rect x="22" y="15" width="4" height="5" fill="#eee"/>
        <rect x="10" y="23" width="5" height="5" fill="#5588cc"/>
        <rect x="17" y="23" width="5" height="5" fill="#5588cc"/>
        <ellipse cx="16" cy="30" rx="8" ry="2" fill="#000" opacity="0.12"/>
      </svg>;
    case 'bear':
      // Town bear: big brown, green vest
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="8" y="2" width="16" height="12" fill="#7a5530"/>
        <rect x="9" y="3" width="14" height="10" fill="#8a6540"/>
        <rect x="8" y="2" width="4" height="4" fill="#7a5530"/>
        <rect x="20" y="2" width="4" height="4" fill="#7a5530"/>
        <rect x="11" y="6" width="3" height="3" fill="#222"/>
        <rect x="18" y="6" width="3" height="3" fill="#222"/>
        <rect x="14" y="10" width="4" height="2" fill="#5a3a1a"/>
        <rect x="7" y="14" width="18" height="10" fill="#448844"/>
        <rect x="9" y="15" width="14" height="8" fill="#559955"/>
        <rect x="5" y="16" width="4" height="6" fill="#7a5530"/>
        <rect x="23" y="16" width="4" height="6" fill="#7a5530"/>
        <rect x="9" y="24" width="6" height="5" fill="#5a3a1a"/>
        <rect x="17" y="24" width="6" height="5" fill="#5a3a1a"/>
        <ellipse cx="16" cy="30" rx="9" ry="2" fill="#000" opacity="0.12"/>
      </svg>;
    case 'kid':
      // Monster Kid: yellow lizard, no arms, striped shirt
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="3" width="12" height="10" fill="#ddaa44"/>
        <rect x="11" y="4" width="10" height="8" fill="#eebb55"/>
        <rect x="8" y="2" width="4" height="3" fill="#ddaa44"/>
        <rect x="20" y="2" width="4" height="3" fill="#ddaa44"/>
        <rect x="12" y="6" width="3" height="2" fill="#222"/>
        <rect x="17" y="6" width="3" height="2" fill="#222"/>
        <rect x="14" y="9" width="4" height="2" fill="#cc9933"/>
        <rect x="10" y="13" width="12" height="8" fill="#ddaa44"/>
        <rect x="10" y="14" width="12" height="2" fill="#eebb55"/>
        <rect x="10" y="18" width="12" height="2" fill="#eebb55"/>
        <rect x="10" y="21" width="5" height="6" fill="#ddaa44"/>
        <rect x="17" y="21" width="5" height="6" fill="#ddaa44"/>
        <rect x="14" y="26" width="4" height="3" fill="#cc9933"/>
        <ellipse cx="16" cy="30" rx="7" ry="2" fill="#000" opacity="0.12"/>
      </svg>;
    case 'temmie_shop':
      // Temmie shopkeeper with lemonade stand
      return <svg width={s} height={s} viewBox={vb} style={se}>
        {/* Stand/counter */}
        <rect x="2" y="16" width="28" height="12" fill="#8b6914"/>
        <rect x="3" y="17" width="26" height="10" fill="#9b7924"/>
        <rect x="4" y="16" width="24" height="2" fill="#ab8934"/>
        {/* "TEM SHOP" text on stand */}
        <rect x="6" y="20" width="20" height="4" fill="#7a5a0a"/>
        <rect x="8" y="21" width="16" height="2" fill="#6a4a08" opacity="0.6"/>
        {/* Temmie behind counter */}
        <rect x="10" y="4" width="4" height="5" fill="#222"/><rect x="18" y="4" width="4" height="5" fill="#222"/>
        <rect x="11" y="5" width="2" height="3" fill="#eee"/><rect x="19" y="5" width="2" height="3" fill="#eee"/>
        <rect x="10" y="8" width="12" height="8" fill="#eee"/><rect x="11" y="9" width="10" height="6" fill="#fff"/>
        <rect x="12" y="10" width="3" height="2" fill="#111"/><rect x="17" y="10" width="3" height="2" fill="#111"/>
        <rect x="13" y="11" width="1" height="1" fill="#fff"/><rect x="18" y="11" width="1" height="1" fill="#fff"/>
        <rect x="14" y="13" width="4" height="1" fill="#eee"/>
      </svg>;
    case 'temmie':
      // Temmie: small white cat-dog, big ears, vibrating
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="8" y="0" width="5" height="6" fill="#222"/><rect x="19" y="0" width="5" height="6" fill="#222"/>
        <rect x="9" y="1" width="3" height="4" fill="#eee"/><rect x="20" y="1" width="3" height="4" fill="#eee"/>
        <rect x="9" y="5" width="14" height="10" fill="#eee"/><rect x="10" y="6" width="12" height="8" fill="#fff"/>
        <rect x="11" y="8" width="3" height="3" fill="#111"/><rect x="18" y="8" width="3" height="3" fill="#111"/>
        <rect x="12" y="9" width="1" height="1" fill="#fff"/><rect x="19" y="9" width="1" height="1" fill="#fff"/>
        <rect x="14" y="11" width="4" height="2" fill="#eee"/>
        <rect x="10" y="15" width="12" height="8" fill="#4488dd"/><rect x="11" y="16" width="10" height="6" fill="#5599ee"/>
        <rect x="11" y="23" width="4" height="4" fill="#eee"/><rect x="17" y="23" width="4" height="4" fill="#eee"/>
      </svg>;
    case 'toriel_intro':
    case 'toriel_home':
      // Toriel: goat mom, purple robe, horns
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="2" width="12" height="10" fill="#eeddcc"/><rect x="8" y="0" width="4" height="4" fill="#eeddcc"/><rect x="20" y="0" width="4" height="4" fill="#eeddcc"/>
        <rect x="12" y="6" width="3" height="3" fill="#442244"/><rect x="17" y="6" width="3" height="3" fill="#442244"/>
        <rect x="13" y="7" width="1" height="1" fill="#fff"/><rect x="18" y="7" width="1" height="1" fill="#fff"/>
        <rect x="14" y="10" width="4" height="1" fill="#ccaa88"/>
        <rect x="8" y="12" width="16" height="12" fill="#6a3a8a"/><rect x="10" y="13" width="12" height="10" fill="#7a4a9a"/>
        <rect x="6" y="14" width="4" height="6" fill="#eeddcc"/><rect x="22" y="14" width="4" height="6" fill="#eeddcc"/>
        <rect x="10" y="24" width="5" height="5" fill="#6a3a8a"/><rect x="17" y="24" width="5" height="5" fill="#6a3a8a"/>
      </svg>;
    case 'froggit_npc':
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="9" y="8" width="14" height="12" fill="#448844"/><rect x="10" y="9" width="12" height="10" fill="#55aa55"/>
        <rect x="12" y="11" width="3" height="3" fill="#fff"/><rect x="17" y="11" width="3" height="3" fill="#fff"/>
        <rect x="13" y="12" width="1" height="1" fill="#224"/><rect x="18" y="12" width="1" height="1" fill="#224"/>
        <rect x="10" y="20" width="5" height="5" fill="#448844"/><rect x="17" y="20" width="5" height="5" fill="#448844"/>
        <rect x="7" y="6" width="4" height="4" fill="#448844"/><rect x="21" y="6" width="4" height="4" fill="#448844"/>
      </svg>;
    case 'spider':
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="12" y="6" width="8" height="8" fill="#333"/><rect x="13" y="7" width="6" height="6" fill="#444"/>
        <rect x="14" y="8" width="2" height="2" fill="#f44"/><rect x="18" y="8" width="2" height="2" fill="#f44"/>
        <rect x="6" y="8" width="6" height="2" fill="#333"/><rect x="20" y="8" width="6" height="2" fill="#333"/>
        <rect x="4" y="12" width="6" height="2" fill="#333"/><rect x="22" y="12" width="6" height="2" fill="#333"/>
        <rect x="8" y="14" width="6" height="2" fill="#333"/><rect x="18" y="14" width="6" height="2" fill="#333"/>
        <rect x="12" y="14" width="8" height="10" fill="#333"/><rect x="13" y="15" width="6" height="8" fill="#444"/>
        <rect x="10" y="24" width="5" height="4" fill="#333"/><rect x="17" y="24" width="5" height="4" fill="#333"/>
      </svg>;
    case 'bob':
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="2" width="12" height="10" fill="#e8c888"/>
        <rect x="10" y="2" width="12" height="4" fill="#554433"/>
        <rect x="12" y="6" width="3" height="2" fill="#222"/><rect x="17" y="6" width="3" height="2" fill="#222"/>
        <rect x="14" y="9" width="4" height="1" fill="#cc9966"/>
        <rect x="8" y="12" width="16" height="10" fill="#888"/>
        <rect x="9" y="13" width="14" height="8" fill="#999"/>
        <rect x="10" y="22" width="5" height="5" fill="#555"/>
        <rect x="17" y="22" width="5" height="5" fill="#555"/>
      </svg>;
    default:
      return <svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="2" width="12" height="8" fill="#e8c888"/>
        <rect x="10" y="2" width="12" height="3" fill="#8a5a2a"/>
        <rect x="12" y="6" width="3" height="2" fill="#1a1a2e"/>
        <rect x="17" y="6" width="3" height="2" fill="#1a1a2e"/>
        <rect x="8" y="12" width="16" height="10" fill="#884488"/>
        <rect x="8" y="12" width="16" height="3" fill="#cc4444"/>
        <rect x="10" y="22" width="5" height="5" fill="#444"/>
        <rect x="17" y="22" width="5" height="5" fill="#444"/>
        <ellipse cx="16" cy="30" rx="8" ry="2" fill="#000" opacity="0.12"/>
      </svg>;
  }
}

// ── Object sprites ──
function Obj({ type, x, y, opened, tile, roomId }: { type: string; x: number; y: number; opened?: boolean; tile?: Tile; roomId?: string }) {
  const s = TILE_SIZE;
  const px = x * s;
  const py = y * s;
  const base: React.CSSProperties = { position: 'absolute', left: px, top: py, width: s, height: s, imageRendering: 'pixelated' };
  const vb = "0 0 32 32";
  const se: React.CSSProperties = { shapeRendering: 'crispEdges' };

  switch (type) {
    case 'wall_ruins':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect width="32" height="32" fill="#2a1040"/>
        <rect x="0" y="0" width="16" height="8" fill="#321248"/><rect x="16" y="0" width="16" height="8" fill="#2e1044"/>
        <rect x="8" y="8" width="16" height="8" fill="#321248"/><rect x="0" y="8" width="8" height="8" fill="#2e1044"/>
        <rect x="0" y="16" width="16" height="8" fill="#2e1044"/><rect x="16" y="16" width="16" height="8" fill="#321248"/>
        <rect x="8" y="24" width="16" height="8" fill="#2e1044"/><rect x="0" y="24" width="8" height="8" fill="#321248"/>
        <rect x="0" y="7" width="32" height="1" fill="#1a0830" opacity=".5"/>
        <rect x="0" y="15" width="32" height="1" fill="#1a0830" opacity=".5"/>
        <rect x="0" y="23" width="32" height="1" fill="#1a0830" opacity=".5"/>
        <rect x="15" y="0" width="1" height="8" fill="#1a0830" opacity=".4"/>
        <rect x="7" y="8" width="1" height="8" fill="#1a0830" opacity=".4"/>
        <rect x="23" y="16" width="1" height="8" fill="#1a0830" opacity=".4"/>
      </svg></div>;
    case 'leaves':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="4" y="18" width="8" height="6" fill="#884422" opacity=".7"/>
        <rect x="14" y="16" width="10" height="6" fill="#996633" opacity=".6"/>
        <rect x="8" y="22" width="12" height="6" fill="#774411" opacity=".7"/>
        <rect x="2" y="24" width="8" height="5" fill="#886633" opacity=".5"/>
        <rect x="18" y="22" width="8" height="6" fill="#885522" opacity=".6"/>
        <rect x="10" y="14" width="6" height="4" fill="#aa7744" opacity=".4"/>
      </svg></div>;
    case 'button':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="8" y="10" width="16" height="12" fill="#555"/>
        <rect x="10" y="12" width="12" height="8" fill="#888"/>
        <rect x="12" y="14" width="8" height="4" fill="#aaa"/>
        <rect x="8" y="8" width="16" height="4" fill="#666"/>
      </svg></div>;
    case 'wall': {
      // Interior rooms get wooden walls, waterfall gets cave walls, ruins get purple bricks, others get trees
      const isInteriorWood = ['grillbys','inn','shop','library','skelebros','toriel_home','toriel_yourroom'].includes(roomId||'');
      const isRuins = roomId?.startsWith('ruins_') || roomId?.startsWith('toriel_') || false;
      const isWaterfall = roomId?.startsWith('wf_') || false;
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        {isRuins ? (<>
          {/* Purple brick wall for ruins */}
          <rect width="32" height="32" fill="#2a1040"/>
          <rect x="0" y="0" width="16" height="8" fill="#321248"/><rect x="16" y="0" width="16" height="8" fill="#2e1044"/>
          <rect x="8" y="8" width="16" height="8" fill="#321248"/><rect x="0" y="8" width="8" height="8" fill="#2e1044"/>
          <rect x="0" y="16" width="16" height="8" fill="#2e1044"/><rect x="16" y="16" width="16" height="8" fill="#321248"/>
          <rect x="8" y="24" width="16" height="8" fill="#2e1044"/><rect x="0" y="24" width="8" height="8" fill="#321248"/>
          <rect x="0" y="7" width="32" height="1" fill="#1a0830" opacity=".5"/>
          <rect x="0" y="15" width="32" height="1" fill="#1a0830" opacity=".5"/>
          <rect x="0" y="23" width="32" height="1" fill="#1a0830" opacity=".5"/>
        </>) : isWaterfall ? (<>
          {/* Waterfall cave wall - some have crystals, others plain navy */}
          <rect width="32" height="32" fill="#0a1530"/>
          <rect x="0" y="0" width="32" height="14" fill="#142850"/>
          <rect x="0" y="14" width="32" height="18" fill="#0e1f40"/>
          {/* Only some walls get crystals based on position */}
          {(x + y) % 3 === 0 && <>
            <polygon points="8,14 12,4 16,14" fill={((x+y)%5===0)?'#aa4488':'#4a88cc'}/>
            <polygon points="9,14 12,7 15,14" fill={((x+y)%5===0)?'#cc66aa':'#6aaadd'} opacity="0.6"/>
          </>}
          {(x + y) % 3 === 1 && <>
            <polygon points="20,28 24,16 28,28" fill={((x+y)%7===0)?'#aa4488':'#4a88cc'}/>
            <polygon points="21,28 24,20 27,28" fill={((x+y)%7===0)?'#cc66aa':'#6aaadd'} opacity="0.6"/>
          </>}
          {/* Rock texture */}
          <rect x="0" y="14" width="32" height="1" fill="#1a3870" opacity="0.6"/>
          <rect x="0" y="22" width="32" height="1" fill="#1a3870" opacity="0.4"/>
          {/* Sparkle highlights */}
          <rect x="10" y="6" width="1" height="1" fill="#cce0ff"/>
          <rect x="22" y="4" width="1" height="1" fill="#cce0ff"/>
          <rect x="5" y="20" width="1" height="1" fill="#cce0ff"/>
          <rect x="28" y="20" width="1" height="1" fill="#cce0ff"/>
        </>) : isInteriorWood ? (<>
          {/* Wooden wall - dark log cabin style */}
          <rect width="32" height="32" fill="#3a2a1a"/>
          <rect x="0" y="2" width="32" height="6" fill="#5a3a22"/>
          <rect x="0" y="9" width="32" height="6" fill="#4a3020"/>
          <rect x="0" y="16" width="32" height="6" fill="#5a3a22"/>
          <rect x="0" y="23" width="32" height="6" fill="#4a3020"/>
          {/* Wood grain lines */}
          <rect x="4" y="3" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="10" y="3" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="18" y="3" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="24" y="3" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="6" y="10" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="14" y="10" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="22" y="10" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="4" y="17" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="12" y="17" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="20" y="17" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="26" y="17" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="8" y="24" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="16" y="24" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          <rect x="24" y="24" width="1" height="4" fill="#3a2a18" opacity="0.6"/>
          {/* Knots */}
          <rect x="14" y="4" width="2" height="2" fill="#2a1810" opacity="0.5"/>
          <rect x="8" y="18" width="2" height="2" fill="#2a1810" opacity="0.5"/>
          {/* Snow on top edge */}
          <rect x="0" y="0" width="32" height="2" fill="#d8e0ec"/>
          <rect x="0" y="0" width="32" height="1" fill="#f0f4f8"/>
        </>) : (<>
          <rect width="32" height="32" fill="#0a1a0a"/>
          <rect x="4" y="0" width="24" height="18" fill="#0f2f0f"/>
          <rect x="8" y="0" width="16" height="14" fill="#143814"/>
          <rect x="2" y="6" width="28" height="14" fill="#0f2f0f"/>
          <rect x="6" y="4" width="20" height="8" fill="#1a4a1a"/>
          <rect x="4" y="0" width="24" height="3" fill="#c8d8e8"/>
          <rect x="8" y="0" width="16" height="2" fill="#e0e8f0"/>
          <rect x="0" y="5" width="5" height="2" fill="#b0c0d0"/>
          <rect x="27" y="5" width="5" height="2" fill="#b0c0d0"/>
          <rect x="12" y="22" width="8" height="10" fill="#3a2010"/>
          <rect x="14" y="24" width="4" height="8" fill="#4a2a14"/>
        </>)}
      </svg></div>;
    }
    case 'door':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect width="32" height="32" fill={darkBg} opacity="0.5"/>
        <rect x="8" y="10" width="16" height="2" fill="rgba(200,210,230,0.06)"/>
      </svg></div>;
    case 'sign':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="14" y="14" width="4" height="16" fill="#5a3a1a"/>
        <rect x="4" y="4" width="24" height="12" fill="#7a5a2a"/>
        <rect x="6" y="6" width="20" height="8" fill="#8a6a34"/>
        <rect x="4" y="2" width="24" height="4" fill="#c8d8e8"/>
        <rect x="8" y="8" width="16" height="2" fill="#4a3018"/>
        <rect x="8" y="12" width="12" height="2" fill="#4a3018"/>
      </svg></div>;
    case 'torch':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="14" y="8" width="4" height="22" fill="#555"/>
        <rect x="10" y="4" width="12" height="6" fill="#777"/>
        <rect x="12" y="5" width="8" height="4" fill="#ffdd66"/>
        <rect x="13" y="6" width="6" height="2" fill="#ffe888"/>
        <rect x="10" y="2" width="12" height="4" fill="#c8d8e8"/>
        <rect x="14" y="30" width="4" height="2" fill="#444"/>
      </svg></div>;
    case 'pillar':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="8" width="12" height="24" fill="#3a2010"/>
        <rect x="12" y="10" width="8" height="22" fill="#4a2a14"/>
        <rect x="2" y="0" width="28" height="12" fill="#143814"/>
        <rect x="6" y="0" width="20" height="8" fill="#1a4a1a"/>
        <rect x="2" y="0" width="28" height="2" fill="#c8d8e8"/>
        <rect x="6" y="0" width="20" height="1" fill="#e0e8f0"/>
      </svg></div>;
    case 'grass':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="4" y="16" width="24" height="12" fill="#1a3a1a"/>
        <rect x="8" y="12" width="16" height="8" fill="#1e4020"/>
        <rect x="6" y="10" width="20" height="4" fill="#c8d8e8"/>
        <rect x="8" y="10" width="16" height="2" fill="#e0e8f0"/>
      </svg></div>;
    case 'water':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect width="32" height="32" fill="#2a3a5a"/>
        <rect x="4" y="8" width="12" height="2" fill="#5a6a8a" opacity="0.4"/>
        <rect x="16" y="20" width="10" height="2" fill="#5a6a8a" opacity="0.3"/>
        <rect x="20" y="6" width="6" height="2" fill="#8aa0c0" opacity="0.3"/>
      </svg></div>;
    case 'save':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="14" y="4" width="4" height="4" fill="#ffdd44"/>
        <rect x="10" y="8" width="12" height="4" fill="#ffdd44"/>
        <rect x="6" y="12" width="20" height="4" fill="#ffdd44"/>
        <rect x="10" y="16" width="12" height="4" fill="#ffdd44"/>
        <rect x="8" y="20" width="6" height="4" fill="#ffdd44"/>
        <rect x="18" y="20" width="6" height="4" fill="#ffdd44"/>
        <rect x="14" y="10" width="4" height="6" fill="#ffee88"/>
      </svg></div>;
    case 'chest':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="4" y="12" width="24" height="16" fill={opened ? '#5a3a1a' : '#7a5a2a'}/>
        <rect x="4" y="8" width="24" height="8" fill={opened ? '#6a4a24' : '#8a6a34'}/>
        <rect x="14" y="14" width="4" height="4" fill="#cc9944"/>
        <rect x="4" y="6" width="24" height="4" fill="#c8d8e8"/>
        {opened && <rect x="14" y="4" width="4" height="4" fill="#ffee88" opacity="0.5"/>}
      </svg></div>;

    // ── Interior furniture ──
    case 'bookshelf':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="2" y="2" width="28" height="28" fill="#5a3a1a"/>
        <rect x="3" y="3" width="26" height="26" fill="#6a4a24"/>
        <rect x="4" y="4" width="11" height="5" fill="#884433"/>
        <rect x="17" y="4" width="11" height="5" fill="#aa6644"/>
        <rect x="4" y="10" width="11" height="5" fill="#aa6644"/>
        <rect x="17" y="10" width="11" height="5" fill="#884433"/>
        <rect x="4" y="16" width="11" height="5" fill="#667744"/>
        <rect x="17" y="16" width="11" height="5" fill="#886644"/>
        <rect x="4" y="22" width="11" height="5" fill="#886644"/>
        <rect x="17" y="22" width="11" height="5" fill="#667744"/>
        <rect x="2" y="9" width="28" height="1" fill="#4a2a10"/>
        <rect x="2" y="15" width="28" height="1" fill="#4a2a10"/>
        <rect x="2" y="21" width="28" height="1" fill="#4a2a10"/>
      </svg></div>;
    case 'counter':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="0" y="8" width="32" height="20" fill="#6a4a24"/>
        <rect x="1" y="9" width="30" height="18" fill="#7a5a34"/>
        <rect x="0" y="6" width="32" height="4" fill="#8a6a44"/>
        <rect x="2" y="7" width="28" height="2" fill="#9a7a54" opacity="0.5"/>
        <rect x="4" y="14" width="24" height="2" fill="#5a3a1a" opacity="0.3"/>
        <rect x="4" y="22" width="24" height="2" fill="#5a3a1a" opacity="0.3"/>
      </svg></div>;
    case 'table':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="4" y="10" width="24" height="4" fill="#7a5a34"/>
        <rect x="5" y="11" width="22" height="2" fill="#8a6a44"/>
        <rect x="6" y="14" width="4" height="14" fill="#5a3a1a"/>
        <rect x="22" y="14" width="4" height="14" fill="#5a3a1a"/>
        <rect x="7" y="14" width="2" height="14" fill="#6a4a24" opacity="0.5"/>
        <rect x="23" y="14" width="2" height="14" fill="#6a4a24" opacity="0.5"/>
      </svg></div>;
    case 'bed':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="2" y="8" width="28" height="20" fill="#5a3a1a"/>
        <rect x="3" y="10" width="26" height="16" fill="#eee"/>
        <rect x="4" y="11" width="24" height="14" fill="#ddd"/>
        <rect x="4" y="11" width="24" height="6" fill="#8888cc"/>
        <rect x="5" y="12" width="22" height="4" fill="#9999dd"/>
        <rect x="2" y="6" width="28" height="4" fill="#6a4a24"/>
        <rect x="3" y="7" width="26" height="2" fill="#7a5a34"/>
        <rect x="12" y="8" width="8" height="4" fill="#fff" opacity="0.5"/>
      </svg></div>;
    case 'fireplace':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="2" y="4" width="28" height="24" fill="#555"/>
        <rect x="4" y="6" width="24" height="20" fill="#333"/>
        <rect x="6" y="10" width="20" height="14" fill="#1a0a00"/>
        <rect x="10" y="14" width="12" height="8" fill="#cc4400"/>
        <rect x="12" y="12" width="8" height="6" fill="#ff6600"/>
        <rect x="14" y="10" width="4" height="4" fill="#ff9900"/>
        <rect x="15" y="9" width="2" height="3" fill="#ffcc00"/>
        <rect x="2" y="2" width="28" height="4" fill="#777"/>
        <rect x="4" y="3" width="24" height="2" fill="#888"/>
      </svg></div>;
    case 'rug':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="2" y="8" width="28" height="16" fill="#883344"/>
        <rect x="4" y="10" width="24" height="12" fill="#994455"/>
        <rect x="6" y="12" width="20" height="8" fill="#883344"/>
        <rect x="10" y="14" width="12" height="4" fill="#aa5566" opacity="0.5"/>
      </svg></div>;
    case 'tv':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="4" y="4" width="24" height="18" fill="#222"/>
        <rect x="5" y="5" width="22" height="16" fill="#333"/>
        <rect x="6" y="6" width="20" height="14" fill="#334466"/>
        <rect x="8" y="8" width="16" height="10" fill="#445577" opacity="0.5"/>
        <rect x="12" y="22" width="8" height="4" fill="#222"/>
        <rect x="8" y="26" width="16" height="3" fill="#333"/>
        <rect x="14" y="10" width="4" height="2" fill="#88aacc" opacity="0.4"/>
      </svg></div>;
    case 'couch':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="0" y="8" width="32" height="18" fill="#664422"/>
        <rect x="2" y="10" width="28" height="14" fill="#775533"/>
        <rect x="4" y="6" width="24" height="6" fill="#886644"/>
        <rect x="6" y="7" width="20" height="4" fill="#997755" opacity="0.5"/>
        <rect x="0" y="6" width="4" height="20" fill="#664422"/>
        <rect x="28" y="6" width="4" height="20" fill="#664422"/>
        <rect x="4" y="12" width="24" height="8" fill="#886644"/>
        <rect x="6" y="13" width="20" height="6" fill="#997755"/>
      </svg></div>;
    case 'sink':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="4" y="8" width="24" height="20" fill="#888"/>
        <rect x="6" y="10" width="20" height="16" fill="#999"/>
        <rect x="8" y="12" width="16" height="12" fill="#aabbcc"/>
        <rect x="10" y="14" width="12" height="8" fill="#88aacc"/>
        <rect x="14" y="6" width="4" height="6" fill="#aaa"/>
        <rect x="15" y="4" width="2" height="4" fill="#bbb"/>
        <rect x="14" y="16" width="4" height="2" fill="#6688aa" opacity="0.5"/>
      </svg></div>;

    // ── Waterfall tile types ──
    case 'crystal': {
      // Alternate pink and blue crystals based on position
      const isPink = ((x + y) % 3 === 0);
      const cBase = isPink ? '#aa4488' : '#4a78aa';
      const cMid = isPink ? '#cc66aa' : '#6a99cc';
      const cHi = isPink ? '#ee88cc' : '#88bbee';
      const cSpark = isPink ? '#ffccee' : '#cce0ff';
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="10" y="24" width="12" height="6" fill="#142040"/>
        <polygon points="16,4 10,22 22,22" fill={cBase}/>
        <polygon points="16,7 12,22 20,22" fill={cMid}/>
        <polygon points="16,4 14,18 18,18" fill={cHi} opacity="0.5"/>
        <rect x="15" y="9" width="1" height="2" fill={cSpark} opacity="0.8"/>
      </svg></div>;
    }
    case 'lilypad':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect width="32" height="32" fill="#1a3870" opacity="0.6"/>
        <ellipse cx="16" cy="18" rx="14" ry="8" fill="#2a8844"/>
        <ellipse cx="16" cy="18" rx="12" ry="6" fill="#3a9955"/>
        <path d="M16 18 L 4 14 A 12 6 0 0 1 16 12 Z" fill="#4aaa66"/>
        <circle cx="22" cy="14" r="2" fill="#ffffff" opacity="0.9"/>
        <circle cx="22" cy="14" r="1" fill="#ffaaaa"/>
      </svg></div>;
    case 'flower':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect x="14" y="18" width="2" height="14" fill="#2a6a3a"/>
        <rect x="15" y="14" width="2" height="4" fill="#2a6a3a" transform="rotate(30 16 16)"/>
        {/* Blue flower petals */}
        <rect x="14" y="8" width="2" height="3" fill="#5588dd"/>
        <rect x="18" y="8" width="2" height="3" fill="#5588dd"/>
        <rect x="12" y="10" width="2" height="2" fill="#5588dd"/>
        <rect x="20" y="10" width="2" height="2" fill="#5588dd"/>
        <rect x="16" y="7" width="2" height="2" fill="#88aaee"/>
        <rect x="14" y="10" width="6" height="3" fill="#6699dd"/>
        <rect x="15" y="11" width="4" height="2" fill="#ffdd44"/>
      </svg></div>;
    case 'fall':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect width="32" height="32" fill="#88ccee" opacity="0.7"/>
        <rect x="10" y="0" width="4" height="32" fill="#aaeeff" opacity="0.5"/>
        <rect x="18" y="0" width="3" height="32" fill="#aaeeff" opacity="0.5"/>
        <rect x="24" y="0" width="2" height="32" fill="#aaeeff" opacity="0.4"/>
      </svg></div>;
    case 'door_locked':
      return <div style={base}><svg width={s} height={s} viewBox={vb} style={se}>
        <rect width="32" height="32" fill="#0a0a18" opacity="0.6"/>
        <rect x="4" y="4" width="24" height="26" fill="#3a2a4c" stroke="#888" strokeWidth="1"/>
        <rect x="6" y="6" width="20" height="22" fill="#2a1a3c"/>
        <rect x="8" y="10" width="6" height="8" rx="1" fill="#1a0a2c" stroke="#555" strokeWidth="0.5"/>
        <rect x="18" y="10" width="6" height="8" rx="1" fill="#1a0a2c" stroke="#555" strokeWidth="0.5"/>
        {/* Big lock */}
        <rect x="13" y="20" width="6" height="6" fill="#c8a050" stroke="#886622" strokeWidth="0.5"/>
        <rect x="14" y="21" width="4" height="4" fill="#aa8830"/>
        <path d="M14 20 L 14 17 A 2 2 0 0 1 18 17 L 18 20" stroke="#886622" strokeWidth="1.5" fill="none"/>
        <circle cx="16" cy="23" r="1" fill="#332200"/>
      </svg></div>;

    case 'npc':
      return <div style={base}><NpcSprite npcName={tile?.npcName} s={s} /></div>;
    case 'monster': {
      const mt = tile?.monsterType || '';
      const isBoss = mt === 'papyrus' || mt === 'onionsan';
      return <div style={{...base, animation: isBoss ? 'pulse-black 1s ease-in-out infinite' : 'pulse-white 1s ease-in-out infinite'}}><svg width={s} height={s} viewBox="0 0 24 24" style={se}>
        {mt === 'snowdrake' && <>
          <rect x="8" y="4" width="8" height="10" fill="#88bbee"/>
          <rect x="5" y="7" width="5" height="6" fill="#aaddff"/><rect x="14" y="7" width="5" height="6" fill="#aaddff"/>
          <rect x="9" y="8" width="3" height="3" fill="#224"/><rect x="14" y="8" width="3" height="3" fill="#224"/>
          <rect x="10" y="9" width="1" height="1" fill="#fff"/><rect x="15" y="9" width="1" height="1" fill="#fff"/>
          <rect x="10" y="12" width="4" height="2" fill="#ffaa44"/>
          <rect x="9" y="16" width="3" height="4" fill="#88bbee"/><rect x="14" y="16" width="3" height="4" fill="#88bbee"/>
        </>}
        {mt === 'icecap' && <>
          <rect x="9" y="2" width="6" height="4" fill="#aaccee"/><rect x="8" y="6" width="8" height="3" fill="#88aadd"/>
          <rect x="7" y="8" width="10" height="10" fill="#eee"/><rect x="8" y="9" width="8" height="8" fill="#fff"/>
          <rect x="9" y="11" width="3" height="2" fill="#224"/><rect x="14" y="11" width="3" height="2" fill="#224"/>
          <rect x="10" y="14" width="4" height="2" fill="#999"/>
          <rect x="8" y="18" width="4" height="3" fill="#ddd"/><rect x="12" y="18" width="4" height="3" fill="#ddd"/>
        </>}
        {mt === 'chilldrake' && <>
          <rect x="7" y="3" width="10" height="12" fill="#556688"/>
          <rect x="10" y="1" width="4" height="3" fill="#667799"/><rect x="15" y="2" width="3" height="2" fill="#8899bb"/>
          <rect x="4" y="6" width="5" height="6" fill="#667799"/><rect x="15" y="6" width="5" height="6" fill="#667799"/>
          <rect x="8" y="6" width="3" height="3" fill="#ff4444"/><rect x="14" y="6" width="3" height="3" fill="#ff4444"/>
          <rect x="8" y="15" width="4" height="5" fill="#445566"/><rect x="13" y="15" width="4" height="5" fill="#445566"/>
        </>}
        {mt === 'papyrus' && <>
          <rect x="8" y="1" width="8" height="7" fill="#fff"/>
          <rect x="9" y="3" width="2" height="2" fill="#111"/><rect x="14" y="3" width="2" height="2" fill="#111"/>
          <rect x="10" y="6" width="4" height="1" fill="#ccc"/>
          <rect x="7" y="8" width="10" height="3" fill="#dd3333"/>
          <rect x="8" y="11" width="8" height="6" fill="#eee"/>
          <rect x="9" y="17" width="3" height="4" fill="#eee"/><rect x="13" y="17" width="3" height="4" fill="#eee"/>
          <rect x="8" y="20" width="4" height="2" fill="#dd3333"/><rect x="13" y="20" width="4" height="2" fill="#dd3333"/>
        </>}
        {mt === 'woshua' && <>
          <rect x="7" y="4" width="10" height="12" fill="#44aa66"/>
          <rect x="8" y="5" width="8" height="10" fill="#55bb77"/>
          <rect x="9" y="7" width="3" height="3" fill="#fff"/><rect x="14" y="7" width="3" height="3" fill="#fff"/>
          <rect x="10" y="8" width="1" height="1" fill="#112"/><rect x="15" y="8" width="1" height="1" fill="#112"/>
          <rect x="10" y="1" width="4" height="4" fill="#44aa66"/><rect x="11" y="0" width="2" height="2" fill="#88ddff"/>
          <rect x="9" y="16" width="3" height="4" fill="#338855"/><rect x="14" y="16" width="3" height="4" fill="#338855"/>
          <rect x="10" y="18" width="1" height="3" fill="#88ddff"/><rect x="15" y="18" width="1" height="3" fill="#88ddff"/>
        </>}
        {mt === 'shyren' && <>
          <rect x="8" y="2" width="8" height="3" fill="#6688aa"/>
          <rect x="7" y="3" width="3" height="5" fill="#7799bb"/><rect x="14" y="3" width="3" height="5" fill="#7799bb"/>
          <rect x="8" y="4" width="8" height="6" fill="#dde0ee"/>
          <rect x="10" y="6" width="2" height="1" fill="#334"/><rect x="14" y="6" width="2" height="1" fill="#334"/>
          <rect x="9" y="7" width="2" height="1" fill="#ffaaaa" opacity=".5"/><rect x="15" y="7" width="2" height="1" fill="#ffaaaa" opacity=".5"/>
          <rect x="8" y="10" width="8" height="4" fill="#7799bb"/>
          <rect x="6" y="14" width="5" height="5" fill="#7799bb"/><rect x="13" y="14" width="5" height="5" fill="#7799bb"/>
          <rect x="18" y="3" width="2" height="4" fill="#ffdd44"/>
        </>}
        {mt === 'onionsan' && <>
          {/* Tentacles extending out */}
          <rect x="1" y="14" width="4" height="2" fill="#ccddbb"/><rect x="0" y="16" width="3" height="2" fill="#bbccaa"/>
          <rect x="19" y="14" width="4" height="2" fill="#ccddbb"/><rect x="21" y="16" width="3" height="2" fill="#bbccaa"/>
          <rect x="2" y="18" width="3" height="2" fill="#aabb99"/><rect x="19" y="18" width="3" height="2" fill="#aabb99"/>
          <rect x="3" y="20" width="4" height="2" fill="#99aa88"/><rect x="17" y="20" width="4" height="2" fill="#99aa88"/>
          {/* Body */}
          <rect x="5" y="4" width="14" height="16" fill="#dde0cc"/>
          <rect x="6" y="5" width="12" height="14" fill="#eeefdd"/>
          {/* Eyes */}
          <rect x="8" y="8" width="3" height="4" fill="#224"/><rect x="14" y="8" width="3" height="4" fill="#224"/>
          <rect x="9" y="9" width="1" height="1" fill="#fff"/><rect x="15" y="9" width="1" height="1" fill="#fff"/>
          {/* Tears */}
          <rect x="9" y="12" width="1" height="4" fill="#88ccee"/><rect x="15" y="12" width="1" height="4" fill="#88ccee"/>
          {/* Mouth */}
          <rect x="10" y="14" width="4" height="2" fill="#557744"/>
          {/* Sprout */}
          <rect x="10" y="0" width="2" height="5" fill="#88aa44"/><rect x="13" y="1" width="2" height="4" fill="#88aa44"/>
        </>}
        {mt === 'froggit' && <>
          <rect x="7" y="6" width="10" height="10" fill="#448844"/>
          <rect x="8" y="7" width="8" height="8" fill="#55aa55"/>
          <rect x="9" y="8" width="3" height="3" fill="#fff"/><rect x="14" y="8" width="3" height="3" fill="#fff"/>
          <rect x="10" y="9" width="1" height="1" fill="#222"/><rect x="15" y="9" width="1" height="1" fill="#222"/>
          <rect x="8" y="16" width="4" height="4" fill="#448844"/><rect x="14" y="16" width="4" height="4" fill="#448844"/>
        </>}
        {mt === 'loox' && <>
          <rect x="7" y="5" width="10" height="12" fill="#ddbb88"/>
          <rect x="8" y="6" width="8" height="10" fill="#eecc99"/>
          <rect x="10" y="8" width="4" height="5" fill="#fff"/>
          <rect x="11" y="9" width="2" height="3" fill="#224"/>
          <rect x="8" y="17" width="4" height="4" fill="#ccaa77"/><rect x="14" y="17" width="4" height="4" fill="#ccaa77"/>
        </>}
        {mt === 'vegetoid' && <>
          <rect x="7" y="8" width="10" height="10" fill="#44aa44"/>
          <rect x="8" y="9" width="8" height="8" fill="#55cc55"/>
          <rect x="9" y="4" width="3" height="5" fill="#228822"/><rect x="13" y="5" width="3" height="4" fill="#228822"/>
          <rect x="9" y="11" width="3" height="2" fill="#224"/><rect x="14" y="11" width="3" height="2" fill="#224"/>
          <rect x="11" y="14" width="2" height="2" fill="#338833"/>
        </>}
        {mt === 'toriel_boss' && <>
          <rect x="8" y="2" width="8" height="8" fill="#eeddcc"/>
          <rect x="7" y="0" width="3" height="3" fill="#eeddcc"/><rect x="14" y="0" width="3" height="3" fill="#eeddcc"/>
          <rect x="10" y="5" width="2" height="2" fill="#442"/><rect x="14" y="5" width="2" height="2" fill="#442"/>
          <rect x="7" y="10" width="10" height="10" fill="#6a3a8a"/>
          <rect x="8" y="11" width="8" height="8" fill="#7a4a9a"/>
          <rect x="8" y="20" width="3" height="3" fill="#6a3a8a"/><rect x="14" y="20" width="3" height="3" fill="#6a3a8a"/>
        </>}
        {!['snowdrake','icecap','chilldrake','papyrus','woshua','shyren','onionsan','froggit','loox','vegetoid','toriel_boss'].includes(mt) && <>
          <rect x="6" y="6" width="12" height="12" fill="#888" opacity=".5"/>
          <rect x="8" y="8" width="3" height="3" fill="#fff" opacity=".6"/><rect x="14" y="8" width="3" height="3" fill="#fff" opacity=".6"/>
        </>}
      </svg></div>;
    }
    default: return null;
  }
}

interface Props { room: Room; camX: number; camY: number; vpW: number; vpH: number; flags?: Record<string, boolean>; }

export default function RoomRenderer({ room, camX, camY, vpW, vpH, flags = {} }: Props) {
  const pw = room.width * TILE_SIZE;
  const ph = room.height * TILE_SIZE;
  const theme = THEMES[room.id] || defTheme;

  const objects = useMemo(() => {
    const pad = TILE_SIZE;
    const l = Math.max(0, Math.floor((camX - pad) / TILE_SIZE));
    const r = Math.min(room.width - 1, Math.floor((camX + vpW + pad) / TILE_SIZE));
    const t = Math.max(0, Math.floor((camY - pad) / TILE_SIZE));
    const b = Math.min(room.height - 1, Math.floor((camY + vpH + pad) / TILE_SIZE));
    const out: { type: string; x: number; y: number; opened?: boolean; tile: Tile }[] = [];
    for (let ty = t; ty <= b; ty++)
      for (let tx = l; tx <= r; tx++) {
        const tile = room.tiles[ty][tx];
        if (tile.type !== 'floor') {
          // Skip defeated monsters
          if (tile.type === 'monster' && flags[`m_${room.id}_${tx}_${ty}`]) continue;
          out.push({ type: tile.type, x: tx, y: ty, opened: tile.opened, tile });
        }
      }
    return out;
  }, [room, camX, camY, vpW, vpH]);

  const snowflakes = useMemo(() => {
    const isOutdoor = !['grillbys','inn','shop','library','skelebros'].includes(room.id);
    if (!isOutdoor) return [];
    const flakes: { x: number; y: number; d: number; dur: number; sz: number }[] = [];
    for (let i = 0; i < 25; i++) flakes.push({ x: (i*137+41)%pw, y: (i*97+13)%ph, d: (i*0.7)%5, dur: 3+(i%4), sz: 1+(i%2) });
    return flakes;
  }, [pw, ph, room.id]);

  return (
    <div className="absolute" style={{ width: pw, height: ph, transform: `translate(${-camX}px,${-camY}px)`, willChange: 'transform' }}>
      <div className="absolute inset-0" style={{ backgroundColor: theme.bg, backgroundImage: theme.floor }} />
      <SnowGround roomW={room.width} roomH={room.height} roomId={room.id} />
      {/* Glows */}
      {objects.filter(o => o.type === 'torch' || o.type === 'fireplace').map(o => (
        <div key={`g-${o.x}-${o.y}`} className="absolute pointer-events-none" style={{
          left: o.x*TILE_SIZE - TILE_SIZE*1.5, top: o.y*TILE_SIZE - TILE_SIZE*1.5,
          width: TILE_SIZE*4, height: TILE_SIZE*4,
          background: o.type === 'fireplace'
            ? 'radial-gradient(circle,rgba(255,140,50,0.15) 0%,transparent 55%)'
            : room.id === 'grillbys'
            ? 'radial-gradient(circle,rgba(255,180,80,0.12) 0%,transparent 55%)'
            : 'radial-gradient(circle,rgba(255,230,140,0.1) 0%,transparent 55%)',
        }} />
      ))}
      {objects.filter(o => o.type === 'save').map(o => (
        <div key={`sg-${o.x}-${o.y}`} className="absolute pointer-events-none" style={{
          left: o.x*TILE_SIZE-TILE_SIZE, top: o.y*TILE_SIZE-TILE_SIZE,
          width: TILE_SIZE*3, height: TILE_SIZE*3,
          background: 'radial-gradient(circle,rgba(255,221,68,0.18) 0%,transparent 55%)',
        }} />
      ))}
      {snowflakes.map((f, i) => (
        <div key={`sf-${i}`} className="absolute rounded-full pointer-events-none" style={{
          left: f.x, top: f.y, width: f.sz, height: f.sz,
          backgroundColor: 'rgba(220,230,250,0.3)',
          animation: `snowfall ${f.dur}s linear infinite ${f.d}s`,
        }} />
      ))}
      {objects.map(o => <Obj key={`${o.x}-${o.y}`} type={o.type} x={o.x} y={o.y} opened={o.opened} tile={o.tile} roomId={room.id} />)}
    </div>
  );
}
