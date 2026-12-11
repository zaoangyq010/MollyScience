import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Pause, Play, RotateCcw } from 'lucide-react';
import { PulleyWheel } from './diagrams/DiagramPrimitives';

type PulleyMode = 'fixed' | 'movable' | 'system-2' | 'system-4';

const PULLEY_MODES: Record<
  PulleyMode,
  {
    name: string;
    ropes: number;
    changesDirection: boolean;
    summary: string;
    leverSecret: string;
  }
> = {
  fixed: {
    name: '定滑轮 (1股)',
    ropes: 1,
    changesDirection: true,
    summary: '轴固定不动。向下拉绳就能提起重物（改变用力方向），但拉力等于物重，不省力也不费距离。',
    leverSecret: '定滑轮本质是【等臂杠杆】：支点在轮心，左右力臂都是半径 r，所以不省力！',
  },
  movable: {
    name: '动滑轮 (2股)',
    ropes: 2,
    changesDirection: false,
    summary: '滑轮随重物一起上升。2股绳子共同承重，省一半力！但手拉绳子的距离是重物上升高度的 2 倍。',
    leverSecret: '动滑轮本质是【省力杠杆】：支点在固定绳一侧边缘，用力臂=直径 2r，阻力臂=半径 r，刚好省一半力！',
  },
  'system-2': {
    name: '滑轮组 (2股承重)',
    ropes: 2,
    changesDirection: true,
    summary: '1个定滑轮 + 1个动滑轮组合！既能向下拉（改变方向），又能用 2 股绳子省一半力！',
    leverSecret: '定滑轮负责把拉绳方向转向下，动滑轮负责分担一半重量，强强联合！',
  },
  'system-4': {
    name: '滑轮组 (4股承重)',
    ropes: 4,
    changesDirection: true,
    summary: '2个定滑轮 + 2个动滑轮组合！4 股绳子共同分担重物，只需 1/4 的拉力，但拉绳距离是升起高度的 4 倍！',
    leverSecret: '绕在动滑轮上的绳子有 4 股，每增加一股承重绳，省力就更多，但要拉更长的绳子！',
  },
};

