import React, { useMemo } from 'react';

interface FallingFeathersProps {
  enabled: boolean;
  count?: number;
  speedMultiplier?: number;
}

export const FallingFeathers: React.FC<FallingFeathersProps> = ({
  enabled,
  count = 18,
  speedMultiplier = 1
}) => {
  const featherImgUrl = 'https://igx.kr/v/tbc/W/0n';

  const feathers = useMemo(() => {
    return Array.from({ length: count }).map((_, index) => {
      const left = Math.random() * 100; // 0% to 100%
      const duration = (8 + Math.random() * 10) / speedMultiplier; // 8s to 18s
      const delay = Math.random() * 10; // 0s to 10s delay
      const size = 18 + Math.random() * 24; // 18px to 42px
      const opacity = 0.4 + Math.random() * 0.5; // 0.4 to 0.9
      const rotation = Math.random() * 360;

      return {
        id: index,
        left: `${left}%`,
        duration: `${duration}s`,
        delay: `${delay}s`,
        size: `${size}px`,
        opacity,
        rotation: `${rotation}deg`
      };
    });
  }, [count, speedMultiplier]);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {feathers.map((f) => (
        <img
          key={f.id}
          src={featherImgUrl}
          alt="Falling Cupid Feather"
          className="absolute animate-falling-feather select-none filter drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]"
          style={{
            left: f.left,
            width: f.size,
            height: 'auto',
            animationDuration: f.duration,
            animationDelay: f.delay,
            opacity: f.opacity,
            transform: `rotate(${f.rotation})`
          }}
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback to SVG feather if remote image fails
            e.currentTarget.onerror = null;
            e.currentTarget.style.display = 'none';
          }}
        />
      ))}
    </div>
  );
};
