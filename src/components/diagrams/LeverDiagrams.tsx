import React from 'react';
import { ArmBrace, ForceArrow, HighlightPoint, PointMarker } from './DiagramPrimitives';

interface LeverDiagramProps {
  toolId: string;
  progress: number; // 0 to 1
  showOverlay: boolean;
  highlightedPoint: HighlightPoint;
}

export const LeverDiagrams: React.FC<LeverDiagramProps> = ({
  toolId,
  progress,
  showOverlay,
  highlightedPoint,
}) => {
  const isHi = (p: 'fulcrum' | 'effort' | 'load') => highlightedPoint === p;
  const isDim = (p: 'fulcrum' | 'effort' | 'load') => highlightedPoint !== null && highlightedPoint !== p;

  switch (toolId) {
    // ==================== 1. 撬棍 ====================
    case 'crowbar': {
      // Pivot at (190, 232); bar rotates clockwise as right end goes down and left lifts rock
      const angle = -16 + progress * 24;
      const rad = (angle * Math.PI) / 180;
      const fx = 190;
      const fy = 232;
      const lx = fx - Math.cos(rad) * 68;
      const ly = fy - Math.sin(rad) * 68;
      const ex = fx + Math.cos(rad) * 240;
      const ey = fy + Math.sin(rad) * 240;
      const rockLift = Math.max(0, (250 - ly) * 0.85);

      return (
        <g>
          {/* Ground */}
          <line x1={30} y1={266} x2={530} y2={266} stroke="#94A3B8" strokeWidth={2.5} />
          <rect x={30} y={266} width={500} height={24} fill="#F1F5F9" />

          {/* Heavy Boulder */}
          <g transform={`translate(0, ${-rockLift})`}>
            <path
              d="M52,265 C44,225 60,180 105,174 C146,168 172,202 166,242 C163,258 148,265 130,265 Z"
              fill="#CBD5E1"
              stroke="#475569"
              strokeWidth={2.5}
            />
            <path d="M76,204 Q102,192 126,208" fill="none" stroke="#94A3B8" strokeWidth={2} />
            <text x={106} y={230} textAnchor="middle" fill="#334155" fontSize={13} fontWeight={700}>
              大石头
            </text>
          </g>

          {/* Small Fulcrum Stone */}
          <polygon points="168,266 190,230 212,266" fill="#F59E0B" fillOpacity={0.35} stroke="#B45309" strokeWidth={2.2} />

          {/* Crowbar */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            <rect x={fx - 76} y={fy - 7} width={332} height={12} rx={5} fill="#475569" stroke="#1E293B" strokeWidth={1.8} />
            {/* Curved crowbar tip */}
            <path d={`M${fx - 74},${fy - 5} L${fx - 92},${fy + 6} L${fx - 72},${fy + 6} Z`} fill="#334155" />
            {/* Rubber grip */}
            <rect x={fx + 195} y={fy - 9} width={62} height={16} rx={6} fill="#0284C7" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey - 56} x2={ex} y2={ey - 12} color="#0284C7" label="向下按压" labelSide="right" />
              <ForceArrow x1={lx} y1={ly + 14} x2={lx} y2={ly - 38} color="#DC2626" label="石头向上被撬起" labelSide="left" />
              <ArmBrace x1={lx} x2={fx} y={295} color="#DC2626" label="短阻力臂 L₂" />
              <ArmBrace x1={fx} x2={ex} y={295} color="#0284C7" label="长用力臂 L₁（省力！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点" labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点" labelDx={-34} labelDy={-44} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点" labelDx={-10} labelDy={34} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 2. 开瓶器 ====================
    case 'bottle-opener': {
      // Fulcrum is at top edge of cap (192, 138). Lifting handle rotates counter-clockwise!
      const angle = 4 - progress * 24;
      const rad = (angle * Math.PI) / 180;
      const fx = 192;
      const fy = 138;
      const lx = fx + Math.cos(rad) * 48;
      const ly = fy + Math.sin(rad) * 48 + 16;
      const ex = fx + Math.cos(rad) * 230;
      const ey = fy + Math.sin(rad) * 230;

      return (
        <g>
          {/* Soda Bottle */}
          <path
            d="M174,160 L174,205 C144,225 140,255 140,305 L268,305 C268,255 264,225 234,205 L234,160 Z"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth={2.5}
          />
          <rect x={148} y={248} width={112} height={42} rx={4} fill="#FFFFFF" stroke="#7DD3FC" strokeWidth={1.5} />
          <text x={204} y={274} textAnchor="middle" fill="#0369A1" fontSize={13} fontWeight={700}>
            汽水瓶
          </text>

          {/* Bottle Cap tilting up slightly as progress increases */}
          <g transform={`rotate(${-progress * 22}, 172, 145)`}>
            <rect x={168} y={139} width={72} height={18} rx={4} fill="#F59E0B" stroke="#B45309" strokeWidth={2} />
            <line x1={176} y1={157} x2={176} y2={147} stroke="#B45309" strokeWidth={1.5} />
            <line x1={190} y1={157} x2={190} y2={147} stroke="#B45309" strokeWidth={1.5} />
            <line x1={204} y1={157} x2={204} y2={147} stroke="#B45309" strokeWidth={1.5} />
            <line x1={218} y1={157} x2={218} y2={147} stroke="#B45309" strokeWidth={1.5} />
            <line x1={232} y1={157} x2={232} y2={147} stroke="#B45309" strokeWidth={1.5} />
          </g>

          {/* Bottle Opener pivoting around (fx, fy) */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            {/* Top rest + hook mouth + long handle */}
            <path
              d={`M${fx - 14},${fy - 8} L${fx + 240},${fy - 10} C${fx + 258},${fy - 10} ${fx + 258},${fy + 16} ${fx + 240},${fy + 16} L${fx + 56},${fy + 14} L${fx + 44},${fy + 22} L${fx + 38},${fy + 12} L${fx + 50},${fy + 4} L${fx - 10},${fy + 4} Z`}
              fill="#64748B"
              stroke="#1E293B"
              strokeWidth={2}
              strokeLinejoin="round"
            />
            {/* Handle grip */}
            <rect x={fx + 135} y={fy - 11} width={115} height={28} rx={12} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
            <circle cx={fx + 232} cy={fy + 3} r={5} fill="#F8FAFC" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey + 54} x2={ex} y2={ey + 16} color="#0284C7" label="手向上提" labelSide="right" />
              <ForceArrow x1={lx} y1={ly + 36} x2={lx} y2={ly + 6} color="#DC2626" label="盖边阻力向下" labelSide="right" />
              <ArmBrace x1={fx} x2={lx} y={76} color="#DC2626" label="短阻力臂 L₂" below={false} />
              <ArmBrace x1={fx} x2={ex} y={50} color="#0284C7" label="长用力臂 L₁（省力！）" below={false} />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(顶在盖上)" labelDx={-55} labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(钩子处)" labelDx={55} labelDy={42} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点" labelDx={0} labelDy={-30} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 3. 羊角锤拔钉子 ====================
    case 'claw-hammer': {
      // Fulcrum where curved hammer head contacts wooden plank (245, 240)
      const angle = progress * 34;
      const fx = 245;
      const fy = 240;
      const nailLift = progress * 34;
      const rad = (angle * Math.PI) / 180;
      // Effort near top of hammer handle
      const ex = fx + Math.sin(rad) * 185 + 32;
      const ey = fy - Math.cos(rad) * 185 + 6;
      const lx = 186;
      const ly = 224 - nailLift;

      return (
        <g>
          {/* Wooden plank */}
          <rect x={45} y={242} width={470} height={46} rx={4} fill="#FDE68A" stroke="#B45309" strokeWidth={2.2} />
          <line x1={65} y1={258} x2={495} y2={258} stroke="#D97706" strokeWidth={1} strokeOpacity={0.4} />
          <line x1={85} y1={272} x2={465} y2={272} stroke="#D97706" strokeWidth={1} strokeOpacity={0.4} />

          {/* Iron nail being pulled up */}
          <g transform={`translate(0, ${-nailLift})`}>
            <rect x={182} y={214} width={8} height={64} fill="#64748B" stroke="#1E293B" strokeWidth={1.6} />
            <rect x={174} y={208} width={24} height={7} rx={2} fill="#475569" stroke="#1E293B" strokeWidth={1.6} />
          </g>

          {/* Claw Hammer rotating clockwise around (fx, fy) */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            {/* Wooden handle */}
            <rect x={238} y={46} width={22} height={186} rx={9} fill="#D97706" stroke="#78350F" strokeWidth={2} />
            <rect x={237} y={46} width={24} height={62} rx={8} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
            {/* Steel hammer head + curved claw */}
            <path
              d="M276,204 L276,232 C266,244 238,244 222,236 C206,228 192,222 178,220 L184,210 C204,210 220,214 236,208 L236,204 Z"
              fill="#64748B"
              stroke="#1E293B"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex - 25} y1={ey - 10} x2={ex + 46} y2={ey + 8} color="#0284C7" label="向右扳动" labelSide="top" />
              <ForceArrow x1={lx - 26} y1={ly + 24} x2={lx - 26} y2={ly - 22} color="#DC2626" label="钉子被拔出" labelSide="left" />
              <ArmBrace x1={lx} x2={fx} y={298} color="#DC2626" label="短阻力臂 L₂" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(锤背)" labelDx={48} labelDy={26} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(钉帽)" labelDx={-58} labelDy={-38} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(长柄)" labelDx={62} labelDy={-20} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 4. 核桃夹 ====================
    case 'nutcracker': {
      const fx = 110;
      const fy = 170;
      const openAngle = 19 - progress * 9; // arms squeeze closer
      const lx = 196;
      const ex = 408;
      const topEy = fy - Math.sin((openAngle * Math.PI) / 180) * (ex - fx);
      const botEy = fy + Math.sin((openAngle * Math.PI) / 180) * (ex - fx);

      return (
        <g>
          {/* Walnut between jaws */}
          <g transform={`translate(${lx}, ${fy}) scale(${1 - progress * 0.08}, ${1 - progress * 0.14})`}>
            <ellipse cx={0} cy={0} rx={30} ry={26} fill="#D97706" stroke="#78350F" strokeWidth={2.5} />
            <path d="M-16,-12 Q0,-4 16,-12 M-18,6 Q0,14 18,6 M0,-25 L0,25" fill="none" stroke="#92400E" strokeWidth={1.8} />
            {progress > 0.72 && (
              <path d="M-12,-22 L4,-4 L-6,12 L10,22" fill="none" stroke="#FEF3C7" strokeWidth={3} strokeLinecap="round" />
            )}
          </g>

          {/* Upper arm */}
          <g transform={`rotate(${-openAngle}, ${fx}, ${fy})`}>
            <rect x={fx - 10} y={fy - 16} width={340} height={18} rx={9} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
            <rect x={fx + 225} y={fy - 18} width={115} height={22} rx={10} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
          </g>

          {/* Lower arm */}
          <g transform={`rotate(${openAngle}, ${fx}, ${fy})`}>
            <rect x={fx - 10} y={fy - 2} width={340} height={18} rx={9} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
            <rect x={fx + 225} y={fy - 4} width={115} height={22} rx={10} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
          </g>

          {/* Front Hinge Pin */}
          <circle cx={fx} cy={fy} r={12} fill="#F59E0B" stroke="#78350F" strokeWidth={2.5} />
          <circle cx={fx} cy={fy} r={4} fill="#FFFFFF" />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={topEy - 46} x2={ex} y2={topEy - 12} color="#0284C7" label="向内捏紧" labelSide="right" />
              <ForceArrow x1={ex} y1={botEy + 46} x2={ex} y2={botEy + 12} color="#0284C7" />
              <ArmBrace x1={fx} x2={lx} y={288} color="#DC2626" label="短阻力臂 L₂" />
              <ArmBrace x1={fx} x2={ex} y={314} color="#0284C7" label="长用力臂 L₁（省力！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(前端轴)" labelDx={-10} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={fy - 28} type="load" label="阻力点(核桃)" labelDx={0} labelDy={-38} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={topEy} type="effort" label="用力点" labelDx={-48} labelDy={-32} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 5. 独轮手推车 ====================
    case 'wheelbarrow': {
      const fx = 148;
      const fy = 240;
      const liftAngle = -progress * 15;
      const rad = (liftAngle * Math.PI) / 180;
      const ex = fx + Math.cos(rad) * 285;
      const ey = fy - 42 + Math.sin(rad) * 285;
      const lx = fx + Math.cos(rad) * 105;
      const ly = fy - 48 + Math.sin(rad) * 105;

      return (
        <g>
          {/* Ground */}
          <line x1={35} y1={276} x2={525} y2={276} stroke="#94A3B8" strokeWidth={2.5} />

          {/* Wheelbarrow body rotating around wheel axle */}
          <g transform={`rotate(${liftAngle}, ${fx}, ${fy})`}>
            {/* Support leg */}
            <path d="M298,214 L322,274 L334,274 L314,212" fill="none" stroke="#475569" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
            {/* Long handle shafts */}
            <line x1={fx} y1={fy} x2={446} y2={192} stroke="#475569" strokeWidth={8} strokeLinecap="round" />
            <line x1={392} y1={202} x2={448} y2={191} stroke="#0284C7" strokeWidth={11} strokeLinecap="round" />
            {/* Cargo tray */}
            <path d="M168,144 L328,144 L304,218 L184,218 Z" fill="#94A3B8" stroke="#334155" strokeWidth={2.5} strokeLinejoin="round" />
            {/* Sand & bricks load */}
            <path d="M178,144 Q248,96 318,144 Z" fill="#F59E0B" fillOpacity={0.75} stroke="#B45309" strokeWidth={2} />
            <rect x={215} y={118} width={34} height={18} rx={2} fill="#DC2626" stroke="#7F1D1D" strokeWidth={1.5} />
            <rect x={252} y={122} width={34} height={18} rx={2} fill="#EF4444" stroke="#7F1D1D" strokeWidth={1.5} />
          </g>

          {/* Front wheel */}
          <circle cx={fx} cy={fy} r={34} fill="#334155" stroke="#0F172A" strokeWidth={3} />
          <circle cx={fx} cy={fy} r={20} fill="#E2E8F0" stroke="#475569" strokeWidth={2} />
          <circle cx={fx} cy={fy} r={6} fill="#D97706" />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey + 38} x2={ex} y2={ey - 28} color="#0284C7" label="向上抬车把" labelSide="right" />
              <ForceArrow x1={lx} y1={ly - 42} x2={lx} y2={ly + 24} color="#DC2626" label="货物重力向下" labelSide="left" />
              <ArmBrace x1={fx} x2={lx} y={295} color="#DC2626" label="短阻力臂 L₂" />
              <ArmBrace x1={fx} x2={ex} y={320} color="#0284C7" label="长用力臂 L₁（省力！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(前轮轴)" labelDx={-58} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(货物)" labelDx={0} labelDy={-54} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(车把)" labelDx={-10} labelDy={-42} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 6. 老虎钳 ====================
    case 'wire-cutters': {
      const fx = 215;
      const fy = 165;
      const openDeg = 20 - progress * 15;
      const lx = 164;
      const ex = 420;

      return (
        <g>
          {/* Steel wire being snipped */}
          <line
            x1={164}
            y1={progress > 0.85 ? 80 : 108}
            x2={164}
            y2={progress > 0.85 ? 154 : 226}
            stroke="#334155"
            strokeWidth={5}
            strokeLinecap="round"
          />
          {progress > 0.85 && (
            <line x1={164} y1={178} x2={164} y2={244} stroke="#334155" strokeWidth={5} strokeLinecap="round" />
          )}

          {/* Top jaw -> bottom handle */}
          <g transform={`rotate(${openDeg}, ${fx}, ${fy})`}>
            <path
              d={`M${fx - 64},${fy - 10} L${fx + 10},${fy - 16} L${fx + 225},${fy + 22} L${fx + 220},${fy + 42} L${fx - 6},${fy + 6} L${fx - 64},${fy + 2} Z`}
              fill="#64748B"
              stroke="#1E293B"
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <path
              d={`M${fx + 64},${fy - 4} L${fx + 232},${fy + 22} C${fx + 244},${fy + 24} ${fx + 240},${fy + 46} ${fx + 226},${fy + 44} L${fx + 58},${fy + 16} Z`}
              fill="#0284C7"
              stroke="#0369A1"
              strokeWidth={1.8}
            />
          </g>

          {/* Bottom jaw -> top handle */}
          <g transform={`rotate(${-openDeg}, ${fx}, ${fy})`}>
            <path
              d={`M${fx - 64},${fy + 10} L${fx + 10},${fy + 16} L${fx + 225},${fy - 22} L${fx + 220},${fy - 42} L${fx - 6},${fy - 6} L${fx - 64},${fy - 2} Z`}
              fill="#94A3B8"
              stroke="#1E293B"
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <path
              d={`M${fx + 64},${fy + 4} L${fx + 232},${fy - 22} C${fx + 244},${fy - 24} ${fx + 240},${fy - 46} ${fx + 226},${fy - 44} L${fx + 58},${fy - 16} Z`}
              fill="#0284C7"
              stroke="#0369A1"
              strokeWidth={1.8}
            />
          </g>

          {/* Center Pivot Rivet */}
          <circle cx={fx} cy={fy} r={11} fill="#F59E0B" stroke="#78350F" strokeWidth={2.5} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={62} x2={ex} y2={106} color="#0284C7" label="长柄向内握" labelSide="right" />
              <ForceArrow x1={ex} y1={268} x2={ex} y2={224} color="#0284C7" />
              <ArmBrace x1={lx} x2={fx} y={292} color="#DC2626" label="短阻力臂 L₂" />
              <ArmBrace x1={fx} x2={ex} y={292} color="#0284C7" label="长用力臂 L₁（短刃长柄更省力！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(铆钉轴)" labelDx={0} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={fy} type="load" label="阻力点(铁丝)" labelDx={-55} labelDy={-48} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={118 + progress * 20} type="effort" label="用力点" labelDx={-48} labelDy={-38} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 7. 指甲钳 ====================
    case 'nail-clipper': {
      const fx = 186;
      const fy = 152;
      const lx = 158;
      const ex = 415;
      const leverAngle = -18 + progress * 16;
      const jawClose = progress * 9;

      return (
        <g>
          {/* Bottom fixed steel blade body */}
          <path
            d="M126,220 L404,228 L404,210 L134,198 L124,186 Z"
            fill="#CBD5E1"
            stroke="#334155"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          {/* Middle upper blade bending down on press */}
          <path
            d={`M404,210 L136,${172 + jawClose} L124,${184 + jawClose} L136,${184 + jawClose} L404,216 Z`}
            fill="#94A3B8"
            stroke="#334155"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Vertical pin holding upper lever */}
          <rect x={181} y={144} width={10} height={82} rx={3} fill="#64748B" stroke="#1E293B" strokeWidth={1.8} />

          {/* Top Effort-Saving Press Handle */}
          <g transform={`rotate(${leverAngle}, ${fx}, ${fy})`}>
            <path
              d={`M${fx - 34},${fy + 16} L${fx},${fy - 4} L${fx + 242},${fy - 10} C${fx + 252},${fy - 10} ${fx + 252},${fy + 6} ${fx + 242},${fy + 6} L${fx + 6},${fy + 8} L${fx - 26},${fy + 22} Z`}
              fill="#0284C7"
              stroke="#0369A1"
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </g>

          {/* Small fingernail tip */}
          <path d="M98,184 Q118,182 126,186" fill="none" stroke="#F43F5E" strokeWidth={4} strokeLinecap="round" />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={52} x2={ex} y2={106 + progress * 38} color="#0284C7" label="拇指向下按" labelSide="right" />
              <ArmBrace x1={lx} x2={fx} y={272} color="#DC2626" label="短阻力臂" />
              <ArmBrace x1={fx} x2={ex} y={272} color="#0284C7" label="长用力臂（压柄是省力杠杆！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(穿销顶)" labelDx={16} labelDy={-52} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={176 + jawClose} type="load" label="阻力点(压刀片)" labelDx={-58} labelDy={-48} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={114 + progress * 38} type="effort" label="用力点" labelDx={-14} labelDy={42} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 8. 订书机 ====================
    case 'stapler': {
      const fx = 424;
      const fy = 224;
      const angle = 18 - progress * 16;
      const lx = 178;
      const ex = 138;

      return (
        <g>
          {/* Base plate */}
          <rect x={112} y={232} width={330} height={24} rx={8} fill="#334155" stroke="#0F172A" strokeWidth={2} />
          {/* Paper stack */}
          <rect x={80} y={222} width={160} height={10} rx={2} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1.6} />

          {/* Upper arm rotating around rear hinge (fx, fy) */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            {/* Staple magazine */}
            <rect x={144} y={200} width={274} height={22} rx={4} fill="#CBD5E1" stroke="#475569" strokeWidth={1.8} />
            {/* Colored top cover */}
            <path
              d="M118,186 C118,170 138,162 170,162 L416,178 C430,180 434,196 434,218 L128,204 Z"
              fill="#0284C7"
              stroke="#0369A1"
              strokeWidth={2}
              strokeLinejoin="round"
            />
            {/* Staple blade slot */}
            <rect x={172} y={214} width={12} height={12} fill="#DC2626" />
          </g>

          {/* Rear pivot pin */}
          <circle cx={fx} cy={fy} r={8} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={52} x2={ex} y2={116 + progress * 44} color="#0284C7" label="手按最前端" labelSide="left" />
              <ArmBrace x1={lx} x2={fx} y={276} color="#DC2626" label="阻力臂 L₂ (轴到出针槽)" />
              <ArmBrace x1={ex} x2={fx} y={306} color="#0284C7" label="用力臂 L₁ (轴到按压最前端，更长！)" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(尾部转轴)" labelDx={12} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={216} type="load" label="阻力点(出针口)" labelDx={38} labelDy={-58} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={136 + progress * 44} type="effort" label="用力点" labelDx={-30} labelDy={-28} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 9. 托盘天平 ====================
    case 'balance-scale': {
      // Progress moves from unbalanced (-12 deg) to perfectly balanced (0 deg) at 0.5 to +10 deg at 1
      const tilt = (progress - 0.5) * 20;
      const fx = 280;
      const fy = 128;
      const armLen = 148;
      const rad = (tilt * Math.PI) / 180;
      const leftX = fx - Math.cos(rad) * armLen;
      const leftY = fy - Math.sin(rad) * armLen;
      const rightX = fx + Math.cos(rad) * armLen;
      const rightY = fy + Math.sin(rad) * armLen;

      return (
        <g>
          {/* Base & Center Pillar */}
          <rect x={198} y={258} width={164} height={22} rx={6} fill="#334155" />
          <rect x={270} y={128} width={20} height={134} rx={4} fill="#64748B" />
          {/* Dial & Pointer */}
          <path d="M254,234 L306,234 L298,214 L262,214 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth={1.5} />
          <line x1={280} y1={216} x2={280} y2={232} stroke="#DC2626" strokeWidth={1.5} />

          {/* Tilting Beam */}
          <g transform={`rotate(${tilt}, ${fx}, ${fy})`}>
            <rect x={fx - armLen - 8} y={fy - 6} width={armLen * 2 + 16} height={12} rx={5} fill="#475569" stroke="#1E293B" strokeWidth={1.8} />
            {/* Center Pointer hanging down */}
            <line x1={fx} y1={fy + 6} x2={fx} y2={fy + 96} stroke="#0F172A" strokeWidth={2.5} />
            <polygon points={`${fx},${fy + 104} ${fx - 4},${fy + 92} ${fx + 4},${fy + 92}`} fill="#0F172A" />
          </g>

          {/* Left Pan (Object) */}
          <g transform={`translate(${leftX}, ${leftY})`}>
            <line x1={0} y1={0} x2={-32} y2={78} stroke="#94A3B8" strokeWidth={2} />
            <line x1={0} y1={0} x2={32} y2={78} stroke="#94A3B8" strokeWidth={2} />
            <path d="M-44,78 Q0,96 44,78 Z" fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
            {/* Apple / Box */}
            <rect x={-20} y={48} width={40} height={30} rx={5} fill="#EF4444" stroke="#991B1B" strokeWidth={1.8} />
            <text x={0} y={68} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>物体</text>
          </g>

          {/* Right Pan (Standard Weights) */}
          <g transform={`translate(${rightX}, ${rightY})`}>
            <line x1={0} y1={0} x2={-32} y2={78} stroke="#94A3B8" strokeWidth={2} />
            <line x1={0} y1={0} x2={32} y2={78} stroke="#94A3B8" strokeWidth={2} />
            <path d="M-44,78 Q0,96 44,78 Z" fill="#CBD5E1" stroke="#475569" strokeWidth={2} />
            {/* Brass Weights */}
            <rect x={-16} y={48} width={32} height={30} rx={3} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
            <rect x={-7} y={41} width={14} height={7} rx={2} fill="#0284C7" />
            <text x={0} y={68} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>砝码</text>
          </g>

          {showOverlay && (
            <g>
              <ArmBrace x1={leftX} x2={fx} y={298} color="#DC2626" label="左臂 = 5 格" />
              <ArmBrace x1={fx} x2={rightX} y={298} color="#0284C7" label="右臂 = 5 格（等臂平衡！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="中心支点" labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={leftX} y={leftY} type="load" label="阻力点(物体)" labelDx={-14} labelDy={-36} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={rightX} y={rightY} type="effort" label="用力点(砝码)" labelDx={14} labelDy={-36} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 10. 跷跷板 ====================
    case 'seesaw': {
      const angle = -15 + progress * 30;
      const fx = 280;
      const fy = 224;
      const armLen = 175;
      const rad = (angle * Math.PI) / 180;
      const lx = fx - Math.cos(rad) * armLen;
      const ly = fy - Math.sin(rad) * armLen;
      const ex = fx + Math.cos(rad) * armLen;
      const ey = fy + Math.sin(rad) * armLen;

      return (
        <g>
          {/* Park ground */}
          <line x1={30} y1={274} x2={530} y2={274} stroke="#94A3B8" strokeWidth={2.5} />
          {/* Center triangle stand */}
          <polygon points="254,274 280,220 306,274" fill="#F59E0B" fillOpacity={0.35} stroke="#B45309" strokeWidth={2.5} />

          {/* Plank & Two Kids */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            <rect x={fx - armLen - 26} y={fy - 8} width={(armLen + 26) * 2} height={16} rx={6} fill="#38BDF8" stroke="#0369A1" strokeWidth={2} />
            {/* Left child seat */}
            <circle cx={fx - armLen} cy={fy - 44} r={16} fill="#FCA5A5" stroke="#B91C1C" strokeWidth={2} />
            <rect x={fx - armLen - 14} y={fy - 28} width={28} height={22} rx={6} fill="#DC2626" />
            {/* Right child seat */}
            <circle cx={fx + armLen} cy={fy - 44} r={16} fill="#93C5FD" stroke="#0369A1" strokeWidth={2} />
            <rect x={fx + armLen - 14} y={fy - 28} width={28} height={22} rx={6} fill="#0284C7" />
          </g>

          {showOverlay && (
            <g>
              <ArmBrace x1={lx} x2={fx} y={298} color="#DC2626" label="左侧力臂（相等）" />
              <ArmBrace x1={fx} x2={ex} y={298} color="#0284C7" label="右侧力臂（相等）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(支架轴)" labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(左座)" labelDx={0} labelDy={-76} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(右座)" labelDx={0} labelDy={-76} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 11. 筷子 ====================
    case 'chopsticks': {
      // Fulcrum at right end (tiger mouth) (455, 165), effort at (345, 165), load at left tip (120, 165)
      const fx = 452;
      const fy = 158;
      const openDeg = 11 - progress * 9;
      const ex = 345;
      const lx = 122;

      return (
        <g>
          {/* Dumpling / Meatball being picked up */}
          <g transform={`translate(${lx - 8}, 182)`}>
            <ellipse cx={0} cy={0} rx={22} ry={17} fill="#FDE68A" stroke="#D97706" strokeWidth={2.2} />
            <path d="M-12,-4 Q0,-12 12,-4" fill="none" stroke="#B45309" strokeWidth={1.6} />
          </g>

          {/* Lower fixed chopstick */}
          <polygon points="118,196 468,184 468,194 118,202" fill="#D97706" stroke="#78350F" strokeWidth={1.8} />

          {/* Upper moving chopstick pivoting around tiger mouth (fx, fy) */}
          <g transform={`rotate(${openDeg}, ${fx}, ${fy})`}>
            <polygon points="118,164 468,150 468,162 118,170" fill="#F59E0B" stroke="#78350F" strokeWidth={1.8} />
          </g>

          {/* Subtle hand grip indicator at back */}
          <ellipse cx={fx + 4} cy={fy + 16} rx={16} ry={28} fill="#FED7AA" fillOpacity={0.55} stroke="#EA580C" strokeWidth={1.5} strokeDasharray="3 3" />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={94} x2={ex} y2={140} color="#0284C7" label="食指中指轻捏" labelSide="top" />
              <ArmBrace x1={ex} x2={fx} y={262} color="#0284C7" label="短用力臂 L₁" />
              <ArmBrace x1={lx} x2={fx} y={292} color="#DC2626" label="长阻力臂 L₂（费力但省距离、超灵活！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(虎口)" labelDx={-6} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={156 - openDeg * 1.4} type="effort" label="用力点(手指)" labelDx={-6} labelDy={-48} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={176} type="load" label="阻力点(夹菜尖)" labelDx={16} labelDy={-48} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 12. 镊子 ====================
    case 'tweezers': {
      const fx = 456;
      const fy = 166;
      const openDeg = 12 - progress * 8;
      const ex = 304;
      const lx = 126;

      return (
        <g>
          {/* Small brass weight being picked up */}
          <g transform={`translate(${lx - 6}, ${fy})`}>
            <rect x={-14} y={-14} width={28} height={28} rx={4} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
            <text x={0} y={5} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>砝码</text>
          </g>

          {/* Upper arm */}
          <g transform={`rotate(${openDeg}, ${fx}, ${fy})`}>
            <path d={`M${fx},${fy - 4} L${lx - 4},${fy - 14} L${lx - 4},${fy - 7} L${fx},${fy + 3} Z`} fill="#94A3B8" stroke="#334155" strokeWidth={1.8} />
          </g>
          {/* Lower arm */}
          <g transform={`rotate(${-openDeg}, ${fx}, ${fy})`}>
            <path d={`M${fx},${fy + 4} L${lx - 4},${fy + 14} L${lx - 4},${fy + 7} L${fx},${fy - 3} Z`} fill="#94A3B8" stroke="#334155" strokeWidth={1.8} />
          </g>
          {/* Welded tail */}
          <circle cx={fx} cy={fy} r={9} fill="#64748B" stroke="#1E293B" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={84} x2={ex} y2={132} color="#0284C7" label="手指中间按压" labelSide="top" />
              <ForceArrow x1={ex} y1={248} x2={ex} y2={200} color="#0284C7" />
              <ArmBrace x1={ex} x2={fx} y={266} color="#0284C7" label="短用力臂 L₁" />
              <ArmBrace x1={lx} x2={fx} y={296} color="#DC2626" label="长阻力臂 L₂（费力但精准！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(尾端)" labelDx={-14} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={fy - 26 + progress * 12} type="effort" label="用力点(中部)" labelDx={0} labelDy={-44} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={fy} type="load" label="阻力点(尖端)" labelDx={10} labelDy={-48} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 13. 钓鱼竿 ====================
    case 'fishing-rod': {
      const fx = 86;
      const fy = 228;
      const liftDeg = -14 - progress * 24;
      const rad = (liftDeg * Math.PI) / 180;
      const ex = fx + Math.cos(rad) * 86;
      const ey = fy + Math.sin(rad) * 86;
      const tipX = fx + Math.cos(rad) * 355;
      const tipY = fy + Math.sin(rad) * 355;
      const fishY = Math.min(272, tipY + 115);

      return (
        <g>
          {/* Lake Water */}
          <rect x={280} y={258} width={250} height={54} rx={8} fill="#E0F2FE" />
          <path d="M280,260 Q310,250 340,260 T400,260 T460,260 T530,260" fill="none" stroke="#38BDF8" strokeWidth={2.5} />

          {/* Fishing Rod */}
          <line x1={fx} y1={fy} x2={tipX} y2={tipY} stroke="#475569" strokeWidth={7} strokeLinecap="round" />
          <line x1={fx} y1={fy} x2={ex + 18} y2={ey - 4} stroke="#0284C7" strokeWidth={10} strokeLinecap="round" />

          {/* Fishing line & Fish */}
          <line x1={tipX} y1={tipY} x2={tipX} y2={fishY} stroke="#64748B" strokeWidth={1.6} strokeDasharray="3 2" />
          <g transform={`translate(${tipX}, ${fishY})`}>
            <ellipse cx={0} cy={0} rx={22} ry={12} fill="#38BDF8" stroke="#0369A1" strokeWidth={2} />
            <polygon points="20,0 32,-10 32,10" fill="#38BDF8" stroke="#0369A1" strokeWidth={2} />
            <circle cx={-10} cy={-3} r={2.5} fill="#0F172A" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey + 36} x2={ex} y2={ey - 22} color="#0284C7" label="前手小幅上抬" labelSide="right" />
              <ForceArrow x1={tipX + 26} y1={tipY + 12} x2={tipX + 26} y2={tipY + 62} color="#DC2626" label="鱼往下拉" labelSide="right" />
              <ArmBrace x1={fx} x2={ex} y={292} color="#0284C7" label="短用力臂" />
              <ArmBrace x1={fx} x2={tipX} y={318} color="#DC2626" label="超长阻力臂（手腕轻抬，竿尖大幅扬起！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(后手)" labelDx={10} labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(前手)" labelDx={16} labelDy={-42} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={tipX} y={tipY} type="load" label="阻力点(竿尖)" labelDx={-24} labelDy={-34} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 14. 扫帚 ====================
    case 'broom': {
      const fx = 280;
      const fy = 58;
      const sweepDeg = -22 + progress * 44;
      const rad = (sweepDeg * Math.PI) / 180;
      const ex = fx + Math.sin(rad) * 76;
      const ey = fy + Math.cos(rad) * 76;
      const lx = fx + Math.sin(rad) * 206;
      const ly = fy + Math.cos(rad) * 206;

      return (
        <g>
          {/* Floor */}
          <line x1={40} y1={278} x2={520} y2={278} stroke="#94A3B8" strokeWidth={2.5} />
          {/* Dust specks */}
          <circle cx={lx - 26} cy={272} r={3.5} fill="#94A3B8" />
          <circle cx={lx + 24} cy={273} r={3} fill="#94A3B8" />
          <circle cx={lx + 8} cy={274} r={2.5} fill="#64748B" />

          {/* Sweeping arc indicator */}
          <path d="M180,268 Q280,286 380,268" fill="none" stroke="#DC2626" strokeWidth={1.8} strokeDasharray="4 4" />

          {/* Broom pivoted at top hand (fx, fy) */}
          <g transform={`rotate(${-sweepDeg}, ${fx}, ${fy})`}>
            <rect x={fx - 5} y={fy - 6} width={10} height={184} rx={5} fill="#D97706" stroke="#78350F" strokeWidth={1.8} />
            {/* Broom head */}
            <path d={`M${fx - 18},${fy + 174} L${fx + 18},${fy + 174} L${fx + 38},${fy + 220} L${fx - 38},${fy + 220} Z`} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
            <line x1={fx - 16} y1={fy + 186} x2={fx - 26} y2={fy + 218} stroke="#B45309" strokeWidth={1.5} />
            <line x1={fx} y1={fy + 186} x2={fx} y2={fy + 218} stroke="#B45309" strokeWidth={1.5} />
            <line x1={fx + 16} y1={fy + 186} x2={fx + 26} y2={fy + 218} stroke="#B45309" strokeWidth={1.5} />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex - 36} y1={ey} x2={ex + 36} y2={ey} color="#0284C7" label="下手左右轻摆" labelSide="right" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(上手扶顶)" labelDx={96} labelDy={4} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(下手)" labelDx={-88} labelDy={-4} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(扫帚头大范围扫地)" labelDx={100} labelDy={16} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 15. 理发剪 / 裁缝剪 ====================
    case 'tailor-scissors': {
      const fx = 344;
      const fy = 166;
      const openDeg = 22 - progress * 18;
      const ex = 442;
      const lx = 152;

      return (
        <g>
          {/* Fabric / paper strip being cut */}
          <rect x={120} y={84} width={60} height={164} rx={4} fill="#FEF3C7" stroke="#F59E0B" strokeWidth={1.8} />
          {progress > 0.6 && (
            <line x1={120} y1={166} x2={180} y2={166} stroke="#DC2626" strokeWidth={2.5} strokeDasharray="4 3" />
          )}

          {/* Blade 1 (long blade left, short handle right) */}
          <g transform={`rotate(${openDeg}, ${fx}, ${fy})`}>
            <polygon points={`${fx - 236},${fy - 2} ${fx + 12},${fy - 11} ${fx + 12},${fy + 4}`} fill="#CBD5E1" stroke="#334155" strokeWidth={1.8} />
            <line x1={fx} y1={fy} x2={fx + 86} y2={fy + 22} stroke="#475569" strokeWidth={7} />
            <ellipse cx={fx + 104} cy={fy + 28} rx={24} ry={14} fill="none" stroke="#0284C7" strokeWidth={6} />
          </g>

          {/* Blade 2 */}
          <g transform={`rotate(${-openDeg}, ${fx}, ${fy})`}>
            <polygon points={`${fx - 236},${fy + 2} ${fx + 12},${fy + 11} ${fx + 12},${fy - 4}`} fill="#94A3B8" stroke="#334155" strokeWidth={1.8} />
            <line x1={fx} y1={fy} x2={fx + 86} y2={fy - 22} stroke="#475569" strokeWidth={7} />
            <ellipse cx={fx + 104} cy={fy - 28} rx={24} ry={14} fill="none" stroke="#0284C7" strokeWidth={6} />
          </g>

          <circle cx={fx} cy={fy} r={8} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={72} x2={ex} y2={116} color="#0284C7" label="短柄合拢" labelSide="right" />
              <ForceArrow x1={ex} y1={260} x2={ex} y2={216} color="#0284C7" />
              <ArmBrace x1={lx} x2={fx} y={292} color="#DC2626" label="长阻力臂 L₂（一剪剪很长！）" />
              <ArmBrace x1={fx} x2={ex} y={292} color="#0284C7" label="短用力臂 L₁" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(螺丝轴)" labelDx={0} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={fy} type="load" label="阻力点(长刃)" labelDx={-14} labelDy={-54} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={132 + progress * 14} type="effort" label="用力点(指环)" labelDx={-4} labelDy={-48} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 16. 食品夹 ====================
    case 'food-tongs': {
      const fx = 462;
      const fy = 166;
      const openDeg = 14 - progress * 8;
      const ex = 312;
      const lx = 132;

      return (
        <g>
          {/* Bread roll */}
          <ellipse cx={lx - 14} cy={fy} rx={26} ry={22} fill="#F59E0B" fillOpacity={0.75} stroke="#B45309" strokeWidth={2} />
          <path d={`M${lx - 26},${fy - 8} Q${lx - 14},${fy - 14} ${lx - 2},${fy - 8}`} fill="none" stroke="#92400E" strokeWidth={2} />

          {/* Upper tong arm */}
          <g transform={`rotate(${openDeg}, ${fx}, ${fy})`}>
            <path d={`M${fx},${fy - 6} L${lx + 24},${fy - 22} L${lx - 8},${fy - 14} L${lx - 4},${fy - 4} L${lx + 24},${fy - 12} L${fx},${fy} Z`} fill="#94A3B8" stroke="#334155" strokeWidth={1.8} />
          </g>
          {/* Lower tong arm */}
          <g transform={`rotate(${-openDeg}, ${fx}, ${fy})`}>
            <path d={`M${fx},${fy + 6} L${lx + 24},${fy + 22} L${lx - 8},${fy + 14} L${lx - 4},${fy + 4} L${lx + 24},${fy + 12} L${fx},${fy} Z`} fill="#94A3B8" stroke="#334155" strokeWidth={1.8} />
          </g>

          {/* Spring U-bend hinge at back */}
          <path d={`M${fx - 6},${fy - 10} C${fx + 18},${fy - 10} ${fx + 18},${fy + 10} ${fx - 6},${fy + 10}`} fill="none" stroke="#475569" strokeWidth={6} strokeLinecap="round" />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={82} x2={ex} y2={128} color="#0284C7" label="手握中部轻按" labelSide="top" />
              <ForceArrow x1={ex} y1={250} x2={ex} y2={204} color="#0284C7" />
              <ArmBrace x1={ex} x2={fx} y={266} color="#0284C7" label="短用力臂 L₁" />
              <ArmBrace x1={lx} x2={fx} y={296} color="#DC2626" label="长阻力臂 L₂（远端张合大、防烫手！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(尾端)" labelDx={-14} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={fy - 34 + progress * 14} type="effort" label="用力点" labelDx={0} labelDy={-40} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={fy} type="load" label="阻力点(夹面包)" labelDx={16} labelDy={-52} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 17. 压水井摇柄 ====================
    case 'water-pump': {
      const fx = 248;
      const fy = 112;
      const angle = -24 + progress * 46;
      const rad = (angle * Math.PI) / 180;
      const lx = fx - Math.cos(rad) * 46;
      const ly = fy - Math.sin(rad) * 46;
      const ex = fx + Math.cos(rad) * 204;
      const ey = fy + Math.sin(rad) * 204;

      return (
        <g>
          {/* Ground & Water Bucket */}
          <line x1={35} y1={288} x2={525} y2={288} stroke="#94A3B8" strokeWidth={2.5} />
          <path d="M98,236 L154,236 L146,288 L106,288 Z" fill="#94A3B8" stroke="#475569" strokeWidth={2} />
          <ellipse cx={126} cy={244} rx={24} ry={5} fill="#38BDF8" />

          {/* Cast Iron Pump Body */}
          <rect x={182} y={130} width={54} height={158} rx={6} fill="#059669" stroke="#065F46" strokeWidth={2.2} />
          {/* Spout */}
          <path d="M182,162 L134,174 L138,190 L182,186 Z" fill="#059669" stroke="#065F46" strokeWidth={2} />
          {/* Flowing water stream when pressing down */}
          {progress > 0.25 && (
            <path
              d={`M136,184 Q124,205 126,244`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth={4 + progress * 4}
              strokeLinecap="round"
            />
          )}

          {/* Fulcrum Bracket */}
          <path d="M236,144 L256,110 L236,110 Z" fill="#065F46" />

          {/* Piston Rod moving UP as handle goes DOWN */}
          <line x1={209} y1={ly} x2={209} y2={152} stroke="#475569" strokeWidth={6} strokeLinecap="round" />

          {/* Long Pump Handle */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            <rect x={fx - 52} y={fy - 6} width={272} height={12} rx={6} fill="#475569" stroke="#1E293B" strokeWidth={2} />
            <rect x={fx + 168} y={fy - 8} width={56} height={16} rx={7} fill="#0284C7" />
          </g>
          <circle cx={fx} cy={fy} r={8} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey - 52} x2={ex} y2={ey - 12} color="#0284C7" label="长柄下压" labelSide="right" />
              <ForceArrow x1={lx} y1={ly + 14} x2={lx} y2={ly - 32} color="#DC2626" label="抽水向上" labelSide="left" />
              <ArmBrace x1={lx} x2={fx} y={306} color="#DC2626" label="短阻力臂" />
              <ArmBrace x1={fx} x2={ex} y={306} color="#0284C7" label="长用力臂（轻松压出井水！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(支架轴)" labelDx={18} labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(活塞杆)" labelDx={-68} labelDy={-38} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点" labelDx={-14} labelDy={36} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 18. 切纸刀 / 铡刀 ====================
    case 'paper-cutter': {
      const fx = 128;
      const fy = 228;
      const angle = -36 + progress * 34;
      const rad = (angle * Math.PI) / 180;
      const lx = 244;
      const ex = fx + Math.cos(rad) * 320;
      const ey = fy + Math.sin(rad) * 320;

      return (
        <g>
          {/* Wooden Cutting Board Base */}
          <rect x={92} y={232} width={348} height={26} rx={5} fill="#FDE68A" stroke="#B45309" strokeWidth={2.2} />
          {/* Thick stack of papers */}
          <rect x={164} y={214} width={166} height={18} rx={2} fill="#FFFFFF" stroke="#64748B" strokeWidth={1.8} />
          <line x1={164} y1={220} x2={330} y2={220} stroke="#CBD5E1" strokeWidth={1.2} />
          <line x1={164} y1={226} x2={330} y2={226} stroke="#CBD5E1" strokeWidth={1.2} />

          {/* Hinged Steel Guillotine Blade */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            <path
              d={`M${fx - 10},${fy - 14} L${fx + 278},${fy - 8} L${fx + 278},${fy + 8} L${fx - 8},${fy + 8} Z`}
              fill="#CBD5E1"
              stroke="#334155"
              strokeWidth={2}
            />
            {/* Handle */}
            <rect x={fx + 270} y={fy - 12} width={86} height={22} rx={10} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
          </g>
          {/* Front Rivet Fulcrum */}
          <circle cx={fx} cy={fy} r={9} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey - 52} x2={ex} y2={ey - 14} color="#0284C7" label="下压长手柄" labelSide="right" />
              <ArmBrace x1={fx} x2={lx} y={278} color="#DC2626" label="阻力臂 L₂ (轴到纸堆)" />
              <ArmBrace x1={fx} x2={ex} y={306} color="#0284C7" label="长用力臂 L₁（一刀切开厚纸！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(前轴)" labelDx={-28} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={216} type="load" label="阻力点(厚纸)" labelDx={0} labelDy={-54} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点" labelDx={-14} labelDy={38} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 19. 园林修枝剪 ====================
    case 'pruning-shears': {
      const fx = 212;
      const fy = 166;
      const openDeg = 22 - progress * 17;
      const lx = 152;
      const ex = 428;

      return (
        <g>
          {/* Thick tree branch being pruned */}
          <path
            d="M150,74 Q158,130 148,256"
            fill="none"
            stroke="#92400E"
            strokeWidth={16}
            strokeLinecap="round"
          />
          {progress > 0.8 && (
            <line x1={134} y1={166} x2={170} y2={166} stroke="#FEF3C7" strokeWidth={4} />
          )}

          {/* Blade & Long Handle 1 */}
          <g transform={`rotate(${openDeg}, ${fx}, ${fy})`}>
            <path d={`M${fx - 76},${fy - 6} Q${fx - 40},${fy - 24} ${fx + 10},${fy - 10} L${fx + 236},${fy + 18} L${fx + 230},${fy + 36} L${fx - 8},${fy + 6} Z`} fill="#94A3B8" stroke="#334155" strokeWidth={2} />
            <rect x={fx + 94} y={fy + 4} width={150} height={20} rx={9} transform={`rotate(7, ${fx + 94}, ${fy + 10})`} fill="#059669" stroke="#065F46" strokeWidth={1.8} />
          </g>

          {/* Blade & Long Handle 2 */}
          <g transform={`rotate(${-openDeg}, ${fx}, ${fy})`}>
            <path d={`M${fx - 76},${fy + 6} Q${fx - 40},${fy + 24} ${fx + 10},${fy + 10} L${fx + 236},${fy - 18} L${fx + 230},${fy - 36} L${fx - 8},${fy - 6} Z`} fill="#CBD5E1" stroke="#334155" strokeWidth={2} />
            <rect x={fx + 94} y={fy - 24} width={150} height={20} rx={9} transform={`rotate(-7, ${fx + 94}, ${fy - 10})`} fill="#059669" stroke="#065F46" strokeWidth={1.8} />
          </g>

          <circle cx={fx} cy={fy} r={10} fill="#F59E0B" stroke="#78350F" strokeWidth={2.5} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={58} x2={ex} y2={106} color="#0284C7" label="合拢长手柄" labelSide="right" />
              <ForceArrow x1={ex} y1={274} x2={ex} y2={226} color="#0284C7" />
              <ArmBrace x1={lx} x2={fx} y={292} color="#DC2626" label="短阻力臂" />
              <ArmBrace x1={fx} x2={ex} y={292} color="#0284C7" label="长用力臂（轻松剪断粗树枝！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(转轴)" labelDx={0} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={fy} type="load" label="阻力点(树枝)" labelDx={-60} labelDy={-48} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={118 + progress * 18} type="effort" label="用力点" labelDx={-48} labelDy={-38} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 20. 脚踏式垃圾桶 ====================
    case 'pedal-bin': {
      const fx = 286;
      const fy = 266;
      const pressDeg = progress * 14;
      const rodLift = progress * 24;
      const lidOpenDeg = progress * 58;
      const ex = 152;
      const lx = 362;

      return (
        <g>
          {/* Floor */}
          <line x1={50} y1={286} x2={510} y2={286} stroke="#94A3B8" strokeWidth={2.5} />

          {/* Cutaway Trash Bin Body */}
          <rect x={200} y={96} width={174} height={184} rx={8} fill="#F1F5F9" stroke="#475569" strokeWidth={2.5} />
          <text x={286} y={182} textAnchor="middle" fill="#94A3B8" fontSize={12} fontWeight={600}>
            桶身透视图
          </text>

          {/* Opening Top Lid pivoted at back right (372, 96) */}
          <g transform={`rotate(${lidOpenDeg}, 372, 96)`}>
            <rect x={196} y={82} width={182} height={14} rx={5} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
          </g>

          {/* Vertical Push Rod at back rising when pedal pressed */}
          <line x1={362} y1={264 - rodLift} x2={362} y2={98 - rodLift} stroke="#DC2626" strokeWidth={5} strokeLinecap="round" />

          {/* Hidden Bottom Lever Bar */}
          <g transform={`rotate(${-pressDeg}, ${fx}, ${fy})`}>
            <line x1={146} y1={fy - 10} x2={366} y2={fy} stroke="#334155" strokeWidth={7} strokeLinecap="round" />
            {/* Foot Pedal Pad */}
            <rect x={128} y={fy - 18} width={44} height={12} rx={5} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
          </g>

          {/* Bottom Fulcrum */}
          <polygon points={`${fx - 10},286 ${fx},${fy} ${fx + 10},286`} fill="#F59E0B" stroke="#B45309" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={194} x2={ex} y2={236 + progress * 14} color="#0284C7" label="脚向下踩" labelSide="left" />
              <ForceArrow x1={386} y1={224} x2={386} y2={172} color="#DC2626" label="顶杆向上推盖" labelSide="right" />
              <ArmBrace x1={ex} x2={fx} y={306} color="#0284C7" label="长用力臂 L₁" />
              <ArmBrace x1={fx} x2={lx} y={306} color="#DC2626" label="短阻力臂 L₂" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(底轴)" labelDx={-6} labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={fy - 12 + progress * 18} type="effort" label="用力点(踏板)" labelDx={-48} labelDy={-38} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={fy - rodLift} type="load" label="阻力点(顶杆)" labelDx={72} labelDy={-22} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 21. 杆秤 ====================
    case 'steelyard': {
      // Fulcrum at lifting loop (178, 128). Watermelon at x=112. Sliding weight moves from 270 to 440; balances at progress=0.72
      const fx = 178;
      const fy = 128;
      const weightX = 250 + progress * 195;
      const balanceX = 390;
      const tilt = ((weightX - balanceX) / 140) * 14;
      const rad = (tilt * Math.PI) / 180;
      const lx = fx - Math.cos(rad) * 66;
      const ly = fy - Math.sin(rad) * 66;
      const ex = fx + Math.cos(rad) * (weightX - fx);
      const ey = fy + Math.sin(rad) * (weightX - fx);

      return (
        <g>
          {/* Lifting string (提纽) */}
          <line x1={fx} y1={42} x2={fx} y2={fy} stroke="#D97706" strokeWidth={3.5} />
          <circle cx={fx} cy={42} r={8} fill="none" stroke="#B45309" strokeWidth={3} />

          {/* Wooden Steelyard Rod */}
          <g transform={`rotate(${tilt}, ${fx}, ${fy})`}>
            <polygon points={`${fx - 76},${fy - 5} ${fx + 296},${fy - 3} ${fx + 296},${fy + 3} ${fx - 76},${fy + 5}`} fill="#D97706" stroke="#78350F" strokeWidth={1.6} />
            {/* Scale notch dots (秤星) */}
            {[40, 80, 120, 160, 200, 240].map((dx) => (
              <circle key={dx} cx={fx + dx} cy={fy} r={2} fill="#FEF3C7" />
            ))}
          </g>

          {/* Heavy Watermelon on short left hook */}
          <line x1={lx} y1={ly} x2={lx} y2={ly + 42} stroke="#475569" strokeWidth={2.5} />
          <g transform={`translate(${lx}, ${ly + 74})`}>
            <circle cx={0} cy={0} r={34} fill="#16A34A" stroke="#14532D" strokeWidth={2.5} />
            <path d="M-12,-32 Q-20,0 -12,32 M12,-32 Q20,0 12,32 M0,-34 L0,34" fill="none" stroke="#14532D" strokeWidth={2} />
            <text x={0} y={5} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={700}>大西瓜</text>
          </g>

          {/* Small Iron Weight (小秤砣) sliding on right */}
          <line x1={ex} y1={ey} x2={ex} y2={ey + 48} stroke="#0284C7" strokeWidth={2.5} />
          <g transform={`translate(${ex}, ${ey + 64})`}>
            <path d="M-14,-14 L14,-14 L18,16 L-18,16 Z" fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            <text x={0} y={6} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontWeight={700}>秤砣</text>
          </g>

          {showOverlay && (
            <g>
              <ArmBrace x1={lx} x2={fx} y={292} color="#DC2626" label="极短阻力臂" />
              <ArmBrace x1={fx} x2={ex} y={292} color="#0284C7" label="超长力臂（小小秤砣压千斤！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(提纽)" labelDx={42} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(西瓜)" labelDx={-14} labelDy={-44} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(秤砣)" labelDx={0} labelDy={-42} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 22. 一字螺丝刀撬罐盖 ====================
    case 'screwdriver-pry': {
      const fx = 216;
      const fy = 166;
      const angle = -22 + progress * 26;
      const rad = (angle * Math.PI) / 180;
      const lx = fx - Math.cos(rad) * 34;
      const ly = fy - Math.sin(rad) * 34;
      const ex = fx + Math.cos(rad) * 204;
      const ey = fy + Math.sin(rad) * 204;

      return (
        <g>
          {/* Paint Can Body */}
          <rect x={86} y={168} width={144} height={116} rx={6} fill="#E2E8F0" stroke="#475569" strokeWidth={2.5} />
          <rect x={98} y={202} width={120} height={46} rx={4} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
          <text x={158} y={230} textAnchor="middle" fill="#334155" fontSize={13} fontWeight={700}>
            铁皮油漆桶
          </text>

          {/* Can Lid popping up on right edge */}
          <g transform={`rotate(${-progress * 18}, 92, 168)`}>
            <rect x={90} y={158} width={136} height={12} rx={3} fill="#94A3B8" stroke="#334155" strokeWidth={2} />
          </g>

          {/* Flathead Screwdriver */}
          <g transform={`rotate(${angle}, ${fx}, ${fy})`}>
            <rect x={fx - 40} y={fy - 4} width={174} height={8} rx={2} fill="#64748B" stroke="#1E293B" strokeWidth={1.6} />
            <rect x={fx + 128} y={fy - 13} width={104} height={26} rx={11} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey - 52} x2={ex} y2={ey - 14} color="#0284C7" label="下压手柄" labelSide="right" />
              <ForceArrow x1={lx} y1={ly + 10} x2={lx} y2={ly - 34} color="#DC2626" label="顶开铁盖" labelSide="left" />
              <ArmBrace x1={lx} x2={fx} y={298} color="#DC2626" label="短阻力臂" />
              <ArmBrace x1={fx} x2={ex} y={298} color="#0284C7" label="长用力臂（轻松撬开！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(桶边)" labelDx={24} labelDy={42} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(盖缝)" labelDx={-58} labelDy={-48} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点" labelDx={-14} labelDy={40} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 23. 扁担挑水 ====================
    case 'shoulder-pole': {
      const fx = 280;
      const fy = 132;
      const tilt = (progress - 0.5) * 14;
      const arm = 166;
      const rad = (tilt * Math.PI) / 180;
      const lx = fx - Math.cos(rad) * arm;
      const ly = fy - Math.sin(rad) * arm;
      const ex = fx + Math.cos(rad) * arm;
      const ey = fy + Math.sin(rad) * arm;

      return (
        <g>
          {/* Person silhouette shoulder support */}
          <circle cx={fx} cy={fy + 42} r={18} fill="#FED7AA" stroke="#C2410C" strokeWidth={2} />
          <path d={`M${fx - 26},${fy + 62} Q${fx},${fy + 52} ${fx + 26},${fy + 62} L${fx + 22},278 L${fx - 22},278 Z`} fill="#94A3B8" stroke="#475569" strokeWidth={2} />

          {/* Bamboo Carrying Pole */}
          <g transform={`rotate(${tilt}, ${fx}, ${fy})`}>
            <rect x={fx - arm - 16} y={fy - 6} width={(arm + 16) * 2} height={12} rx={5} fill="#D97706" stroke="#78350F" strokeWidth={2} />
          </g>

          {/* Left Water Bucket */}
          <g transform={`translate(${lx}, ${ly})`}>
            <line x1={0} y1={0} x2={0} y2={68} stroke="#64748B" strokeWidth={2.5} />
            <path d="M-24,68 L24,68 L18,118 L-18,118 Z" fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            <text x={0} y={98} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>水桶 A</text>
          </g>

          {/* Right Water Bucket */}
          <g transform={`translate(${ex}, ${ey})`}>
            <line x1={0} y1={0} x2={0} y2={68} stroke="#64748B" strokeWidth={2.5} />
            <path d="M-24,68 L24,68 L18,118 L-18,118 Z" fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            <text x={0} y={98} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>水桶 B</text>
          </g>

          {showOverlay && (
            <g>
              <ArmBrace x1={lx} x2={fx} y={298} color="#DC2626" label="前臂 = 5分米" />
              <ArmBrace x1={fx} x2={ex} y={298} color="#0284C7" label="后臂 = 5分米（等臂平衡！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(肩膀正中)" labelDx={0} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(前桶)" labelDx={12} labelDy={-42} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(后桶)" labelDx={-12} labelDy={-42} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 24. 船桨 ====================
    case 'boat-oar': {
      // Top-down view: boat side at x=196, oarlock fulcrum at (196, 170), handle inside boat left, long blade right in water
      const fx = 196;
      const fy = 170;
      const sweepDeg = -22 + progress * 44;
      const rad = (sweepDeg * Math.PI) / 180;
      const ex = fx - Math.cos(rad) * 86;
      const ey = fy - Math.sin(rad) * 86;
      const lx = fx + Math.cos(rad) * 232;
      const ly = fy + Math.sin(rad) * 232;

      return (
        <g>
          {/* Blue Water area */}
          <rect x={196} y={28} width={334} height={284} rx={12} fill="#E0F2FE" />
          <path d="M240,90 Q275,78 310,90 T380,90 T450,90" fill="none" stroke="#7DD3FC" strokeWidth={2} />
          <path d="M260,250 Q295,238 330,250 T400,250 T470,250" fill="none" stroke="#7DD3FC" strokeWidth={2} />

          {/* Wooden Boat Hull on left */}
          <path d="M40,42 L198,42 L198,298 L40,298 Z" fill="#FDE68A" stroke="#B45309" strokeWidth={3} />
          <text x={108} y={278} textAnchor="middle" fill="#92400E" fontSize={12} fontWeight={700}>
            小船船舱
          </text>

          {/* Boat Oar rotating around gunwale oarlock (fx, fy) */}
          <g transform={`rotate(${sweepDeg}, ${fx}, ${fy})`}>
            <rect x={fx - 96} y={fy - 6} width={316} height={12} rx={5} fill="#D97706" stroke="#78350F" strokeWidth={2} />
            {/* Wide Paddle Blade in water */}
            <ellipse cx={fx + 228} cy={fy} rx={44} ry={18} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            {/* Grip */}
            <rect x={fx - 98} y={fy - 8} width={36} height={16} rx={6} fill="#334155" />
          </g>
          {/* Oarlock pin */}
          <circle cx={fx} cy={fy} r={9} fill="#F59E0B" stroke="#78350F" strokeWidth={2.2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey + 34} x2={ex} y2={ey - 22} color="#0284C7" label="短柄小幅拉动" labelSide="left" />
              <ForceArrow x1={lx} y1={ly - 34} x2={lx} y2={ly + 32} color="#DC2626" label="桨叶大幅划水！" labelSide="right" />
              <ArmBrace x1={ex} x2={fx} y={298} color="#0284C7" label="短用力臂" />
              <ArmBrace x1={fx} x2={lx} y={298} color="#DC2626" label="长阻力臂（费力但船划得快！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(船舷桨架)" labelDx={16} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(手握)" labelDx={-6} labelDy={-44} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(水中桨叶)" labelDx={-14} labelDy={-48} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 25. 人的前臂 ====================
    case 'human-arm': {
      const fx = 166;
      const fy = 226;
      const liftDeg = -6 - progress * 38;
      const rad = (liftDeg * Math.PI) / 180;
      const ex = fx + Math.cos(rad) * 52;
      const ey = fy + Math.sin(rad) * 52;
      const lx = fx + Math.cos(rad) * 238;
      const ly = fy + Math.sin(rad) * 238;

      return (
        <g>
          {/* Upper Arm Bone (Humerus) */}
          <rect x={144} y={54} width={44} height={178} rx={22} fill="#FED7AA" stroke="#C2410C" strokeWidth={2.2} />
          <line x1={166} y1={68} x2={166} y2={224} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />

          {/* Contracting Biceps Muscle (肱二头肌) pulling forearm up */}
          <path
            d={`M176,84 Q${212 + progress * 12},138 ${ex},${ey}`}
            fill="#FCA5A5"
            fillOpacity={0.75}
            stroke="#DC2626"
            strokeWidth={2.5}
          />
          <text x={228} y={118} fill="#B91C1C" fontSize={12} fontWeight={700}>
            肱二头肌收缩上拉
          </text>

          {/* Forearm Bone pivoting around Elbow Joint (fx, fy) */}
          <g transform={`rotate(${liftDeg}, ${fx}, ${fy})`}>
            <rect x={fx - 16} y={fy - 18} width={262} height={36} rx={18} fill="#FED7AA" stroke="#C2410C" strokeWidth={2.2} />
            <line x1={fx} y1={fy} x2={fx + 228} y2={fy} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
          </g>

          {/* Water Cup held in palm */}
          <g transform={`translate(${lx}, ${ly - 34})`}>
            <path d="M-20,-18 L20,-18 L15,28 L-15,28 Z" fill="#38BDF8" stroke="#0369A1" strokeWidth={2} />
            <text x={0} y={10} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>水杯</text>
          </g>

          {/* Elbow Joint */}
          <circle cx={fx} cy={fy} r={12} fill="#F59E0B" stroke="#78350F" strokeWidth={2.2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey - 10} x2={ex - 6} y2={ey - 54} color="#0284C7" label="肌肉拉力" labelSide="right" />
              <ForceArrow x1={lx + 28} y1={ly - 26} x2={lx + 28} y2={ly + 24} color="#DC2626" label="水杯重力" labelSide="right" />
              <ArmBrace x1={fx} x2={ex} y={272} color="#0284C7" label="极短用力臂" />
              <ArmBrace x1={fx} x2={lx} y={302} color="#DC2626" label="长阻力臂（肌肉微动，手掌快速端杯！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(肘关节)" labelDx={-58} labelDy={4} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(肌腱)" labelDx={36} labelDy={34} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(手掌)" labelDx={16} labelDy={38} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 26. 铁锹铲土 ====================
    case 'shovel': {
      const fx = 114;
      const fy = 148;
      const liftDeg = 22 - progress * 34;
      const rad = (liftDeg * Math.PI) / 180;
      const ex = fx + Math.cos(rad) * 116;
      const ey = fy + Math.sin(rad) * 116;
      const lx = fx + Math.cos(rad) * 308;
      const ly = fy + Math.sin(rad) * 308;

      return (
        <g>
          {/* Ground */}
          <line x1={40} y1={276} x2={520} y2={276} stroke="#94A3B8" strokeWidth={2.5} />

          {/* Shovel pivoting around back hand (fx, fy) */}
          <g transform={`rotate(${liftDeg}, ${fx}, ${fy})`}>
            {/* Wooden Shaft */}
            <rect x={fx - 10} y={fy - 6} width={274} height={12} rx={5} fill="#D97706" stroke="#78350F" strokeWidth={1.8} />
            {/* D-grip handle */}
            <rect x={fx - 34} y={fy - 14} width={26} height={28} rx={6} fill="none" stroke="#475569" strokeWidth={5} />
            {/* Metal Shovel Blade + Dirt Mound */}
            <path d={`M${fx + 258},${fy - 14} L${fx + 332},${fy - 16} L${fx + 344},${fy + 8} L${fx + 258},${fy + 14} Z`} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
            <path d={`M${fx + 266},${fy - 12} Q${fx + 300},${fy - 44} ${fx + 332},${fy - 12} Z`} fill="#92400E" stroke="#78350F" strokeWidth={1.8} />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey + 42} x2={ex} y2={ey - 16} color="#0284C7" label="前手往上提" labelSide="right" />
              <ForceArrow x1={lx} y1={ly - 42} x2={lx} y2={ly + 14} color="#DC2626" label="泥土重力" labelSide="right" />
              <ArmBrace x1={fx} x2={ex} y={294} color="#0284C7" label="短用力臂 L₁" />
              <ArmBrace x1={fx} x2={lx} y={320} color="#DC2626" label="长阻力臂 L₂（把泥土高高扬出！）" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(后手)" labelDx={-6} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(前手)" labelDx={16} labelDy={-46} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(锹头土)" labelDx={-14} labelDy={-54} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 27. 火钳 / 垃圾夹 ====================
    case 'coal-tongs': {
      const fx = 368;
      const fy = 166;
      const openDeg = 16 - progress * 12;
      const ex = 452;
      const lx = 114;

      return (
        <g>
          {/* Charcoal / Trash Bottle at far left tip */}
          <g transform={`translate(${lx - 10}, ${fy})`}>
            <circle cx={0} cy={0} r={18} fill="#334155" stroke="#0F172A" strokeWidth={2} />
            <circle cx={-4} cy={-4} r={5} fill="#EF4444" fillOpacity={0.8} />
          </g>

          {/* Crossed Long Tongs Arm 1 */}
          <g transform={`rotate(${openDeg}, ${fx}, ${fy})`}>
            <line x1={lx} y1={fy - 6} x2={fx + 96} y2={fy + 16} stroke="#475569" strokeWidth={7} strokeLinecap="round" />
            <ellipse cx={fx + 104} cy={fy + 18} rx={16} ry={10} fill="none" stroke="#0284C7" strokeWidth={5} />
          </g>
          {/* Crossed Long Tongs Arm 2 */}
          <g transform={`rotate(${-openDeg}, ${fx}, ${fy})`}>
            <line x1={lx} y1={fy + 6} x2={fx + 96} y2={fy - 16} stroke="#64748B" strokeWidth={7} strokeLinecap="round" />
            <ellipse cx={fx + 104} cy={fy - 18} rx={16} ry={10} fill="none" stroke="#0284C7" strokeWidth={5} />
          </g>

          <circle cx={fx} cy={fy} r={8} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={84} x2={ex} y2={126} color="#0284C7" label="短柄轻捏" labelSide="right" />
              <ForceArrow x1={ex} y1={248} x2={ex} y2={206} color="#0284C7" />
              <ArmBrace x1={lx} x2={fx} y={292} color="#DC2626" label="超长阻力臂 L₂（远距离夹物不烫手！）" />
              <ArmBrace x1={fx} x2={ex} y={292} color="#0284C7" label="短用力臂" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(近手轴)" labelDx={-14} labelDy={-52} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={136 + progress * 10} type="effort" label="用力点" labelDx={-6} labelDy={-44} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={fy} type="load" label="阻力点(钳嘴)" labelDx={16} labelDy={-52} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 28. 羽毛球拍 ====================
    case 'badminton-racket':
    default: {
      const fx = 148;
      const fy = 246;
      const swingDeg = -58 + progress * 64;
      const rad = (swingDeg * Math.PI) / 180;
      const ex = fx + Math.cos(rad) * 58;
      const ey = fy + Math.sin(rad) * 58;
      const lx = fx + Math.cos(rad) * 260;
      const ly = fy + Math.sin(rad) * 260;
      const shuttleX = 398 + Math.max(0, progress - 0.65) * 260;
      const shuttleY = 128 - Math.max(0, progress - 0.65) * 65;

      return (
        <g>
          {/* Swing speed arc */}
          <path d="M235,62 A245,245 0 0,1 402,226" fill="none" stroke="#38BDF8" strokeWidth={2.5} strokeDasharray="5 5" />

          {/* Badminton Racket */}
          <g transform={`rotate(${swingDeg}, ${fx}, ${fy})`}>
            {/* Grip */}
            <rect x={fx - 6} y={fy - 8} width={76} height={16} rx={6} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            {/* Thin Shaft */}
            <line x1={fx + 70} y1={fy} x2={fx + 204} y2={fy} stroke="#334155" strokeWidth={5} />
            {/* Oval Racket Frame + Strings */}
            <ellipse cx={fx + 258} cy={fy} rx={56} ry={38} fill="#FFFFFF" fillOpacity={0.75} stroke="#0F172A" strokeWidth={4.5} />
            <line x1={fx + 220} y1={fy - 26} x2={fx + 220} y2={fy + 26} stroke="#CBD5E1" strokeWidth={1.2} />
            <line x1={fx + 245} y1={fy - 36} x2={fx + 245} y2={fy + 36} stroke="#CBD5E1" strokeWidth={1.2} />
            <line x1={fx + 270} y1={fy - 36} x2={fx + 270} y2={fy + 36} stroke="#CBD5E1" strokeWidth={1.2} />
            <line x1={fx + 295} y1={fy - 26} x2={fx + 295} y2={fy + 26} stroke="#CBD5E1" strokeWidth={1.2} />
            <line x1={fx + 206} y1={fy - 14} x2={fx + 310} y2={fy - 14} stroke="#CBD5E1" strokeWidth={1.2} />
            <line x1={fx + 206} y1={fy + 14} x2={fx + 310} y2={fy + 14} stroke="#CBD5E1" strokeWidth={1.2} />
          </g>

          {/* Shuttlecock */}
          <g transform={`translate(${shuttleX}, ${shuttleY})`}>
            <polygon points="-14,0 12,-12 12,12" fill="#FFFFFF" stroke="#475569" strokeWidth={1.8} />
            <circle cx={-12} cy={0} r={6} fill="#DC2626" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex - 16} y1={ey - 22} x2={ex + 32} y2={ey - 4} color="#0284C7" label="手腕发力" labelSide="top" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="支点(手腕)" labelDx={-52} labelDy={26} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(握柄)" labelDx={38} labelDy={38} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={lx} y={ly} type="load" label="阻力点(拍面高速击球)" labelDx={0} labelDy={-54} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }
  }
};