export const PulleyLab: React.FC = () => {
  const [mode, setMode] = useState<PulleyMode>('movable');
  const [weight, setWeight] = useState<number>(40); // Newtons
  const [pullProgress, setPullProgress] = useState<number>(0.45);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [showLeverSecret, setShowLeverSecret] = useState<boolean>(false);

  const info = PULLEY_MODES[mode];
  const pullForce = weight / info.ropes;
  const liftCm = Math.round(pullProgress * 40); // 0 to 40 cm
  const ropeTravelCm = liftCm * info.ropes;

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let start: number | null = null;
    const cycleMs = 3600;
    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = (now - start) % cycleMs;
      const val = 0.5 - 0.46 * Math.cos((elapsed / cycleMs) * Math.PI * 2);
      setPullProgress(val);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, mode]);

  // Animated geometry
  const liftPx = pullProgress * 74;
  const ropePx = liftPx * info.ropes;
  const r = 24;
  const rot = (ropePx / (2 * Math.PI * r)) * 360;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 mb-1">
            互动实验台 · 观察弹簧测力计读数与拉绳距离的变化规律
          </div>
          <h2 className="text-xl font-bold text-slate-900">滑轮与滑轮组原理实验台</h2>
        </div>

        {/* Mode Segmented Buttons */}
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {(Object.keys(PULLEY_MODES) as PulleyMode[]).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setMode(key);
                  setPullProgress(0.35);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {PULLEY_MODES[key].name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Interactive Canvas */}
        <div className="lg:col-span-7 p-5 sm:p-6 bg-slate-50/40 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between gap-4">
          <div className="w-full aspect-[620/360] bg-white border border-slate-200 rounded-xl overflow-hidden">
            <svg viewBox="0 0 620 360" className="w-full h-full blueprint-grid select-none">
              {/* Top Support Ceiling Beam */}
              <rect x={70} y={20} width={440} height={16} rx={4} fill="#334155" />

              {/* Left Height Ruler for Object Lift */}
              <g transform="translate(46, 120)">
                <line x1={0} y1={0} x2={0} y2={190} stroke="#CBD5E1" strokeWidth={2} />
                <text x={0} y={-10} textAnchor="middle" fill="#64748B" fontSize={11} fontWeight={600}>
                  升起高度
                </text>
                <line
                  x1={-8}
                  y1={170 - liftPx}
                  x2={8}
                  y2={170 - liftPx}
                  stroke="#DC2626"
                  strokeWidth={3}
                />
                <text
                  x={12}
                  y={174 - liftPx}
                  fill="#DC2626"
                  fontSize={11}
                  fontWeight={700}
                >
                  {liftCm}cm
                </text>
              </g>

              {/* MODE 1: FIXED PULLEY */}
              {mode === 'fixed' && (() => {
                const wx = 260;
                const wy = 78;
                const boxY = 236 - liftPx;
                const scaleY = 128 + liftPx;
                return (
                  <g>
                    <line x1={wx} y1={36} x2={wx} y2={wy} stroke="#475569" strokeWidth={5} />
                    <line x1={wx - r} y1={wy} x2={wx - r} y2={boxY} stroke="#DC2626" strokeWidth={3.2} />
                    <line x1={wx + r} y1={wy} x2={wx + r} y2={scaleY} stroke="#0284C7" strokeWidth={3.2} />
                    <PulleyWheel cx={wx} cy={wy} r={r} rotationDeg={rot} kind="fixed" />

                    {/* Heavy Weight */}
                    <rect x={wx - r - 34} y={boxY} width={68} height={52} rx={6} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
                    <text x={wx - r} y={boxY + 31} textAnchor="middle" fill="#78350F" fontSize={13} fontWeight={700}>
                      {weight} N
                    </text>

                    {/* Spring Dynamometer pulling DOWN */}
                    <g transform={`translate(${wx + r}, ${scaleY})`}>
                      <rect x={-18} y={0} width={36} height={68} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                      <text x={0} y={24} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight={700}>
                        测力计
                      </text>
                      <text x={0} y={48} textAnchor="middle" fill="#0284C7" fontSize={14} fontWeight={700}>
                        {pullForce}N
                      </text>
                      <line x1={0} y1={68} x2={0} y2={88} stroke="#0284C7" strokeWidth={3} />
                      <polygon points="0,96 -6,84 6,84" fill="#0284C7" />
                    </g>

                    {/* Secret Lever Overlay */}
                    {showLeverSecret && (
                      <g>
                        <line x1={wx - r} y1={wy} x2={wx + r} y2={wy} stroke="#D97706" strokeWidth={4} />
                        <polygon points={`${wx},${wy - 8} ${wx + 8},${wy + 7} ${wx - 8},${wy + 7}`} fill="#D97706" />
                        <text x={wx} y={wy - 34} textAnchor="middle" fill="#B45309" fontSize={12} fontWeight={700}>
                          隐藏等臂杠杆：左臂 r = 右臂 r
                        </text>
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* MODE 2: MOVABLE PULLEY */}
              {mode === 'movable' && (() => {
                const wx = 280;
                const wy = 218 - liftPx;
                const scaleY = Math.max(54, 186 - liftPx * 1.65);
                return (
                  <g>
                    {/* Anchor rope (Segment 1) */}
                    <line x1={wx - r} y1={36} x2={wx - r} y2={wy} stroke="#059669" strokeWidth={3.2} />
                    <circle cx={wx - r} cy={36} r={5} fill="#059669" />
                    {/* Pulling rope (Segment 2) */}
                    <line x1={wx + r} y1={wy} x2={wx + r} y2={scaleY + 64} stroke="#059669" strokeWidth={3.2} />

                    <text x={wx - r - 12} y={(36 + wy) / 2} textAnchor="end" fill="#059669" fontSize={12} fontWeight={700}>
                      第1股 ({pullForce}N)
                    </text>
                    <text x={wx + r + 24} y={(scaleY + 64 + wy) / 2 + 12} textAnchor="start" fill="#059669" fontSize={12} fontWeight={700}>
                      第2股 ({pullForce}N)
                    </text>

                    {/* Movable wheel */}
                    <PulleyWheel cx={wx} cy={wy} r={r} rotationDeg={-rot} kind="movable" />

                    {/* Weight hanging on movable axle */}
                    <line x1={wx} y1={wy + 8} x2={wx} y2={wy + 40} stroke="#334155" strokeWidth={4} />
                    <rect x={wx - 38} y={wy + 40} width={76} height={52} rx={6} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
                    <text x={wx} y={wy + 71} textAnchor="middle" fill="#78350F" fontSize={13} fontWeight={700}>
                      {weight} N
                    </text>

                    {/* Spring Dynamometer pulling UP */}
                    <g transform={`translate(${wx + r}, ${scaleY})`}>
                      <polygon points="0,-16 -6,-4 6,-4" fill="#0284C7" />
                      <rect x={-18} y={0} width={36} height={64} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                      <text x={0} y={24} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight={700}>
                        测力计
                      </text>
                      <text x={0} y={46} textAnchor="middle" fill="#0284C7" fontSize={14} fontWeight={700}>
                        {pullForce}N
                      </text>
                    </g>

                    {/* Secret Lever Overlay */}
                    {showLeverSecret && (
                      <g>
                        <line x1={wx - r} y1={wy} x2={wx + r} y2={wy} stroke="#D97706" strokeWidth={4} />
                        <polygon points={`${wx - r},${wy - 8} ${wx - r + 8},${wy + 7} ${wx - r - 8},${wy + 7}`} fill="#D97706" />
                        <text x={wx} y={wy - 34} textAnchor="middle" fill="#B45309" fontSize={12} fontWeight={700}>
                          隐藏省力杠杆：支点在左边缘，动力臂=2r，阻力臂=r！
                        </text>
                      </g>
                    )}
                  </g>
                );
              })()}

              {/* MODE 3: 2-ROPE PULLEY SYSTEM */}
              {mode === 'system-2' && (() => {
                const topX = 280;
                const topY = 76;
                const botY = 224 - liftPx;
                const scaleY = 104 + liftPx * 1.45;
                return (
                  <g>
                    <line x1={topX} y1={36} x2={topX} y2={topY} stroke="#475569" strokeWidth={5} />
                    {/* Anchor from top pulley frame bottom -> movable left */}
                    <line x1={topX - r} y1={topY + 26} x2={topX - r} y2={botY} stroke="#059669" strokeWidth={3.2} />
                    {/* Movable right -> fixed left/right -> down to scale */}
                    <line x1={topX + r} y1={botY} x2={topX + r} y2={topY} stroke="#059669" strokeWidth={3.2} />
                    {/* Free pulling rope going down on far right */}
                    <line x1={topX + r} y1={topY - r} x2={topX + 94} y2={topY - r} stroke="#0284C7" strokeWidth={3.2} />
                    <line x1={topX + 94 + 14} y1={topY - 8} x2={topX + 94 + 14} y2={scaleY} stroke="#0284C7" strokeWidth={3.2} />

                    <text x={topX - r - 12} y={(topY + botY) / 2 + 12} textAnchor="end" fill="#059669" fontSize={12} fontWeight={700}>
                      第1股
                    </text>
                    <text x={topX + r + 10} y={(topY + botY) / 2 + 12} textAnchor="start" fill="#059669" fontSize={12} fontWeight={700}>
                      第2股
                    </text>

                    <PulleyWheel cx={topX} cy={topY} r={r} rotationDeg={rot} kind="fixed" />
                    <PulleyWheel cx={topX + 94} cy={topY - 8} r={15} rotationDeg={rot * 1.4} kind="fixed" />
                    <PulleyWheel cx={topX} cy={botY} r={r} rotationDeg={-rot * 0.6} kind="movable" />

                    {/* Weight */}
                    <line x1={topX} y1={botY + 8} x2={topX} y2={botY + 38} stroke="#334155" strokeWidth={4} />
                    <rect x={topX - 38} y={botY + 38} width={76} height={50} rx={6} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
                    <text x={topX} y={botY + 68} textAnchor="middle" fill="#78350F" fontSize={13} fontWeight={700}>
                      {weight} N
                    </text>

                    {/* Spring Dynamometer pulling DOWN */}
                    <g transform={`translate(${topX + 108}, ${scaleY})`}>
                      <rect x={-18} y={0} width={36} height={62} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                      <text x={0} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight={700}>
                        测力计
                      </text>
                      <text x={0} y={44} textAnchor="middle" fill="#0284C7" fontSize={14} fontWeight={700}>
                        {pullForce}N
                      </text>
                      <line x1={0} y1={62} x2={0} y2={80} stroke="#0284C7" strokeWidth={3} />
                      <polygon points="0,88 -6,76 6,76" fill="#0284C7" />
                    </g>
                  </g>
                );
              })()}

              {/* MODE 4: 4-ROPE PULLEY SYSTEM */}
              {mode === 'system-4' && (() => {
                const topY = 74;
                const botY = 224 - liftPx;
                const scaleY = 92 + liftPx * 1.65;
                const r4 = 18;
                return (
                  <g>
                    <rect x={210} y={36} width={96} height={24} rx={4} fill="#475569" />
                    {/* 4 green load-bearing ropes */}
                    {[212, 246, 268, 302].map((rx, idx) => (
                      <g key={rx}>
                        <line x1={rx} y1={topY} x2={rx} y2={botY} stroke="#059669" strokeWidth={3} />
                        <text
                          x={rx}
                          y={(topY + botY) / 2 + 4}
                          textAnchor="middle"
                          fill="#047857"
                          fontSize={10}
                          fontWeight={700}
                        >
                          {idx + 1}
                        </text>
                      </g>
                    ))}
                    {/* Free end to side fixed redirection pulley -> down to dynamometer */}
                    <line x1={286} y1={topY - r4} x2={396} y2={topY - r4} stroke="#0284C7" strokeWidth={3} />
                    <line x1={396 + 15} y1={topY - 4} x2={396 + 15} y2={scaleY} stroke="#0284C7" strokeWidth={3} />

                    <PulleyWheel cx={230} cy={topY} r={r4} rotationDeg={rot} kind="fixed" />
                    <PulleyWheel cx={284} cy={topY} r={r4} rotationDeg={rot} kind="fixed" />
                    <PulleyWheel cx={396} cy={topY - 4} r={15} rotationDeg={rot * 1.2} kind="fixed" />

                    <PulleyWheel cx={230} cy={botY} r={r4} rotationDeg={-rot * 0.7} kind="movable" />
                    <PulleyWheel cx={284} cy={botY} r={r4} rotationDeg={-rot * 0.7} kind="movable" />

                    {/* Weight */}
                    <rect x={218} y={botY + 8} width={78} height={14} rx={4} fill="#334155" />
                    <line x1={257} y1={botY + 22} x2={257} y2={botY + 42} stroke="#334155" strokeWidth={4} />
                    <rect x={212} y={botY + 42} width={90} height={48} rx={6} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
                    <text x={257} y={botY + 71} textAnchor="middle" fill="#78350F" fontSize={13} fontWeight={700}>
                      重物 {weight} N
                    </text>

                    {/* Spring Dynamometer */}
                    <g transform={`translate(411, ${scaleY})`}>
                      <rect x={-20} y={0} width={40} height={62} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                      <text x={0} y={22} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight={700}>
                        测力计
                      </text>
                      <text x={0} y={44} textAnchor="middle" fill="#0284C7" fontSize={13.5} fontWeight={700}>
                        {pullForce}N
                      </text>
                      <line x1={0} y1={62} x2={0} y2={80} stroke="#0284C7" strokeWidth={3} />
                      <polygon points="0,88 -6,76 6,76" fill="#0284C7" />
                    </g>
                  </g>
                );
              })()}
            </svg>
          </div>

          {/* Playback & Pull Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? '暂停拉绳' : '自动拉绳演示'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setPullProgress(0);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                放回底部
              </button>
            </div>

            {(mode === 'fixed' || mode === 'movable') && (
              <button
                type="button"
                onClick={() => setShowLeverSecret((s) => !s)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showLeverSecret
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {showLeverSecret ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showLeverSecret ? '关闭隐藏杠杆透视' : '揭秘：滑轮里的隐藏杠杆'}
              </button>
            )}
          </div>
        </div>

        {/* Right Telemetry & Sliders Panel */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
          {/* Live numeric readings */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="text-xs text-slate-500">测力计拉力 F</div>
              <div className="font-mono tabular-nums text-2xl font-bold text-[#0284C7] mt-1">
                {pullForce} N
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                = {weight}N ÷ {info.ropes}股绳
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <div className="text-xs text-slate-500">省力 vs 距离</div>
              <div className="font-mono tabular-nums text-2xl font-bold text-emerald-600 mt-1">
                {info.ropes === 1 ? '不省力' : `省 ${Math.round((1 - 1 / info.ropes) * 100)}%`}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {info.changesDirection ? '能改变用力方向' : '不能改变用力方向'}
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="space-y-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="pulley-pull" className="font-medium text-slate-700">
                  拉动绳子（观察重物上升与拉绳长度）
                </label>
                <span className="font-mono tabular-nums font-bold text-[#0284C7]">
                  已拉 {ropeTravelCm} cm
                </span>
              </div>
              <input
                id="pulley-pull"
                type="range"
                min={0}
                max={100}
                value={Math.round(pullProgress * 100)}
                onChange={(e) => {
                  setIsPlaying(false);
                  setPullProgress(Number(e.target.value) / 100);
                }}
                className="w-full lab-slider"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="pulley-weight" className="font-medium text-slate-700">
                  重物重力 G
                </label>
                <span className="font-mono tabular-nums font-bold text-amber-700">{weight} N</span>
              </div>
              <input
                id="pulley-weight"
                type="range"
                min={20}
                max={100}
                step={20}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full lab-slider"
              />
            </div>
          </div>

          {/* Visual Distance Comparison Bars */}
          <div className="space-y-2.5">
            <div className="text-sm font-bold text-slate-900">
              省力一定费距离：拉绳长度 vs 物体上升高度
            </div>
            <div className="space-y-2 text-xs">
              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>重物上升高度 h</span>
                  <span className="font-mono tabular-nums font-semibold text-red-600">{liftCm} cm</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full transition-all duration-150"
                    style={{ width: `${(liftCm / 160) * 100}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-slate-700 mb-1">
                  <span>手拉绳子移动距离 s = {info.ropes} × h</span>
                  <span className="font-mono tabular-nums font-semibold text-[#0284C7]">
                    {ropeTravelCm} cm
                  </span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0284C7] rounded-full transition-all duration-150"
                    style={{ width: `${(ropeTravelCm / 160) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Summary & Hidden Lever Connection */}
          <div className="space-y-2.5">
            <p className="text-sm text-slate-700 leading-relaxed">{info.summary}</p>
            <div className="bg-amber-50/80 border border-amber-200 rounded-xl px-4 py-3 text-xs sm:text-sm text-amber-950 leading-relaxed">
              <span className="font-bold text-amber-800">杠杆与滑轮的秘密联系：</span>
              {info.leverSecret}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
