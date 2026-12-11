import React from 'react';
import { ForceArrow, HighlightPoint, PointMarker } from './DiagramPrimitives';

interface WheelSlopeDiagramProps {
  toolId: string;
  progress: number; // 0 to 1
  showOverlay: boolean;
  highlightedPoint: HighlightPoint;
}

export const WheelSlopeDiagrams: React.FC<WheelSlopeDiagramProps> = ({
  toolId,
  progress,
  showOverlay,
  highlightedPoint,
}) => {
  const isHi = (p: 'fulcrum' | 'effort' | 'load') => highlightedPoint === p;
  const isDim = (p: 'fulcrum' | 'effort' | 'load') => highlightedPoint !== null && highlightedPoint !== p;

  switch (toolId) {
    // ==================== 1. 粗柄 vs 细柄螺丝刀 ====================
    case 'screwdriver-thick-thin': {
      const rotDeg = progress * 360;
      return (
        <g>
          {/* Left Panel: Thick-handle screwdriver cross-section + side view */}
          <rect x={28} y={24} width={242} height={292} rx={10} fill="#F0FDFA" stroke="#99F6E4" strokeWidth={1.6} />
          <text x={149} y={50} textAnchor="middle" fill="#0F766E" fontSize={14} fontWeight={700}>
            粗柄螺丝刀（大轮 → 更省力！）
          </text>

          {/* Concentric end-view of Thick Handle (Wheel R=54, Axle r=14) */}
          <g transform="translate(149, 152)">
            <g transform={`rotate(${rotDeg})`}>
              <circle cx={0} cy={0} r={54} fill="#0284C7" fillOpacity={0.2} stroke="#0284C7" strokeWidth={4} />
              {[0, 60, 120, 180, 240, 300].map((a) => (
                <circle
                  key={a}
                  cx={Math.cos((a * Math.PI) / 180) * 54}
                  cy={Math.sin((a * Math.PI) / 180) * 54}
                  r={6}
                  fill="#0284C7"
                />
              ))}
              {/* Spokes showing lever radius */}
              <line x1={0} y1={0} x2={54} y2={0} stroke="#0284C7" strokeWidth={2.5} />
              {/* Center metal axle */}
              <circle cx={0} cy={0} r={14} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
              <line x1={-8} y1={0} x2={8} y2={0} stroke="#FFFFFF" strokeWidth={2} />
            </g>
            {/* Axis center dot */}
            <circle cx={0} cy={0} r={4} fill="#D97706" />
          </g>
          <text x={149} y={238} textAnchor="middle" fill="#0369A1" fontSize={12} fontWeight={700}>
            大轮半径 R = 3 cm（省力约 3 倍）
          </text>
          <text x={149} y={260} textAnchor="middle" fill="#475569" fontSize={11.5}>
            手柄粗 = 用力臂长 → 轻松拧紧！
          </text>

          {/* Right Panel: Thin-handle screwdriver */}
          <rect x={290} y={24} width={242} height={292} rx={10} fill="#FFF7ED" stroke="#FED7AA" strokeWidth={1.6} />
          <text x={411} y={50} textAnchor="middle" fill="#C2410C" fontSize={14} fontWeight={700}>
            细柄螺丝刀（小轮 → 较费力）
          </text>

          {/* Concentric end-view of Thin Handle (Wheel R=28, Axle r=14) */}
          <g transform="translate(411, 152)">
            <g transform={`rotate(${rotDeg})`}>
              <circle cx={0} cy={0} r={28} fill="#EA580C" fillOpacity={0.2} stroke="#EA580C" strokeWidth={3.5} />
              {[0, 90, 180, 270].map((a) => (
                <circle
                  key={a}
                  cx={Math.cos((a * Math.PI) / 180) * 28}
                  cy={Math.sin((a * Math.PI) / 180) * 28}
                  r={4.5}
                  fill="#EA580C"
                />
              ))}
              <line x1={0} y1={0} x2={28} y2={0} stroke="#EA580C" strokeWidth={2.5} />
              {/* Same metal axle r=14 */}
              <circle cx={0} cy={0} r={14} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
              <line x1={-8} y1={0} x2={8} y2={0} stroke="#FFFFFF" strokeWidth={2} />
            </g>
            <circle cx={0} cy={0} r={4} fill="#D97706" />
          </g>
          <text x={411} y={238} textAnchor="middle" fill="#C2410C" fontSize={12} fontWeight={700}>
            小轮半径 R = 1.5 cm（只省力 1.5 倍）
          </text>
          <text x={411} y={260} textAnchor="middle" fill="#475569" fontSize={11.5}>
            轴一样粗，手柄细 → 拧起来更费劲
          </text>

          {showOverlay && (
            <g>
              <PointMarker x={149} y={152} type="fulcrum" label="中心轴线" labelDx={-76} labelDy={-52} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={203} y={152} type="effort" label="轮(粗手柄)" labelDx={28} labelDy={-46} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={162} y={162} type="load" label="轴(金属杆)" labelDx={-62} labelDy={58} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 2. 汽车方向盘 ====================
    case 'steering-wheel': {
      const cx = 280;
      const cy = 166;
      const rot = -70 + progress * 140;

      return (
        <g>
          {/* Steering Column Shaft (Axle) going down */}
          <rect x={cx - 12} y={cy} width={24} height={138} rx={4} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
          {/* Bottom Car Wheels turning slightly */}
          <g transform={`translate(185, 294) rotate(${rot * 0.22})`}>
            <rect x={-16} y={-24} width={32} height={48} rx={7} fill="#334155" />
          </g>
          <g transform={`translate(375, 294) rotate(${rot * 0.22})`}>
            <rect x={-16} y={-24} width={32} height={48} rx={7} fill="#334155" />
          </g>
          <line x1={185} y1={294} x2={375} y2={294} stroke="#475569" strokeWidth={6} />

          {/* Big Steering Wheel (Wheel) */}
          <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
            <circle cx={0} cy={0} r={96} fill="none" stroke="#1E293B" strokeWidth={18} />
            <circle cx={0} cy={0} r={96} fill="none" stroke="#0284C7" strokeWidth={4} strokeDasharray="16 14" />
            {/* Spokes */}
            <line x1={-88} y1={0} x2={88} y2={0} stroke="#334155" strokeWidth={14} />
            <line x1={0} y1={0} x2={0} y2={88} stroke="#334155" strokeWidth={14} />
            {/* Center Hub */}
            <circle cx={0} cy={0} r={26} fill="#475569" stroke="#1E293B" strokeWidth={3} />
            {/* Top red marker on wheel rim */}
            <rect x={-7} y={-105} width={14} height={18} rx={3} fill="#DC2626" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={cx + 114} y1={cy - 44} x2={cx + 114} y2={cy + 34} color="#0284C7" label="大轮转动省力" labelSide="right" />
              <PointMarker x={cx} y={cy} type="fulcrum" label="旋转轴心" labelDx={-136} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={cx + 96} y={cy} type="effort" label="用力点(大方向盘)" labelDx={72} labelDy={-54} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={cx} y={cy + 68} type="load" label="阻力点(细转向轴)" labelDx={-118} labelDy={20} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 3. 门把手 ====================
    case 'door-handle': {
      const fx = 216;
      const fy = 158;
      const pressDeg = progress * 42;
      const latchRetract = progress * 24;
      const rad = (pressDeg * Math.PI) / 180;
      const ex = fx + Math.cos(rad) * 168;
      const ey = fy + Math.sin(rad) * 168;

      return (
        <g>
          {/* Door Panel */}
          <rect x={144} y={32} width={336} height={276} rx={8} fill="#FEF3C7" stroke="#D97706" strokeWidth={2.5} />
          {/* Door Frame on left */}
          <rect x={82} y={32} width={62} height={276} fill="#CBD5E1" stroke="#64748B" strokeWidth={2} />
          {/* Retracting Metal Lock Latch */}
          <path
            d={`M${144 - 28 + latchRetract},144 L144,144 L144,172 L${144 - 28 + latchRetract},172 Z`}
            fill="#64748B"
            stroke="#1E293B"
            strokeWidth={2}
          />

          {/* Escutcheon Plate & Center Lock Core (Axle) */}
          <circle cx={fx} cy={fy} r={34} fill="#E2E8F0" stroke="#475569" strokeWidth={2.2} />
          <circle cx={fx} cy={fy} r={14} fill="#475569" stroke="#1E293B" strokeWidth={2} />

          {/* Dashed circle showing the big "Wheel" arc swept by the handle */}
          <circle cx={fx} cy={fy} r={168} fill="none" stroke="#0284C7" strokeWidth={1.6} strokeDasharray="5 5" strokeOpacity={0.5} />

          {/* Long Lever Door Handle */}
          <g transform={`rotate(${pressDeg}, ${fx}, ${fy})`}>
            <rect x={fx - 12} y={fy - 11} width={196} height={22} rx={11} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={ex} y1={ey - 54} x2={ex} y2={ey - 14} color="#0284C7" label="下压把手(轮)" labelSide="right" />
              <PointMarker x={fx} y={fy} type="fulcrum" label="锁芯轴心" labelDx={-74} labelDy={-56} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={ex} y={ey} type="effort" label="用力点(长把手)" labelDx={-14} labelDy={42} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={fx - 12} y={fy + 10} type="load" label="阻力点(细锁轴)" labelDx={-88} labelDy={62} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 4. 水龙头开关 ====================
    case 'faucet-valve': {
      const cx = 280;
      const cy = 112;
      const rot = progress * 240;

      return (
        <g>
          {/* Pipe & Faucet Spout */}
          <rect x={160} y={182} width={186} height={36} rx={10} fill="#94A3B8" stroke="#334155" strokeWidth={2.2} />
          <path d="M316,182 C366,182 378,200 378,238 L346,238 C346,216 338,214 316,214 Z" fill="#94A3B8" stroke="#334155" strokeWidth={2.2} />

          {/* Running Water when turned on */}
          {progress > 0.15 && (
            <rect
              x={354}
              y={238}
              width={8 + progress * 10}
              height={74}
              rx={5}
              fill="#38BDF8"
              fillOpacity={0.85}
            />
          )}

          {/* Central Valve Stem (Axle) */}
          <rect x={cx - 10} y={cy} width={20} height={72} fill="#64748B" stroke="#1E293B" strokeWidth={2} />

          {/* Top Circular Handwheel (Wheel) */}
          <g transform={`translate(${cx}, ${cy})`}>
            <ellipse cx={0} cy={0} rx={84} ry={24} fill="#E0F2FE" stroke="#0284C7" strokeWidth={6} />
            {/* Rotating crossbars */}
            <line
              x1={Math.cos((rot * Math.PI) / 180) * 80}
              y1={Math.sin((rot * Math.PI) / 180) * 20}
              x2={-Math.cos((rot * Math.PI) / 180) * 80}
              y2={-Math.sin((rot * Math.PI) / 180) * 20}
              stroke="#0369A1"
              strokeWidth={6}
              strokeLinecap="round"
            />
            <circle cx={0} cy={0} r={10} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={cx + 92} y1={cy - 18} x2={cx + 92} y2={cy + 26} color="#0284C7" label="拧动大圆手轮" labelSide="right" />
              <PointMarker x={cx} y={cy} type="fulcrum" label="中心轴线" labelDx={-112} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={cx + 80} y={cy} type="effort" label="用力点(轮)" labelDx={42} labelDy={-48} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={cx} y={cy + 56} type="load" label="阻力点(细阀杆轴)" labelDx={-118} labelDy={26} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 5. 自行车脚蹬 ====================
    case 'bicycle-pedal': {
      const cx = 258;
      const cy = 172;
      const rot = progress * 360;
      const rad = (rot * Math.PI) / 180;
      const px = cx + Math.cos(rad) * 96;
      const py = cy + Math.sin(rad) * 96;

      return (
        <g>
          {/* Chain going to rear wheel */}
          <line x1={cx} y1={cy - 42} x2={470} y2={cy - 24} stroke="#475569" strokeWidth={4} strokeDasharray="6 4" />
          <line x1={cx} y1={cy + 42} x2={470} y2={cy + 24} stroke="#475569" strokeWidth={4} strokeDasharray="6 4" />
          {/* Rear small sprocket */}
          <circle cx={470} cy={cy} r={24} fill="#CBD5E1" stroke="#334155" strokeWidth={3} />

          {/* Dashed outer wheel path swept by pedal */}
          <circle cx={cx} cy={cy} r={96} fill="none" stroke="#0284C7" strokeWidth={2} strokeDasharray="5 5" />

          {/* Front Chainring (Axle gear) */}
          <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
            <circle cx={0} cy={0} r={44} fill="#E2E8F0" stroke="#334155" strokeWidth={4} />
            <circle cx={0} cy={0} r={26} fill="#FFFFFF" stroke="#64748B" strokeWidth={2} />
            {/* Crank arm */}
            <line x1={0} y1={0} x2={96} y2={0} stroke="#0F172A" strokeWidth={10} strokeLinecap="round" />
          </g>

          {/* Horizontal Pedal */}
          <rect x={px - 22} y={py - 7} width={44} height={14} rx={5} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
          <circle cx={cx} cy={cy} r={9} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />

          {showOverlay && (
            <g>
              <PointMarker x={cx} y={cy} type="fulcrum" label="中轴圆心" labelDx={-122} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={px} y={py} type="effort" label="用力点(脚蹬大轮)" labelDx={16} labelDy={-38} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={cx + 38} y={cy + 22} type="load" label="阻力点(链轮轴)" labelDx={112} labelDy={64} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 6. 手摇卷笔刀 ====================
    case 'pencil-sharpener': {
      const cx = 316;
      const cy = 166;
      const rot = progress * 360;
      const rad = (rot * Math.PI) / 180;
      const hx = cx + Math.cos(rad) * 84;
      const hy = cy + Math.sin(rad) * 84;

      return (
        <g>
          {/* Desk */}
          <line x1={50} y1={276} x2={510} y2={276} stroke="#94A3B8" strokeWidth={2.5} />

          {/* Pencil inserted from left */}
          <rect x={68} y={154} width={126} height={22} rx={2} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
          <rect x={68} y={154} width={22} height={22} rx={2} fill="#FCA5A5" stroke="#B91C1C" strokeWidth={1.6} />

          {/* Sharpener Body */}
          <rect x={188} y={108} width={128} height={168} rx={16} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.5} />
          {/* Internal Cutter Axle */}
          <rect x={212} y={154} width={104} height={24} rx={5} fill="#94A3B8" stroke="#334155" strokeWidth={2} />

          {/* Crank Wheel Circle Path */}
          <circle cx={cx} cy={cy} r={84} fill="none" stroke="#0284C7" strokeWidth={2} strokeDasharray="5 5" />

          {/* Rotating Crank Arm */}
          <line x1={cx} y1={cy} x2={hx} y2={hy} stroke="#334155" strokeWidth={8} strokeLinecap="round" />
          <circle cx={hx} cy={hy} r={13} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
          <circle cx={cx} cy={cy} r={8} fill="#F59E0B" stroke="#78350F" strokeWidth={2} />

          {showOverlay && (
            <g>
              <PointMarker x={cx} y={cy} type="fulcrum" label="转轴中心" labelDx={-6} labelDy={-54} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={hx} y={hy} type="effort" label="用力点(大摇柄轮)" labelDx={62} labelDy={-32} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={256} y={166} type="load" label="阻力点(细刀轴)" labelDx={-68} labelDy={64} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 7. 细螺纹 vs 粗螺纹螺丝钉 ====================
    case 'screw-fine-coarse': {
      // Fine screw moves down slowly (takes more turns, gentler slope); Coarse screw moves down faster (steeper slope)
      const fineDepth = progress * 34;
      const coarseDepth = progress * 64;

      return (
        <g>
          {/* Wooden board at bottom */}
          <rect x={36} y={248} width={488} height={66} rx={6} fill="#FDE68A" stroke="#B45309" strokeWidth={2} />
          <text x={280} y={302} textAnchor="middle" fill="#92400E" fontSize={12} fontWeight={700}>
            同样拧转 2 圈：细密螺纹更省力但进得浅，粗疏螺纹费力些但进得深
          </text>

          {/* LEFT SIDE: FINE THREAD SCREW + UNWRAPPED GENTLE RAMP */}
          <text x={148} y={32} textAnchor="middle" fill="#0F766E" fontSize={13.5} fontWeight={700}>
            细螺纹（密）→ 展开是平缓长斜坡（更省力！）
          </text>
          <g transform={`translate(94, ${74 + fineDepth})`}>
            {/* Screw Head */}
            <rect x={-22} y={0} width={44} height={14} rx={4} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
            {/* Shaft */}
            <rect x={-11} y={14} width={22} height={142} fill="#CBD5E1" stroke="#334155" strokeWidth={2} />
            <polygon points="-11,156 11,156 0,174" fill="#64748B" stroke="#1E293B" strokeWidth={1.8} />
            {/* Dense fine threads (12 grooves) */}
            {Array.from({ length: 12 }).map((_, i) => (
              <line
                key={i}
                x1={-13}
                y1={24 + i * 11}
                x2={13}
                y2={28 + i * 11}
                stroke="#0F766E"
                strokeWidth={2.4}
              />
            ))}
          </g>
          {/* Unwrapped gentle triangle ramp next to fine screw */}
          <polygon points="134,220 264,220 264,178" fill="#CCFBF1" stroke="#0D9488" strokeWidth={2} />
          <text x={205} y={214} textAnchor="middle" fill="#0F766E" fontSize={11} fontWeight={700}>
            坡度平缓（省力）
          </text>

          {/* RIGHT SIDE: COARSE THREAD SCREW + UNWRAPPED STEEP RAMP */}
          <text x={414} y={32} textAnchor="middle" fill="#C2410C" fontSize={13.5} fontWeight={700}>
            粗螺纹（疏）→ 展开是陡峭短斜坡（进得快）
          </text>
          <g transform={`translate(352, ${74 + coarseDepth})`}>
            <rect x={-22} y={0} width={44} height={14} rx={4} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
            <rect x={-11} y={14} width={22} height={142} fill="#CBD5E1" stroke="#334155" strokeWidth={2} />
            <polygon points="-11,156 11,156 0,174" fill="#64748B" stroke="#1E293B" strokeWidth={1.8} />
            {/* Sparse coarse threads (5 steep grooves) */}
            {Array.from({ length: 5 }).map((_, i) => (
              <line
                key={i}
                x1={-14}
                y1={28 + i * 26}
                x2={14}
                y2={40 + i * 26}
                stroke="#EA580C"
                strokeWidth={3.2}
              />
            ))}
          </g>
          {/* Unwrapped steep triangle ramp next to coarse screw */}
          <polygon points="396,220 478,220 478,136" fill="#FFEDD5" stroke="#EA580C" strokeWidth={2} />
          <text x={448} y={214} textAnchor="middle" fill="#C2410C" fontSize={11} fontWeight={700}>
            坡度更陡
          </text>

          {showOverlay && (
            <g>
              <PointMarker x={94} y={120 + fineDepth} type="fulcrum" label="细密斜坡螺纹" labelDx={88} labelDy={-18} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={94} y={76 + fineDepth} type="effort" label="旋转推进力" labelDx={-4} labelDy={-26} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={352} y={256} type="load" label="木板阻力" labelDx={74} labelDy={10} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 8. 盘山公路 ====================
    case 'mountain-road': {
      // Car climbs smoothly along S-curve up the mountain
      const t = progress;
      let carX = 95;
      let carY = 264;
      if (t < 0.35) {
        const p = t / 0.35;
        carX = 95 + p * 340;
        carY = 264 - p * 54;
      } else if (t < 0.7) {
        const p = (t - 0.35) / 0.35;
        carX = 435 - p * 270;
        carY = 210 - p * 58;
      } else {
        const p = (t - 0.7) / 0.3;
        carX = 165 + p * 125;
        carY = 152 - p * 68;
      }

      return (
        <g>
          {/* Green Mountain */}
          <polygon points="40,296 280,58 520,296" fill="#BBF7D0" stroke="#15803D" strokeWidth={2.5} strokeLinejoin="round" />
          {/* Winding S-shaped Road */}
          <path
            d="M84,274 L444,216 C458,212 456,196 440,192 L162,156 C148,152 150,136 164,132 L288,82"
            fill="none"
            stroke="#475569"
            strokeWidth={18}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M84,274 L444,216 C458,212 456,196 440,192 L162,156 C148,152 150,136 164,132 L288,82"
            fill="none"
            stroke="#FEF08A"
            strokeWidth={2}
            strokeDasharray="8 6"
          />

          {/* Little Car climbing */}
          <g transform={`translate(${carX}, ${carY})`}>
            <rect x={-16} y={-12} width={32} height={14} rx={5} fill="#0284C7" stroke="#0369A1" strokeWidth={1.8} />
            <circle cx={-9} cy={3} r={4.5} fill="#0F172A" />
            <circle cx={9} cy={3} r={4.5} fill="#0F172A" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={280} y1={286} x2={280} y2={74} color="#DC2626" label="直上高度(陡)" labelSide="right" />
              <PointMarker x={356} y={182} type="fulcrum" label="盘山缓斜面" labelDx={96} labelDy={-18} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={carX} y={carY} type="effort" label="汽车牵引力" labelDx={-68} labelDy={-32} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={280} y={84} type="load" label="需爬升的山高" labelDx={-106} labelDy={-12} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 9. 无障碍斜坡 / 装货木板 ====================
    case 'wheelchair-ramp': {
      const x1 = 96;
      const y1 = 266;
      const x2 = 408;
      const y2 = 152;
      const bx = x1 + (x2 - x1) * progress;
      const by = y1 + (y2 - y1) * progress;
      const slopeAngle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;

      return (
        <g>
          {/* Ground & Truck / Platform */}
          <line x1={32} y1={266} x2={528} y2={266} stroke="#94A3B8" strokeWidth={2.5} />
          <rect x={406} y={152} width={116} height={114} rx={4} fill="#E2E8F0" stroke="#475569" strokeWidth={2.2} />
          <text x={464} y={214} textAnchor="middle" fill="#334155" fontSize={13} fontWeight={700}>
            车厢 / 高台
          </text>

          {/* Long Wooden Inclined Ramp */}
          <polygon points={`${x1},${y1} ${x2},${y2} ${x2},${y1}`} fill="#FFEDD5" stroke="#EA580C" strokeWidth={2.5} />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#EA580C" strokeWidth={7} strokeLinecap="round" />

          {/* Heavy Cargo Crate pushed up the ramp */}
          <g transform={`translate(${bx}, ${by}) rotate(${slopeAngle})`}>
            <rect x={-26} y={-44} width={52} height={40} rx={5} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            <text x={0} y={-20} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={700}>重箱</text>
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={bx - 52} y1={by - 12} x2={bx - 12} y2={by - 28} color="#0284C7" label="沿坡省力推" labelSide="top" />
              <ForceArrow x1={bx + 6} y1={by - 40} x2={bx + 6} y2={by + 16} color="#DC2626" label="箱重向下" labelSide="right" />
              <PointMarker x={252} y={210} type="fulcrum" label="长缓斜面" labelDx={16} labelDy={42} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={bx - 22} y={by - 16} type="effort" label="用力点(推力)" labelDx={-54} labelDy={-52} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={bx + 12} y={by - 24} type="load" label="阻力点(箱重)" labelDx={42} labelDy={-54} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 10. 菜刀（双斜面劈） ====================
    case 'kitchen-knife': {
      const cutY = 66 + progress * 98;
      const splitGap = Math.max(0, (progress - 0.3) * 34);

      return (
        <g>
          {/* Cutting board */}
          <rect x={80} y={268} width={400} height={22} rx={5} fill="#FDE68A" stroke="#B45309" strokeWidth={2} />

          {/* Watermelon / Veggie splitting apart on left & right */}
          <g transform={`translate(${-splitGap}, 0)`}>
            <path d="M278,180 A88,88 0 0,0 190,268 L278,268 Z" fill="#16A34A" stroke="#14532D" strokeWidth={2.5} />
            <path d="M274,192 A76,76 0 0,0 202,268 L274,268 Z" fill="#EF4444" />
          </g>
          <g transform={`translate(${splitGap}, 0)`}>
            <path d="M282,180 A88,88 0 0,1 370,268 L282,268 Z" fill="#16A34A" stroke="#14532D" strokeWidth={2.5} />
            <path d="M286,192 A76,76 0 0,1 358,268 L286,268 Z" fill="#EF4444" />
          </g>

          {/* Magnified Cross-Section of Thin Double-Inclined Knife Blade */}
          <g transform={`translate(280, ${cutY})`}>
            <polygon points="-24,0 24,0 18,44 0,96 -18,44" fill="#CBD5E1" stroke="#334155" strokeWidth={2.5} strokeLinejoin="round" />
            <line x1={0} y1={0} x2={0} y2={94} stroke="#64748B" strokeWidth={1.4} strokeDasharray="3 3" />
            <text x={0} y={28} textAnchor="middle" fill="#1E293B" fontSize={11} fontWeight={700}>刀刃剖面</text>
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={280} y1={cutY - 46} x2={280} y2={cutY - 6} color="#0284C7" label="向下切压" labelSide="right" />
              <ForceArrow x1={254} y1={cutY + 68} x2={208} y2={cutY + 68} color="#DC2626" label="向左撑开" labelSide="left" />
              <ForceArrow x1={306} y1={cutY + 68} x2={352} y2={cutY + 68} color="#DC2626" label="向右撑开" labelSide="right" />
              <PointMarker x={290} y={cutY + 66} type="fulcrum" label="两侧尖锐双斜面" labelDx={114} labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={280} y={cutY} type="effort" label="用力点(刀背下压)" labelDx={-114} labelDy={-18} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={244 - splitGap} y={230} type="load" label="阻力点(西瓜果肉)" labelDx={-88} labelDy={10} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 11. 斧头劈木头 ====================
    case 'axe-wedge': {
      const drop = progress * 92;
      const split = Math.max(0, (progress - 0.35) * 40);

      return (
        <g>
          {/* Ground */}
          <line x1={50} y1={284} x2={510} y2={284} stroke="#94A3B8" strokeWidth={2.5} />

          {/* Left half of wooden log */}
          <g transform={`rotate(${-split * 0.45}, 240, 284)`}>
            <rect x={218} y={176} width={60} height={108} rx={4} fill="#D97706" stroke="#78350F" strokeWidth={2.2} />
          </g>
          {/* Right half of wooden log */}
          <g transform={`rotate(${split * 0.45}, 320, 284)`}>
            <rect x={282} y={176} width={60} height={108} rx={4} fill="#B45309" stroke="#78350F" strokeWidth={2.2} />
          </g>

          {/* Axe Wedge Head dropping down */}
          <g transform={`translate(280, ${60 + drop})`}>
            <polygon points="-32,0 32,0 24,48 0,104 -24,48" fill="#64748B" stroke="#1E293B" strokeWidth={2.5} strokeLinejoin="round" />
            <text x={0} y={32} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={700}>斧刃楔</text>
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={280} y1={14 + drop} x2={280} y2={54 + drop} color="#0284C7" label="向下劈入" labelSide="right" />
              <ForceArrow x1={246} y1={198} x2={190} y2={198} color="#DC2626" label="侧向撑裂" labelSide="left" />
              <ForceArrow x1={314} y1={198} x2={370} y2={198} color="#DC2626" label="侧向撑裂" labelSide="right" />
              <PointMarker x={294} y={120 + drop} type="fulcrum" label="双斜面(劈)" labelDx={106} labelDy={-18} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={280} y={62 + drop} type="effort" label="用力点" labelDx={-92} labelDy={-16} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={232} y={236} type="load" label="阻力点(硬木柴)" labelDx={-98} labelDy={12} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 12. 楼梯与大桥长引桥 ====================
    case 'slide-staircase':
    default: {
      const startX = 74;
      const startY = 266;
      const endX = 398;
      const endY = 122;
      const px = startX + (endX - startX) * progress;
      const py = startY + (endY - startY) * progress;

      return (
        <g>
          {/* River & Bridge Pillars */}
          <rect x={360} y={266} width={170} height={36} rx={6} fill="#E0F2FE" />
          <rect x={400} y={122} width={128} height={18} fill="#64748B" />
          <rect x={414} y={140} width={22} height={134} fill="#94A3B8" stroke="#475569" strokeWidth={2} />
          <rect x={496} y={140} width={22} height={134} fill="#94A3B8" stroke="#475569" strokeWidth={2} />

          {/* Long Gentle Approach Bridge (Inclined Plane) */}
          <polygon points={`${startX},${startY} ${endX},${endY} ${endX},${startY}`} fill="#F1F5F9" stroke="#64748B" strokeWidth={2} />
          <line x1={startX} y1={startY} x2={endX} y2={endY} stroke="#EA580C" strokeWidth={8} strokeLinecap="round" />

          {/* Climber / Cyclist moving up the long bridge ramp */}
          <g transform={`translate(${px}, ${py - 16})`}>
            <circle cx={-10} cy={8} r={7} fill="none" stroke="#0284C7" strokeWidth={2.5} />
            <circle cx={10} cy={8} r={7} fill="none" stroke="#0284C7" strokeWidth={2.5} />
            <line x1={-10} y1={8} x2={2} y2={-4} stroke="#0369A1" strokeWidth={2.5} />
            <line x1={10} y1={8} x2={2} y2={-4} stroke="#0369A1" strokeWidth={2.5} />
            <circle cx={2} cy={-12} r={5} fill="#F59E0B" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={px - 44} y1={py + 4} x2={px - 4} y2={py - 14} color="#0284C7" label="缓坡省力上桥" labelSide="top" />
              <PointMarker x={236} y={194} type="fulcrum" label="超长引桥斜面" labelDx={14} labelDy={46} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={px} y={py - 16} type="effort" label="用力点(骑行推力)" labelDx={-42} labelDy={-54} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={400} y={128} type="load" label="高耸桥面高度" labelDx={48} labelDy={-38} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }
  }
};
