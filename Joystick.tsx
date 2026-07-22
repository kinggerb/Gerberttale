import { useRef, useCallback, useEffect, useState } from 'react';

interface JoystickProps {
  /** Called continuously while the joystick is held: dx,dy in [-1,1] */
  onChange: (dx: number, dy: number) => void;
  size?: number;
}

export default function Joystick({ onChange, size = 120 }: JoystickProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const activeRef = useRef(false);
  const knobRef = useRef({ x: 0, y: 0 });

  const radius = size / 2 - 10;

  const updateFromEvent = useCallback((clientX: number, clientY: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > radius) {
      dx = (dx / dist) * radius;
      dy = (dy / dist) * radius;
    }
    knobRef.current = { x: dx, y: dy };
    setKnob({ x: dx, y: dy });
    // Normalize to [-1, 1]
    onChange(dx / radius, dy / radius);
  }, [onChange, radius]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    activeRef.current = true;
    const touch = e.touches[0];
    updateFromEvent(touch.clientX, touch.clientY);
  }, [updateFromEvent]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    if (!activeRef.current) return;
    const touch = e.touches[0];
    updateFromEvent(touch.clientX, touch.clientY);
  }, [updateFromEvent]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    e.preventDefault();
    activeRef.current = false;
    knobRef.current = { x: 0, y: 0 };
    setKnob({ x: 0, y: 0 });
    onChange(0, 0);
  }, [onChange]);

  // Mouse support (for desktop testing)
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    activeRef.current = true;
    updateFromEvent(e.clientX, e.clientY);
  }, [updateFromEvent]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!activeRef.current) return;
      updateFromEvent(e.clientX, e.clientY);
    };
    const handleMouseUp = () => {
      if (!activeRef.current) return;
      activeRef.current = false;
      knobRef.current = { x: 0, y: 0 };
      setKnob({ x: 0, y: 0 });
      onChange(0, 0);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [updateFromEvent, onChange]);

  return (
    <div
      ref={containerRef}
      className="relative rounded-full select-none"
      style={{
        width: size,
        height: size,
        background: 'radial-gradient(circle, rgba(60,50,80,0.6) 0%, rgba(30,20,50,0.8) 100%)',
        border: '2px solid rgba(120,100,160,0.4)',
        boxShadow: 'inset 0 0 20px rgba(0,0,0,0.4), 0 0 10px rgba(100,70,150,0.2)',
        touchAction: 'none',
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
    >
      {/* Cross-hair guides */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-px h-3/5 bg-gray-600/20" />
        <div className="absolute h-px w-3/5 bg-gray-600/20" />
      </div>
      {/* Knob */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 36,
          height: 36,
          left: size / 2 - 18 + knob.x,
          top: size / 2 - 18 + knob.y,
          background: 'radial-gradient(circle at 40% 35%, rgba(160,140,200,0.9), rgba(80,60,120,0.9))',
          border: '2px solid rgba(180,160,220,0.6)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.5), inset 0 1px 2px rgba(255,255,255,0.2)',
          transition: activeRef.current ? 'none' : 'left 0.15s, top 0.15s',
        }}
      />
    </div>
  );
}
