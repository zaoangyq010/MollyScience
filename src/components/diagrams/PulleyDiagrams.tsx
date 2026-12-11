import React from 'react';
import { ForceArrow, HighlightPoint, PointMarker, PulleyWheel } from './DiagramPrimitives';

interface PulleyDiagramProps {
  toolId: string;
  progress: number; // 0 to 1
  showOverlay: boolean;
  highlightedPoint: HighlightPoint;
}

export const PulleyDiagrams: React.FC<PulleyDiagramProps> = ({
  toolId,
  progress,
  showOverlay,
  highlightedPoint,
}) => {
  const isHi = (p: 'fulcrum' | 'effort' | 'load') => highlightedPoint === p;
  const isDim = (p: 'fulcrum' | 'effort' | 'load') => highlightedPoint !== null && highlightedPoint !== p;

  switch (toolId) {
    // ==================== 17. 旗杆定滑轮 ====================
    case 'flagpole': {
      const wheelX = 280;
      const wheelY = 66;
      const r = 22;
      const travel = progress * 136;
      const flagY = 236 - travel;
      const handY = 124 + travel;
      const rot = (travel / (2 * Math.PI * r)) * 360;

      return (
        <g>
          {/* Ground & Flagpole mast */}
          <line x1={40} y1={302} x2={520} y2={302} stroke="#94A3B8" strokeWidth={2.5} />
          <rect x={wheelX - 8} y={76} width={16} height={226} fill="#CBD5E1" stroke="#64748B" strokeWidth={2} />
          <rect x={wheelX - 24} y={288} width={48} height={14} rx={3} fill="#475569" />

          {/* Ropes passing over top fixed pulley */}
          <line x1={wheelX - r} y1={wheelY} x2={wheelX - r} y2={288} stroke="#475569" strokeWidth={3} />
          <line x1={wheelX + r} y1={wheelY} x2={wheelX + r} y2={288} stroke="#0284C7" strokeWidth={3} />

          {/* Top Fixed Pulley */}
          <PulleyWheel cx={wheelX} cy={wheelY} r={r} rotationDeg={rot} kind="fixed" />

          {/* Red Flag rising on left rope */}
          <g transform={`translate(${wheelX - r - 92}, ${flagY})`}>
            <rect width={90} height={56} rx={2} fill="#DC2626" stroke="#991B1B" strokeWidth={1.8} />
            <polygon points="18,12 20,18 26,18 21,22 23,28 18,24 13,28 15,22 10,18 16,18" fill="#FDE047" />
            <circle cx={34} cy={12} r={2} fill="#FDE047" />
            <circle cx={39} cy={18} r={2} fill="#FDE047" />
            <circle cx={39} cy={26} r={2} fill="#FDE047" />
            <circle cx={34} cy={32} r={2} fill="#FDE047" />
          </g>

          {/* Hand grip pulling down on right rope */}
          <circle cx={wheelX + r} cy={handY} r={9} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={wheelX + r + 26} y1={handY - 20} x2={wheelX + r + 26} y2={handY + 34} color="#0284C7" label="向下拉绳" labelSide="right" />
              <ForceArrow x1={wheelX - r - 112} y1={flagY + 46} x2={wheelX - r - 112} y2={flagY - 8} color="#DC2626" label="国旗上升" labelSide="left" />
              <PointMarker x={wheelX} y={wheelY} type="fulcrum" label="定滑轮(轴固定)" labelDx={96} labelDy={-16} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={wheelX + r} y={handY} type="effort" label="用力点(向下拉)" labelDx={82} labelDy={-24} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={wheelX - r} y={flagY + 26} type="load" label="阻力点(国旗)" labelDx={-84} labelDy={-38} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 18. 手拉窗帘滑轮 ====================
    case 'curtain-pulley': {
      const wheelX = 418;
      const wheelY = 76;
      const r = 19;
      const pullDist = progress * 124;
      const curtainWidth = 230 - pullDist * 0.95;
      const handY = 128 + pullDist;
      const rot = (pullDist / (2 * Math.PI * r)) * 360;

      return (
        <g>
          {/* Window frame */}
          <rect x={92} y={88} width={300} height={192} rx={4} fill="#F0F9FF" stroke="#94A3B8" strokeWidth={2.5} />
          <line x1={242} y1={88} x2={242} y2={280} stroke="#CBD5E1" strokeWidth={3} />
          <line x1={92} y1={184} x2={392} y2={184} stroke="#CBD5E1" strokeWidth={3} />

          {/* Top curtain rail */}
          <rect x={80} y={66} width={352} height={12} rx={4} fill="#475569" />

          {/* Curtain fabric sliding horizontally */}
          <g>
            <rect x={96} y={82} width={curtainWidth} height={204} rx={3} fill="#38BDF8" fillOpacity={0.78} stroke="#0284C7" strokeWidth={2} />
            {/* Curtain folds */}
            {[0.25, 0.5, 0.75].map((ratio) => (
              <line
                key={ratio}
                x1={96 + curtainWidth * ratio}
                y1={84}
                x2={96 + curtainWidth * ratio}
                y2={284}
                stroke="#0369A1"
                strokeWidth={1.5}
                strokeOpacity={0.45}
              />
            ))}
          </g>

          {/* Horizontal rope -> over fixed corner pulley -> vertical pull rope */}
          <line x1={96 + curtainWidth} y1={wheelY - r} x2={wheelX} y2={wheelY - r} stroke="#0284C7" strokeWidth={2.8} />
          <line x1={wheelX + r} y1={wheelY} x2={wheelX + r} y2={280} stroke="#0284C7" strokeWidth={2.8} />
          <circle cx={wheelX + r} cy={handY} r={8} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />

          {/* Fixed Corner Pulley */}
          <PulleyWheel cx={wheelX} cy={wheelY} r={r} rotationDeg={rot} kind="fixed" />

          {showOverlay && (
            <g>
              <ForceArrow x1={wheelX + r + 24} y1={handY - 14} x2={wheelX + r + 24} y2={handY + 34} color="#0284C7" label="向下拉绳" labelSide="right" />
              <ForceArrow x1={96 + curtainWidth + 46} y1={134} x2={96 + curtainWidth + 4} y2={134} color="#DC2626" label="窗帘横向拉开" labelSide="top" />
              <PointMarker x={wheelX} y={wheelY} type="fulcrum" label="定滑轮(转向)" labelDx={-14} labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={wheelX + r} y={handY} type="effort" label="用力点" labelDx={54} labelDy={-24} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={96 + curtainWidth} y={96} type="load" label="阻力点(窗帘)" labelDx={-58} labelDy={46} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 19. 井口吊桶定滑轮 ====================
    case 'well-pulley': {
      const wheelX = 240;
      const wheelY = 78;
      const r = 24;
      const lift = progress * 105;
      const bucketY = 236 - lift;
      const handX = 368 + progress * 24;
      const handY = 178 + progress * 72;
      const rot = (lift / (2 * Math.PI * r)) * 360;

      return (
        <g>
          {/* Wooden overhead frame */}
          <rect x={128} y={40} width={224} height={14} rx={4} fill="#92400E" />
          <rect x={144} y={54} width={14} height={240} fill="#B45309" />
          <rect x={322} y={54} width={14} height={240} fill="#B45309" />
          <line x1={wheelX} y1={54} x2={wheelX} y2={wheelY} stroke="#475569" strokeWidth={5} />

          {/* Stone well curb */}
          <rect x={156} y={248} width={168} height={54} rx={6} fill="#CBD5E1" stroke="#475569" strokeWidth={2.2} />
          <ellipse cx={240} cy={248} rx={72} ry={12} fill="#334155" />

          {/* Ropes */}
          <line x1={wheelX - r} y1={wheelY} x2={wheelX - r} y2={bucketY} stroke="#475569" strokeWidth={3} />
          <line x1={wheelX + r - 3} y1={wheelY + 4} x2={handX} y2={handY} stroke="#0284C7" strokeWidth={3} />

          {/* Water bucket */}
          <g transform={`translate(${wheelX - r}, ${bucketY})`}>
            <path d="M-22,0 L22,0 L16,42 L-16,42 Z" fill="#D97706" stroke="#78350F" strokeWidth={2} />
            <ellipse cx={0} cy={4} rx={19} ry={5} fill="#38BDF8" />
            <text x={0} y={28} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>水桶</text>
          </g>

          {/* Fixed Pulley */}
          <PulleyWheel cx={wheelX} cy={wheelY} r={r} rotationDeg={rot} kind="fixed" />
          <circle cx={handX} cy={handY} r={8} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={handX + 12} y1={handY - 12} x2={handX + 34} y2={handY + 26} color="#0284C7" label="向下斜拉" labelSide="right" />
              <ForceArrow x1={wheelX - r - 38} y1={bucketY + 34} x2={wheelX - r - 38} y2={bucketY - 16} color="#DC2626" label="水桶上升" labelSide="left" />
              <PointMarker x={wheelX} y={wheelY} type="fulcrum" label="定滑轮(轴固定)" labelDx={0} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={handX} y={handY} type="effort" label="用力点(手拉)" labelDx={62} labelDy={-24} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={wheelX - r} y={bucketY + 18} type="load" label="阻力点(水桶)" labelDx={-84} labelDy={-18} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 20. 吊钩动滑轮 ====================
    case 'crane-hook': {
      const wheelX = 272;
      const r = 28;
      // Load rises by 70px; free rope end moves UP by 140px (2x distance!)
      const loadLift = progress * 66;
      const wheelY = 204 - loadLift;
      const handY = 178 - loadLift * 1.9;
      const rot = -(loadLift * 2 / (2 * Math.PI * r)) * 360;

      return (
        <g>
          {/* Ceiling beam */}
          <rect x={110} y={24} width={340} height={18} rx={4} fill="#334155" />

          {/* Left fixed anchor rope segment (Segment 1) */}
          <line x1={wheelX - r} y1={42} x2={wheelX - r} y2={wheelY} stroke="#059669" strokeWidth={3.5} />
          <circle cx={wheelX - r} cy={42} r={5} fill="#059669" />

          {/* Right pulling rope segment (Segment 2) */}
          <line x1={wheelX + r} y1={wheelY} x2={wheelX + r} y2={handY} stroke="#0284C7" strokeWidth={3.5} />

          {/* Movable Pulley wheel moving WITH the crate */}
          <PulleyWheel cx={wheelX} cy={wheelY} r={r} rotationDeg={rot} kind="movable" />

          {/* Hook & Heavy Crate attached directly to movable pulley axle */}
          <line x1={wheelX} y1={wheelY + 8} x2={wheelX} y2={wheelY + 42} stroke="#334155" strokeWidth={4} />
          <rect x={wheelX - 42} y={wheelY + 42} width={84} height={54} rx={6} fill="#F59E0B" fillOpacity={0.85} stroke="#92400E" strokeWidth={2.2} />
          <text x={wheelX} y={wheelY + 74} textAnchor="middle" fill="#78350F" fontSize={13} fontWeight={700}>
            重物 10N
          </text>

          {/* Hand pulling upward */}
          <circle cx={wheelX + r} cy={handY} r={8.5} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={wheelX + r + 26} y1={handY + 28} x2={wheelX + r + 26} y2={handY - 22} color="#0284C7" label="只需 5N 向上拉！" labelSide="right" />
              {/* Highlight 2 load-bearing ropes */}
              <text x={wheelX - r - 12} y={(42 + wheelY) / 2} textAnchor="end" fill="#059669" fontSize={12} fontWeight={700}>
                第1股承重(5N)
              </text>
              <text x={wheelX + r + 14} y={(handY + wheelY) / 2 + 12} textAnchor="start" fill="#059669" fontSize={12} fontWeight={700}>
                第2股承重(5N)
              </text>
              <PointMarker x={wheelX} y={wheelY} type="fulcrum" label="动滑轮(随物移动)" labelDx={-118} labelDy={-10} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={wheelX + r} y={handY} type="effort" label="用力点(费2倍距离)" labelDx={92} labelDy={-24} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={wheelX} y={wheelY + 68} type="load" label="阻力点(10N重物)" labelDx={114} labelDy={8} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 21. 滑索 / 索道动滑轮 ====================
    case 'zipline-pulley': {
      const startX = 110;
      const startY = 82;
      const endX = 460;
      const endY = 192;
      const cx = startX + (endX - startX) * progress;
      const cy = startY + (endY - startY) * progress;
      const r = 20;
      const rot = progress * 420;

      return (
        <g>
          {/* Mountain Towers */}
          <rect x={44} y={64} width={22} height={240} rx={3} fill="#64748B" />
          <rect x={494} y={178} width={22} height={126} rx={3} fill="#64748B" />

          {/* Diagonal steel cable */}
          <line x1={60} y1={72} x2={504} y2={212} stroke="#334155" strokeWidth={4} />

          {/* Moving Cable Pulley + Hanging Gondola */}
          <g>
            <PulleyWheel cx={cx} cy={cy} r={r} rotationDeg={rot} kind="movable" />
            <line x1={cx} y1={cy + 8} x2={cx} y2={cy + 46} stroke="#334155" strokeWidth={3.5} />
            <rect x={cx - 32} y={cy + 46} width={64} height={48} rx={8} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            <rect x={cx - 22} y={cy + 55} width={44} height={18} rx={3} fill="#E0F2FE" />
            <text x={cx} y={cy + 87} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>
              索道吊篮
            </text>
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={cx + 28} y1={cy - 10} x2={cx + 76} y2={cy + 6} color="#0284C7" label="沿钢缆滚动" labelSide="top" />
              <PointMarker x={cx} y={cy} type="fulcrum" label="动滑轮(随吊篮移动)" labelDx={-14} labelDy={-44} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={cx} y={cy + 70} type="load" label="阻力点(吊篮与人)" labelDx={88} labelDy={18} highlighted={isHi('load')} dimmed={isDim('load')} />
              <PointMarker x={cx + 50} y={cy + 16} type="effort" label="重力分力/牵引" labelDx={62} labelDy={-32} highlighted={isHi('effort')} dimmed={isDim('effort')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 22. 建筑塔吊滑轮组 ====================
    case 'tower-crane': {
      const topY = 74;
      const r = 18;
      const loadLift = progress * 56;
      const botY = 198 - loadLift;
      const rotTop = (loadLift * 4 / (2 * Math.PI * r)) * 360;
      const rotBot = -(loadLift * 3 / (2 * Math.PI * r)) * 360;

      // 4 load-bearing rope columns between fixed top pulleys (x=230,278) & movable bottom pulleys (x=230,278)
      return (
        <g>
          {/* Tower Crane Yellow Boom */}
          <rect x={44} y={24} width={472} height={28} rx={4} fill="#F59E0B" stroke="#92400E" strokeWidth={2.2} />
          {[70, 120, 170, 220, 270, 320, 370, 420, 470].map((gx) => (
            <line key={gx} x1={gx} y1={24} x2={gx + 28} y2={52} stroke="#92400E" strokeWidth={1.8} />
          ))}

          {/* Pulley hanger brackets */}
          <rect x={216} y={52} width={76} height={24} rx={4} fill="#475569" />

          {/* 4 Load-bearing vertical rope segments (green) */}
          <line x1={212} y1={topY} x2={212} y2={botY} stroke="#059669" strokeWidth={3} />
          <line x1={244} y1={topY} x2={244} y2={botY} stroke="#059669" strokeWidth={3} />
          <line x1={264} y1={topY} x2={264} y2={botY} stroke="#059669" strokeWidth={3} />
          <line x1={296} y1={topY} x2={296} y2={botY} stroke="#059669" strokeWidth={3} />

          {/* Free pulling cable going right to winch motor */}
          <line x1={282} y1={topY - r} x2={446} y2={topY - r} stroke="#0284C7" strokeWidth={3.2} />
          <rect x={444} y={48} width={54} height={34} rx={6} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
          <text x={471} y={69} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>卷扬机</text>

          {/* Top 2 Fixed Pulleys */}
          <PulleyWheel cx={228} cy={topY} r={r} rotationDeg={rotTop} kind="fixed" />
          <PulleyWheel cx={280} cy={topY} r={r} rotationDeg={rotTop} kind="fixed" />

          {/* Bottom 2 Movable Pulleys */}
          <PulleyWheel cx={228} cy={botY} r={r} rotationDeg={rotBot} kind="movable" />
          <PulleyWheel cx={280} cy={botY} r={r} rotationDeg={rotBot} kind="movable" />

          {/* Heavy Steel Beam Load */}
          <rect x={214} y={botY + 8} width={80} height={14} rx={4} fill="#334155" />
          <line x1={254} y1={botY + 22} x2={254} y2={botY + 46} stroke="#334155" strokeWidth={4} />
          <rect x={164} y={botY + 46} width={180} height={38} rx={5} fill="#64748B" stroke="#1E293B" strokeWidth={2.2} />
          <text x={254} y={botY + 70} textAnchor="middle" fill="#FFFFFF" fontSize={13} fontWeight={700}>
            成捆钢筋 (4股承重省力)
          </text>

          {showOverlay && (
            <g>
              <ForceArrow x1={345} y1={topY - r - 12} x2={415} y2={topY - r - 12} color="#0284C7" label="只需 1/4 拉力" labelSide="bottom" />
              <text x={148} y={(topY + botY) / 2 + 4} textAnchor="middle" fill="#059669" fontSize={12} fontWeight={700}>
                4股承重绳
              </text>
              <PointMarker x={280} y={topY} type="fulcrum" label="顶部定滑轮" labelDx={88} labelDy={24} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={471} y={65} type="effort" label="用力点(电机)" labelDx={-8} labelDy={46} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={254} y={botY} type="load" label="动滑轮+钢筋" labelDx={114} labelDy={4} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 23. 手摇升降晾衣架 ====================
    case 'drying-rack': {
      const lift = progress * 68;
      const rodY = 204 - lift;
      const crankDeg = progress * 540;

      return (
        <g>
          {/* Ceiling & Balcony Right Wall */}
          <rect x={44} y={24} width={450} height={14} fill="#CBD5E1" />
          <rect x={480} y={24} width={22} height={284} fill="#CBD5E1" />

          {/* Steel cable from wall crank -> corner fixed pulley -> ceiling fixed pulleys -> down to movable pulley on rod */}
          <line x1={454} y1={212} x2={454} y2={58} stroke="#0284C7" strokeWidth={2.6} />
          <line x1={454} y1={52} x2={166} y2={52} stroke="#0284C7" strokeWidth={2.6} />
          {/* Two vertical segments supporting movable pulley at x=254 */}
          <line x1={238} y1={58} x2={238} y2={rodY - 22} stroke="#059669" strokeWidth={2.6} />
          <line x1={270} y1={38} x2={270} y2={rodY - 22} stroke="#059669" strokeWidth={2.6} />

          {/* Ceiling & Corner Fixed Pulleys */}
          <PulleyWheel cx={454} cy={58} r={14} rotationDeg={crankDeg} kind="fixed" />
          <PulleyWheel cx={238} cy={58} r={14} rotationDeg={crankDeg} kind="fixed" />

          {/* Movable Pulley attached to Drying Rod */}
          <PulleyWheel cx={254} cy={rodY - 22} r={16} rotationDeg={-crankDeg * 0.5} kind="movable" />

          {/* Drying Rod & Hanging Shirts */}
          <line x1={254} y1={rodY - 8} x2={254} y2={rodY} stroke="#475569" strokeWidth={4} />
          <rect x={110} y={rodY} width={288} height={8} rx={4} fill="#64748B" />
          {[160, 254, 344].map((sx, idx) => (
            <g key={sx} transform={`translate(${sx}, ${rodY + 8})`}>
              <path d="M-16,12 L0,2 L16,12" fill="none" stroke="#475569" strokeWidth={2} />
              <path
                d="M-24,14 L-12,10 L12,10 L24,14 L20,30 L14,28 L14,62 L-14,62 L-14,28 L-20,30 Z"
                fill={idx === 1 ? '#38BDF8' : idx === 0 ? '#FCA5A5' : '#86EFAC'}
                stroke="#334155"
                strokeWidth={1.6}
              />
            </g>
          ))}

          {/* Wall Hand Crank */}
          <g transform="translate(466, 212)">
            <rect x={-12} y={-20} width={24} height={40} rx={5} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
            <g transform={`rotate(${crankDeg})`}>
              <line x1={0} y1={0} x2={0} y2={-26} stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
              <circle cx={0} cy={-26} r={5} fill="#F59E0B" />
            </g>
          </g>

          {showOverlay && (
            <g>
              <PointMarker x={454} y={58} type="fulcrum" label="顶座定滑轮(转向)" labelDx={-92} labelDy={26} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={466} y={212} type="effort" label="用力点(手摇器)" labelDx={-86} labelDy={42} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={254} y={rodY - 22} type="load" label="动滑轮+湿衣服" labelDx={-110} labelDy={-12} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 24. 电梯曳引滑轮系统 ====================
    case 'elevator-pulley': {
      const topX = 280;
      const topY = 66;
      const rTop = 26;
      const travel = progress * 86;
      const cabY = 198 - travel;
      const counterY = 112 + travel;
      const rot = -(travel / (2 * Math.PI * rTop)) * 360;

      return (
        <g>
          {/* Elevator Shaft Walls */}
          <rect x={112} y={24} width={336} height={284} rx={6} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={2.5} />
          <rect x={112} y={24} width={336} height={18} fill="#334155" />

          {/* Steel traction cable */}
          <line x1={182} y1={42} x2={182} y2={cabY} stroke="#059669" strokeWidth={3} />
          <line x1={214} y1={cabY} x2={topX - rTop} y2={topY} stroke="#059669" strokeWidth={3} />
          <line x1={topX + rTop} y1={topY} x2={topX + rTop} y2={counterY} stroke="#0284C7" strokeWidth={3} />

          <PulleyWheel cx={topX} cy={topY} r={rTop} rotationDeg={rot} kind="fixed" />
          <PulleyWheel cx={198} cy={cabY} r={16} rotationDeg={-rot * 0.8} kind="movable" />

          <rect x={156} y={cabY + 18} width={84} height={74} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2.4} />
          <line x1={198} y1={cabY + 18} x2={198} y2={cabY + 92} stroke="#0284C7" strokeWidth={1.6} />
          <text x={198} y={cabY + 60} textAnchor="middle" fill="#0369A1" fontSize={12} fontWeight={700}>
            电梯轿厢
          </text>

          <rect x={topX + rTop - 22} y={counterY} width={44} height={74} rx={4} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
          <text x={topX + rTop} y={counterY + 42} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>
            对重块
          </text>

          {showOverlay && (
            <g>
              <ForceArrow x1={134} y1={cabY + 68} x2={134} y2={cabY + 22} color="#DC2626" label="上升" labelSide="left" />
              <ForceArrow x1={topX + rTop + 34} y1={counterY + 16} x2={topX + rTop + 34} y2={counterY + 62} color="#0284C7" label="下降帮忙" labelSide="right" />
              <PointMarker x={topX} y={topY} type="fulcrum" label="顶部曳引定滑轮" labelDx={112} labelDy={-12} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={topX + rTop} y={counterY + 36} type="effort" label="对重+电机" labelDx={88} labelDy={26} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={198} y={cabY} type="load" label="轿顶动滑轮" labelDx={-92} labelDy={-24} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 25. 健身房高位下拉器 ====================
    case 'gym-lat-pulldown': {
      const travel = progress * 86;
      const barY = 114 + travel;
      const stackY = 204 - travel;
      const rot = (travel / (2 * Math.PI * 18)) * 360;

      return (
        <g>
          {/* Steel Gym Frame */}
          <rect x={126} y={40} width={290} height={16} rx={4} fill="#334155" />
          <rect x={144} y={56} width={16} height={240} fill="#475569" />
          <rect x={100} y={292} width={360} height={14} rx={4} fill="#334155" />
          {/* Seat */}
          <rect x={312} y={248} width={84} height={14} rx={5} fill="#0284C7" />
          <rect x={346} y={262} width={14} height={30} fill="#475569" />

          {/* Steel Cable over two top fixed pulleys */}
          <line x1={194} y1={68} x2={194} y2={stackY} stroke="#DC2626" strokeWidth={3} />
          <line x1={212} y1={50} x2={354} y2={50} stroke="#0284C7" strokeWidth={3} />
          <line x1={354} y1={68} x2={354} y2={barY} stroke="#0284C7" strokeWidth={3} />

          {/* Two Top Fixed Pulleys */}
          <PulleyWheel cx={212} cy={68} r={18} rotationDeg={rot} kind="fixed" />
          <PulleyWheel cx={336} cy={68} r={18} rotationDeg={rot} kind="fixed" />

          {/* Weight Stack rising on left guide */}
          <g transform={`translate(160, ${stackY})`}>
            {[0, 18, 36, 54].map((dy) => (
              <rect key={dy} x={0} y={dy} width={68} height={15} rx={3} fill="#475569" stroke="#1E293B" strokeWidth={1.6} />
            ))}
            <text x={34} y={40} textAnchor="middle" fill="#FFFFFF" fontSize={10} fontWeight={700}>
              配重片
            </text>
          </g>

          {/* Wide Lat Pull Bar */}
          <g transform={`translate(354, ${barY})`}>
            <path d="M-54,12 L-34,0 L34,0 L54,12" fill="none" stroke="#0F172A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {showOverlay && (
            <g>
              <ForceArrow x1={426} y1={barY - 12} x2={426} y2={barY + 38} color="#0284C7" label="双手下拉" labelSide="right" />
              <ForceArrow x1={122} y1={stackY + 56} x2={122} y2={stackY + 6} color="#DC2626" label="配重上升" labelSide="left" />
              <PointMarker x={336} y={68} type="fulcrum" label="顶部定滑轮(改向)" labelDx={72} labelDy={-24} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={354} y={barY} type="effort" label="用力点(下拉杆)" labelDx={62} labelDy={-22} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={194} y={stackY + 34} type="load" label="阻力点(配重片)" labelDx={-68} labelDy={-44} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 26. 百叶窗拉绳定滑轮 ====================
    case 'blinds-pulley': {
      const pull = progress * 116;
      const bottomY = 266 - pull;
      const handY = 124 + pull;
      const rot = (pull / (2 * Math.PI * 16)) * 360;
      const slats = 8;

      return (
        <g>
          {/* Window Frame */}
          <rect x={118} y={64} width={274} height={224} rx={4} fill="#F0F9FF" stroke="#94A3B8" strokeWidth={2.5} />
          {/* Top Headrail Box */}
          <rect x={112} y={48} width={302} height={26} rx={4} fill="#475569" />

          {/* Venetian Blind Slats stacking upward as cord is pulled */}
          {Array.from({ length: slats }).map((_, idx) => {
            const ratio = (idx + 1) / slats;
            const sy = 76 + ratio * (bottomY - 76);
            return (
              <rect
                key={idx}
                x={124}
                y={sy - 6}
                width={262}
                height={10}
                rx={2}
                fill="#FEF3C7"
                stroke="#D97706"
                strokeWidth={1.5}
              />
            );
          })}

          {/* Pull cord running over fixed pulley inside top box */}
          <line x1={254} y1={60} x2={254} y2={bottomY} stroke="#DC2626" strokeWidth={2.4} />
          <line x1={254} y1={52} x2={408} y2={52} stroke="#0284C7" strokeWidth={2.4} />
          <line x1={422} y1={64} x2={422} y2={284} stroke="#0284C7" strokeWidth={2.8} />

          {/* Fixed Turning Pulley */}
          <PulleyWheel cx={408} cy={64} r={15} rotationDeg={rot} kind="fixed" />

          {/* Cord Tassel Hand Pull */}
          <circle cx={422} cy={handY} r={8} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={448} y1={handY - 14} x2={448} y2={handY + 36} color="#0284C7" label="向下拉绳" labelSide="right" />
              <ForceArrow x1={92} y1={bottomY + 12} x2={92} y2={bottomY - 38} color="#DC2626" label="叶片收起" labelSide="left" />
              <PointMarker x={408} y={64} type="fulcrum" label="盒内定滑轮" labelDx={16} labelDy={-38} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={422} y={handY} type="effort" label="用力点" labelDx={58} labelDy={-22} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={254} y={bottomY} type="load" label="阻力点(百叶窗底杆)" labelDx={0} labelDy={26} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 27. 装修吊沙袋动滑轮吊钩 ====================
    case 'hoist-hook': {
      const wx = 278;
      const r = 24;
      const lift = progress * 68;
      const wy = 204 - lift;
      const rot = -(lift * 2 / (2 * Math.PI * r)) * 360;

      return (
        <g>
          {/* Balcony Steel Boom & Small Electric Winch */}
          <rect x={80} y={32} width={356} height={18} rx={4} fill="#334155" />
          <rect x={286} y={48} width={66} height={32} rx={6} fill="#0284C7" stroke="#0369A1" strokeWidth={2} />
          <text x={319} y={69} textAnchor="middle" fill="#FFFFFF" fontSize={11} fontWeight={700}>小吊机</text>

          {/* Left Fixed Cable Anchor (Segment 1) */}
          <line x1={wx - r} y1={50} x2={wx - r} y2={wy} stroke="#059669" strokeWidth={3.2} />
          <circle cx={wx - r} cy={50} r={5} fill="#059669" />

          {/* Right Winch Cable Pulling Up (Segment 2) */}
          <line x1={wx + r} y1={80} x2={wx + r} y2={wy} stroke="#0284C7" strokeWidth={3.2} />

          {/* Movable Hook Pulley */}
          <PulleyWheel cx={wx} cy={wy} r={r} rotationDeg={rot} kind="movable" />

          {/* Heavy Renovation Sandbag */}
          <line x1={wx} y1={wy + 8} x2={wx} y2={wy + 38} stroke="#334155" strokeWidth={4} />
          <path
            d={`M${wx - 36},${wy + 40} Q${wx - 44},${wy + 94} ${wx},${wy + 96} Q${wx + 44},${wy + 94} ${wx + 36},${wy + 40} Z`}
            fill="#D97706"
            fillOpacity={0.82}
            stroke="#78350F"
            strokeWidth={2.2}
          />
          <text x={wx} y={wy + 74} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={700}>
            装修沙袋
          </text>

          {showOverlay && (
            <g>
              <ForceArrow x1={wx + r + 24} y1={wy - 10} x2={wx + r + 24} y2={wy - 58} color="#0284C7" label="双绳省一半力！" labelSide="right" />
              <text x={wx - r - 12} y={(50 + wy) / 2} textAnchor="end" fill="#059669" fontSize={12} fontWeight={700}>
                第1股分担
              </text>
              <PointMarker x={wx} y={wy} type="fulcrum" label="动滑轮吊钩" labelDx={-108} labelDy={-4} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={319} y={64} type="effort" label="用力点(小吊机)" labelDx={88} labelDy={-4} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={wx} y={wy + 70} type="load" label="阻力点(沙袋)" labelDx={104} labelDy={6} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }

    // ==================== 28. 帆船升帆滑轮组 ====================
    case 'sailboat-pulley':
    default: {
      const mastX = 248;
      const topY = 58;
      const sailTopY = 178 - progress * 92;
      const rot = progress * 460;

      return (
        <g>
          {/* Ocean Waves */}
          <rect x={30} y={266} width={500} height={46} rx={8} fill="#E0F2FE" />
          <path d="M30,270 Q70,258 110,270 T190,270 T270,270 T350,270 T430,270 T530,270" fill="none" stroke="#38BDF8" strokeWidth={2.5} />

          {/* Sailboat Hull */}
          <path d="M126,244 L432,244 L398,278 L156,278 Z" fill="#0369A1" stroke="#0F172A" strokeWidth={2.2} />
          {/* Tall Mast */}
          <rect x={mastX - 6} y={46} width={12} height={198} fill="#92400E" />
          {/* Boom */}
          <rect x={mastX + 6} y={214} width={154} height={8} rx={3} fill="#B45309" />

          {/* Rising White Triangular Sail */}
          <polygon
            points={`${mastX + 12},${sailTopY} ${mastX + 154},214 ${mastX + 12},214`}
            fill="#FFFFFF"
            stroke="#0284C7"
            strokeWidth={2.2}
          />

          {/* Multi-rope Pulley System lines */}
          <line x1={mastX + 14} y1={topY} x2={mastX + 14} y2={sailTopY} stroke="#059669" strokeWidth={2.6} />
          <line x1={mastX + 26} y1={topY} x2={mastX + 26} y2={sailTopY} stroke="#059669" strokeWidth={2.6} />
          {/* Redirected halyard to sailor on deck left */}
          <line x1={mastX - 14} y1={topY} x2={166} y2={224} stroke="#0284C7" strokeWidth={2.8} />

          {/* Top Fixed Pulley + Sail Head Movable Pulley */}
          <PulleyWheel cx={mastX + 8} cy={topY} r={16} rotationDeg={rot} kind="fixed" />
          <PulleyWheel cx={mastX + 20} cy={sailTopY} r={14} rotationDeg={-rot * 0.6} kind="movable" />

          {/* Sailor pull point on deck */}
          <circle cx={166} cy={224} r={8} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />

          {showOverlay && (
            <g>
              <ForceArrow x1={180} y1={196} x2={156} y2={236} color="#0284C7" label="水手拉帆绳" labelSide="left" />
              <ForceArrow x1={mastX + 94} y1={sailTopY + 52} x2={mastX + 94} y2={sailTopY + 8} color="#DC2626" label="大船帆升起" labelSide="right" />
              <PointMarker x={mastX + 8} y={topY} type="fulcrum" label="桅顶定滑轮" labelDx={96} labelDy={-12} highlighted={isHi('fulcrum')} dimmed={isDim('fulcrum')} />
              <PointMarker x={166} y={224} type="effort" label="用力点(水手)" labelDx={-58} labelDy={-24} highlighted={isHi('effort')} dimmed={isDim('effort')} />
              <PointMarker x={mastX + 20} y={sailTopY} type="load" label="动滑轮+船帆" labelDx={110} labelDy={-16} highlighted={isHi('load')} dimmed={isDim('load')} />
            </g>
          )}
        </g>
      );
    }
  }
};

