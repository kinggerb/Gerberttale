export type Direction = 'up' | 'down' | 'left' | 'right';

export type TileType = 'floor' | 'wall' | 'wall_ruins' | 'door' | 'door_locked' | 'sign' | 'monster' | 'npc' | 'save' | 'grass' | 'water' | 'lava' | 'stairs_up' | 'stairs_down' | 'chest' | 'pillar' | 'torch' | 'bookshelf' | 'counter' | 'table' | 'bed' | 'fireplace' | 'rug' | 'tv' | 'couch' | 'sink' | 'crystal' | 'lilypad' | 'flower' | 'fall' | 'leaves' | 'button';

/** Pixel-based position in the world */
export interface Position {
  x: number;
  y: number;
}

export interface Tile {
  type: TileType;
  walkable: boolean;
  interactText?: string[];
  doorTo?: string;
  doorSpawn?: Position;
  /** Flag name that must be truthy for this door to be walkable */
  doorRequiresFlag?: string;
  monsterType?: string;
  npcName?: string;
  chestContents?: string;
  opened?: boolean;
}

export interface Room {
  id: string;
  name: string;
  width: number;
  height: number;
  tiles: Tile[][];
  bgColor?: string;
  ambience?: string;
}

export interface Monster {
  name: string;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  exp: number;
  gold: number;
  sprite: string;
  acts: string[];
  flavorTexts: string[];
  mercyThreshold: number;
  mercyProgress: number;
}

export interface Player {
  name: string;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  lv: number;
  exp: number;
  gold: number;
  items: string[];
  weapon: string;
  armor: string;
  baseAtk: number;
  baseDef: number;
}

export interface GameState {
  screen: 'title' | 'overworld' | 'battle' | 'dialogue' | 'inventory' | 'gameover';
  player: Player;
  /** Pixel position of the player in the world */
  position: Position;
  direction: Direction;
  currentRoom: string;
  walkFrame: number;
  isMoving: boolean;
  dialogueLines: string[];
  dialogueIndex: number;
  battleState?: BattleState;
  flags: Record<string, boolean>;
  /** Last save point for respawn */
  lastSaveRoom?: string;
  lastSavePos?: Position;
}

export interface BattleState {
  monster: Monster;
  turn: 'player' | 'monster';
  phase: 'menu' | 'fight' | 'act' | 'item' | 'mercy' | 'enemy_turn' | 'text';
  text: string[];
  textIndex: number;
  playerSoulPos: Position;
  bullets: Bullet[];
  dodgeTimer: number;
  shakeAmount: number;
  actOptions?: string[];
}

export interface Bullet {
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  type: 'normal' | 'homing' | 'wave';
  timer: number;
}
