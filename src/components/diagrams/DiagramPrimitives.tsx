import React from 'react';

export type HighlightPoint = 'fulcrum' | 'effort' | 'load' | null;

interface MarkerProps {
  x: number;
  y: number;
  type: 'fulcrum' | 'effort' | 'load';
  label?: string;
  labelDx?: number;
  labelDy?: number;
  highlighted?: boolean;
  dimmed?: boolean;
}

/**
 * Dual-coded physics point marker (distinct shape + distinct color + text label)
 * ▲ Fulcrum (支点): Amber #D97706
 * ● Effort  (用力点): Azure #0284C7
 * ■ Load    (阻力点): Coral #DC2626
 */
export const PointMarker: React.FC<MarkerProps> = ({
  x,
  y,
  type,
  label,
  labelDx = 0,
  labelDy = -24,
  highlighted = false,
  dimmed = false,
}) => {
  const palette = {
    fulcrum: { fill: '#D97706', bg: '#FFFBEB', stroke: '#B45309', text: label ?? '支点', glyph: '▲' },
    effort: { fill: '#0284C7', bg: '#F0F9FF', stroke: '#0369A1', text: label ?? '用力点', glyph: '●' },
    load: { fill: '#DC2626', bg: '#FEF2F2', stroke: '#B91C1C', text: label ?? '阻力点', glyph: '■' },
  }[type];

  const scale = highlighted ? 1.22 : 1;
  const opacity = dimmed ? 0.35 : 1;
  const lx = x + labelDx;
  const ly = y + labelDy;
  const tagWidth = Math.max(66, palette.text.length * 13 + 26);

  return (
    <g style={{ opacity, transition: 'opacity 180ms ease' }}>
      {/* Connecting leader line if label is offset */}
      {(Math.abs(labelDx) > 12 || Math.abs(labelDy) > 22) && (
        <line
          x1={x}
          y1={y}
          x2={lx}
          y2={ly}
          stroke={palette.fill}
          strokeWidth={1.5}
          strokeDasharray="3 3"
        />
      )}

      {/* Outer highlight halo when focused */}
      {highlighted && (
        <circle cx={x} cy={y} r={18} fill={palette.fill} fillOpacity={0.18} stroke={palette.fill} strokeWidth={1.5} />
      )}

      {/* Distinct geometric marker shape */}
      <g transform={`translate(${x}, ${y}) scale(${scale})`}>
        {type === 'fulcrum' && (
          <polygon
            points="0,-10 10,8 -10,8"
            fill={palette.fill}
            stroke="#FFFFFF"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        )}
        {type === 'effort' && (
          <circle cx={0} cy={0} r={8.5} fill={palette.fill} stroke="#FFFFFF" strokeWidth={2.2} />
        )}
        {type === 'load' && (
          <rect
            x={-8}
            y={-8}
            width={16}
            height={16}
            rx={2.5}
            fill={palette.fill}
            stroke="#FFFFFF"
            strokeWidth={2.2}
          />
        )}
      </g>

      {/* Crisp label tag */}
      <g transform={`translate(${lx - tagWidth / 2}, ${ly - 12})`}>
        <rect
          width={tagWidth}
          height={23}
          rx={5}
          fill={palette.bg}
          stroke={palette.fill}
          strokeWidth={highlighted ? 2 : 1.2}
        />
        <text
          x={tagWidth / 2}
          y={15.5}
          textAnchor="middle"
          fill={palette.stroke}
          fontSize={12}
          fontWeight={700}
        >
          {palette.glyph} {palette.text}
        </text>
      </g>
    </g>
  );
};

interface ForceArrowProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  label?: string;
  labelSide?: 'left' | 'right' | 'top' | 'bottom';
}

export const ForceArrow: React.FC<ForceArrowProps> = ({
  x1,
  y1,
  x2,
  y2,
  color,
  label,
  labelSide = 'right',
}) => {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLen = 10;
  const hx1 = x2 - headLen * Math.cos(angle - Math.PI / 6);
  const hy1 = y2 - headLen * Math.sin(angle - Math.PI / 6);
  const hx2 = x2 - headLen * Math.cos(angle + Math.PI / 6);
  const hy2 = y2 - headLen * Math.sin(angle + Math.PI / 6);

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = labelSide === 'left' ? -10 : labelSide === 'right' ? 10 : 0;
  const dy = labelSide === 'top' ? -10 : labelSide === 'bottom' ? 16 : 4;
  const anchor = labelSide === 'left' ? 'end' : labelSide === 'right' ? 'start' : 'middle';

  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={3.2} strokeLinecap="round" />
      <polygon points={`${x2},${y2} ${hx1},${hy1} ${hx2},${hy2}`} fill={color} />
      {label && (
        <text x={mx + dx} y={my + dy} textAnchor={anchor} fill={color} fontSize={12} fontWeight={700}>
          {label}
        </text>
      )}
    </g>
  );
};

interface ArmBraceProps {
  x1: number;
  x2: number;
  y: number;
  color: string;
  label: string;
  below?: boolean;
}

export const ArmBrace: React.FC<ArmBraceProps> = ({ x1, x2, y, color, label, below = true }) => {
  const midX = (x1 + x2) / 2;
  const tickDir = below ? -6 : 6;
  const textY = below ? y + 16 : y - 8;

  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth={2} strokeDasharray="4 3" />
      <line x1={x1} y1={y + tickDir} x2={x1} y2={y - tickDir / 2} stroke={color} strokeWidth={2} />
      <line x1={x2} y1={y + tickDir} x2={x2} y2={y - tickDir / 2} stroke={color} strokeWidth={2} />
      <text x={midX} y={textY} textAnchor="middle" fill={color} fontSize={11.5} fontWeight={700}>
        {label}
      </text>
    </g>
  );
};

interface PulleyWheelProps {
  cx: number;
  cy: number;
  r?: number;
  rotationDeg: number;
  kind: 'fixed' | 'movable';
}

export const PulleyWheel: React.FC<PulleyWheelProps> = ({
  cx,
  cy,
  r = 26,
  rotationDeg,
  kind,
}) => {
  const rimColor = kind === 'fixed' ? '#2563EB' : '#059669';
  const rimLight = kind === 'fixed' ? '#DBEAFE' : '#D1FAE5';

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Outer grooved wheel */}
      <circle cx={0} cy={0} r={r} fill={rimLight} stroke={rimColor} strokeWidth={4} />
      <circle cx={0} cy={0} r={r - 6} fill="#FFFFFF" stroke={rimColor} strokeWidth={1.5} />
      {/* Rotating spokes so students clearly see rotation speed & direction */}
      <g transform={`rotate(${rotationDeg})`}>
        <line x1={-(r - 7)} y1={0} x2={r - 7} y2={0} stroke={rimColor} strokeWidth={2.5} strokeLinecap="round" />
        <line x1={0} y1={-(r - 7)} x2={0} y2={r - 7} stroke={rimColor} strokeWidth={2.5} strokeLinecap="round" />
        <circle cx={r - 11} cy={0} r={3} fill="#D97706" />
      </g>
      {/* Axle hub */}
      <circle cx={0} cy={0} r={5.5} fill="#0F172A" stroke="#FFFFFF" strokeWidth={1.5} />
    </g>
  );
};
