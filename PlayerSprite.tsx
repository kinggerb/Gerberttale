import { Direction } from './types';

interface PlayerSpriteProps {
  direction: Direction;
  walkFrame: number;
  isMoving: boolean;
  size: number;
  px: number;
  py: number;
  inWater?: boolean;
}

/**
 * Higher-detail Frisk-style pixel character.
 * 32×48 viewBox for more pixel resolution.
 * When inWater, bottom half is clipped and a water overlay is drawn.
 */
export default function PlayerSprite({ direction, walkFrame, isMoving, size, px, py, inWater }: PlayerSpriteProps) {
  const frame = isMoving ? walkFrame % 4 : 0;
  const VW = 32;
  const VH = 48;

  const legL = [0, -3, 0, 3][frame];
  const legR = [0, 3, 0, -3][frame];
  const armL = [0, 2, 0, -2][frame];
  const armR = [0, -2, 0, 2][frame];
  const bob = isMoving && (frame === 1 || frame === 3) ? -1 : 0;

  const flip = direction === 'left';

  // Palette
  const skin = '#FFC56E';
  const skinShade = '#D4A050';
  const hair = '#6B2D00';
  const hairHi = '#8B4513';
  const shirt = '#4169E1';
  const shirtDk = '#2B4BA0';
  const stripe = '#FF69B4';
  const stripeDk = '#D44A90';
  const pants = '#5B3A1A';
  const pantsDk = '#3D2510';
  const shoes = '#6B2D00';
  const shoesDk = '#4A1E00';

  const renderDown = () => (
    <>
      {/* Hair */}
      <rect x="9" y={3+bob} width="14" height="3" fill={hairHi}/>
      <rect x="8" y={5+bob} width="16" height="6" fill={hair}/>
      <rect x="9" y={4+bob} width="14" height="4" fill={hair}/>
      {/* Face */}
      <rect x="8" y={9+bob} width="16" height="8" fill={skin}/>
      <rect x="8" y={9+bob} width="4" height="8" fill={skinShade} opacity="0.3"/>
      {/* Eyes */}
      <rect x="11" y={12+bob} width="3" height="3" fill="#1a1a2e"/>
      <rect x="18" y={12+bob} width="3" height="3" fill="#1a1a2e"/>
      <rect x="12" y={13+bob} width="1" height="1" fill="#fff"/>
      <rect x="19" y={13+bob} width="1" height="1" fill="#fff"/>
      {/* Mouth */}
      <rect x="14" y={15+bob} width="4" height="1" fill={skinShade}/>
      {/* Body */}
      <rect x="7" y={17+bob} width="18" height="10" fill={shirt}/>
      <rect x="7" y={17+bob} width="4" height="10" fill={shirtDk} opacity="0.4"/>
      {/* Stripe */}
      <rect x="7" y={22+bob} width="18" height="3" fill={stripe}/>
      <rect x="7" y={22+bob} width="4" height="3" fill={stripeDk} opacity="0.3"/>
      {/* Arms */}
      <rect x={4+armL} y={19+bob} width="3" height="7" fill={skin}/>
      <rect x={25-armR} y={19+bob} width="3" height="7" fill={skin}/>
      <rect x={4+armL} y={19+bob} width="1" height="7" fill={skinShade} opacity="0.3"/>
      {/* Pants */}
      <rect x={9+legL} y={27+bob} width="6" height="7" fill={pants}/>
      <rect x={17+legR} y={27+bob} width="6" height="7" fill={pants}/>
      <rect x={9+legL} y={27+bob} width="2" height="7" fill={pantsDk} opacity="0.3"/>
      <rect x={17+legR} y={27+bob} width="2" height="7" fill={pantsDk} opacity="0.3"/>
      {/* Shoes */}
      <rect x={9+legL} y={34+bob} width="7" height="4" fill={shoes}/>
      <rect x={16+legR} y={34+bob} width="7" height="4" fill={shoes}/>
      <rect x={9+legL} y={34+bob} width="2" height="4" fill={shoesDk} opacity="0.4"/>
      <rect x={16+legR} y={34+bob} width="2" height="4" fill={shoesDk} opacity="0.4"/>
      {/* Shoe highlights */}
      <rect x={13+legL} y={35+bob} width="2" height="1" fill="#8B4513" opacity="0.5"/>
      <rect x={20+legR} y={35+bob} width="2" height="1" fill="#8B4513" opacity="0.5"/>
    </>
  );

  const renderUp = () => (
    <>
      {/* Hair back */}
      <rect x="8" y={3+bob} width="16" height="14" fill={hair}/>
      <rect x="9" y={3+bob} width="14" height="3" fill={hairHi}/>
      <rect x="10" y={4+bob} width="12" height="2" fill={hairHi} opacity="0.5"/>
      {/* Body */}
      <rect x="7" y={17+bob} width="18" height="10" fill={shirtDk}/>
      <rect x="9" y={17+bob} width="14" height="10" fill={shirt}/>
      <rect x="7" y={22+bob} width="18" height="3" fill={stripeDk}/>
      <rect x="9" y={22+bob} width="14" height="3" fill={stripe}/>
      {/* Arms */}
      <rect x={4+armL} y={19+bob} width="3" height="7" fill={skinShade}/>
      <rect x={25-armR} y={19+bob} width="3" height="7" fill={skinShade}/>
      {/* Pants */}
      <rect x={9+legL} y={27+bob} width="6" height="7" fill={pantsDk}/>
      <rect x={17+legR} y={27+bob} width="6" height="7" fill={pantsDk}/>
      <rect x={10+legL} y={27+bob} width="4" height="7" fill={pants}/>
      <rect x={18+legR} y={27+bob} width="4" height="7" fill={pants}/>
      {/* Shoes */}
      <rect x={9+legL} y={34+bob} width="7" height="4" fill={shoesDk}/>
      <rect x={16+legR} y={34+bob} width="7" height="4" fill={shoesDk}/>
      <rect x={10+legL} y={34+bob} width="5" height="4" fill={shoes}/>
      <rect x={17+legR} y={34+bob} width="5" height="4" fill={shoes}/>
    </>
  );

  const renderSide = () => (
    <>
      {/* Hair */}
      <rect x="10" y={3+bob} width="14" height="3" fill={hairHi}/>
      <rect x="9" y={5+bob} width="15" height="8" fill={hair}/>
      <rect x="10" y={4+bob} width="13" height="5" fill={hair}/>
      {/* Face */}
      <rect x="10" y={10+bob} width="14" height="7" fill={skin}/>
      <rect x="10" y={10+bob} width="3" height="7" fill={skinShade} opacity="0.25"/>
      {/* Eye */}
      <rect x="19" y={12+bob} width="3" height="3" fill="#1a1a2e"/>
      <rect x="20" y={13+bob} width="1" height="1" fill="#fff"/>
      {/* Mouth */}
      <rect x="20" y={15+bob} width="3" height="1" fill={skinShade}/>
      {/* Body */}
      <rect x="9" y={17+bob} width="14" height="10" fill={shirt}/>
      <rect x="9" y={17+bob} width="3" height="10" fill={shirtDk} opacity="0.4"/>
      {/* Stripe */}
      <rect x="9" y={22+bob} width="14" height="3" fill={stripe}/>
      {/* Back arm */}
      <rect x={6+armR} y={19+bob} width="3" height="7" fill={skinShade}/>
      {/* Front arm */}
      <rect x={23-armL} y={19+bob} width="3" height="7" fill={skin}/>
      {/* Pants */}
      <rect x={11+legL} y={27+bob} width="5" height="7" fill={pants}/>
      <rect x={16+legR} y={27+bob} width="5" height="7" fill={pants}/>
      <rect x={11+legL} y={27+bob} width="2" height="7" fill={pantsDk} opacity="0.3"/>
      {/* Shoes */}
      <rect x={10+legL} y={34+bob} width="6" height="4" fill={shoes}/>
      <rect x={16+legR} y={34+bob} width="6" height="4" fill={shoes}/>
      <rect x={10+legL} y={34+bob} width="2" height="4" fill={shoesDk} opacity="0.4"/>
    </>
  );

  return (
    <div className="absolute pointer-events-none" style={{
      left: px - size / 2, top: py - size / 2,
      width: size, height: size, zIndex: 10,
      imageRendering: 'pixelated',
    }}>
      <svg width={size} height={size} viewBox={`0 0 ${VW} ${VH}`}
        style={{ transform: flip ? 'scaleX(-1)' : 'none', imageRendering: 'pixelated', shapeRendering: 'crispEdges' }}
      >
        {/* Clip bottom half when in water */}
        {inWater && <defs><clipPath id="waterClip"><rect x="0" y="0" width={VW} height="30"/></clipPath></defs>}
        <g clipPath={inWater ? 'url(#waterClip)' : undefined}>
          {!inWater && <ellipse cx="16" cy="44" rx="8" ry="2" fill="#000" opacity="0.2"/>}
          {direction === 'down' && renderDown()}
          {direction === 'up' && renderUp()}
          {(direction === 'right' || direction === 'left') && renderSide()}
        </g>
        {/* Water overlay when submerged */}
        {inWater && <>
          <rect x="0" y="28" width={VW} height="20" fill="#2244aa" opacity="0.4"/>
          <rect x="2" y="28" width="8" height="2" fill="#4466cc" opacity="0.3"/>
          <rect x="18" y="30" width="10" height="2" fill="#4466cc" opacity="0.3"/>
          <rect x="6" y="32" width="12" height="1" fill="#6688dd" opacity="0.2"/>
        </>}
      </svg>
    </div>
  );
}
