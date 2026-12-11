import React, { useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';

type LabSubMode = 'wheel-axle' | 'inclined-plane';

export const WheelSlopeLab: React.FC = () => {
  const [subMode, setSubMode] = useState<LabSubMode>('wheel-axle');

  // Wheel & Axle state
  const [wheelRadius, setWheelRadius] = useState<number>(4); // cm (2=细柄, 4=粗柄, 8=大方向盘)
  const [axleRadius, setAxleRadius] = useState<number>(1); // cm
  const [axleLoad, setAxleLoad] = useState<number>(24); // N
  const [wheelSpin, setWheelSpin] = useState<number>(35); // % of 360 deg
  const [showHiddenLever, setShowHiddenLever] = useState<boolean>(true);

  const requiredWheelForce = (axleLoad * axleRadius) / wheelRadius;
  const wheelAdvantage = wheelRadius / axleRadius;

  // Inclined Plane & Screw Thread state
  const [rampLength, setRampLength] = useState<number>(6); // m (2=陡坡/粗螺纹 ... 8=缓坡/细螺纹)
  const [rampHeight, setRampHeight] = useState<number>(2); // m
  const [crateWeight, setCrateWeight] = useState<number>(40); // N
  const [rampProgress, setRampProgress] = useState<number>(45); // 0 to 100

  const requiredRampForce = (crateWeight * rampHeight) / rampLength;
  const threadCount = Math.round(rampLength * 1.5); // more length = denser fine threads
  const slopeLabel =
    rampLength >= 6
      ? '平缓长斜坡 ≈ 细密螺纹（非常省力，转圈/路程较长）'
      : rampLength >= 4
      ? '中等斜坡 ≈ 中等螺纹（适度省力与速度平衡）'
      : '陡峭短斜坡 ≈ 粗疏螺纹（较费力，但拧入/到达更快）';

  // Wheel & Axle geometry
  const wCx = 250;
  const wCy = 172;
  const rPx = 18 + wheelRadius * 13;
  const aPx = 14 + axleRadius * 12;
  const spinDeg = (wheelSpin / 100) * 360;

  // Ramp geometry in 620 x 340
  const baseRightX = 390;
  const baseY = 276;
  const topY = baseY - rampHeight * 62;
  const baseLeftX = baseRightX - rampLength * 38;
  const crateT = rampProgress / 100;
  const crateX = baseLeftX + (baseRightX - baseLeftX) * crateT;
  const crateY = baseY + (topY - baseY) * crateT;
  const rampAngleDeg = (Math.atan2(topY - baseY, baseRightX - baseLeftX) * 180) / Math.PI;

  return (
    <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Lab Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 mb-1">
            互动实验台 · 亲手对比粗柄/细柄螺丝刀与细螺纹/粗螺纹的省力奥秘
          </div>
          <h2 className="text-xl font-bold text-slate-900">轮轴与斜面对比实验台</h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setSubMode('wheel-axle')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'wheel-axle'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ⊕ 轮轴实验（粗柄 vs 细柄）
          </button>
          <button
            type="button"
            onClick={() => setSubMode('inclined-plane')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subMode === 'inclined-plane'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ⊿ 斜面与螺纹实验（细纹 vs 粗纹）
          </button>
        </div>
      </div>

      {/* ==================== TAB 1: WHEEL & AXLE LAB ==================== */}
      {subMode === 'wheel-axle' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Canvas */}
          <div className="lg:col-span-7 p-5 sm:p-6 bg-slate-50/40 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between gap-4">
            <div className="w-full aspect-[620/340] bg-white border border-slate-200 rounded-xl overflow-hidden">
              <svg viewBox="0 0 620 340" className="w-full h-full blueprint-grid select-none">
                {/* Concentric Wheel & Axle */}
                <g transform={`translate(${wCx}, ${wCy})`}>
                  {/* Outer Wheel (Handle / Steering Wheel) */}
                  <g transform={`rotate(${spinDeg})`}>
                    <circle
                      cx={0}
                      cy={0}
                      r={rPx}
                      fill="#0D9488"
                      fillOpacity={0.14}
                      stroke="#0D9488"
                      strokeWidth={4}
                    />
                    {[0, 90, 180, 270].map((a) => (
                      <line
                        key={a}
                        x1={0}
                        y1={0}
                        x2={Math.cos((a * Math.PI) / 180) * rPx}
                        y2={Math.sin((a * Math.PI) / 180) * rPx}
                        stroke="#0D9488"
                        strokeWidth={2}
                        strokeOpacity={0.4}
                      />
                    ))}
                    <circle cx={rPx} cy={0} r={7} fill="#0284C7" stroke="#FFFFFF" strokeWidth={2} />

                    {/* Inner Axle (Metal Rod) */}
                    <circle
                      cx={0}
                      cy={0}
                      r={aPx}
                      fill="#64748B"
                      fillOpacity={0.3}
                      stroke="#334155"
                      strokeWidth={3}
                    />
                    <circle cx={-aPx} cy={0} r={5.5} fill="#DC2626" stroke="#FFFFFF" strokeWidth={1.8} />
                  </g>

                  {/* Tangential Force Vectors */}
                  {/* Left: Load hanging from Axle */}
                  <line x1={-aPx} y1={0} x2={-aPx} y2={112} stroke="#DC2626" strokeWidth={3} />
                  <rect x={-aPx - 28} y={112} width={56} height={36} rx={5} fill="#DC2626" />
                  <text x={-aPx} y={135} textAnchor="middle" fill="#FFFFFF" fontSize={12} fontWeight={700}>
                    {axleLoad}N
                  </text>

                  {/* Right: Effort pulling down on Wheel rim */}
                  <line x1={rPx} y1={0} x2={rPx} y2={92} stroke="#0284C7" strokeWidth={3} />
                  <rect x={rPx - 32} y={92} width={64} height={44} rx={6} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                  <text x={rPx} y={110} textAnchor="middle" fill="#0369A1" fontSize={10} fontWeight={700}>
                    所需拉力
                  </text>
                  <text x={rPx} y={128} textAnchor="middle" fill="#0284C7" fontSize={13} fontWeight={700}>
                    {requiredWheelForce.toFixed(1)}N
                  </text>

                  {/* Hidden Lever Overlay */}
                  {showHiddenLever && (
                    <g>
                      <line x1={-aPx} y1={0} x2={rPx} y2={0} stroke="#D97706" strokeWidth={4} />
                      <polygon points="0,-8 8,7 -8,7" fill="#D97706" stroke="#FFFFFF" strokeWidth={1.5} />
                      <text x={rPx / 2} y={-12} textAnchor="middle" fill="#0284C7" fontSize={11.5} fontWeight={700}>
                        用力臂 R={wheelRadius}cm
                      </text>
                      <text x={-aPx - 48} y={-14} textAnchor="middle" fill="#DC2626" fontSize={11.5} fontWeight={700}>
                        阻力臂 r={axleRadius}cm
                      </text>
                    </g>
                  )}
                </g>

                {/* Right-side explanatory callout inside SVG */}
                <g transform="translate(465, 68)">
                  <rect x={-12} y={-24} width={146} height={116} rx={10} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.5} />
                  <text x={61} y={0} textAnchor="middle" fill="#0F172A" fontSize={12.5} fontWeight={700}>
                    实时省力倍数
                  </text>
                  <text x={61} y={34} textAnchor="middle" fill="#0D9488" fontSize={26} fontWeight={700}>
                    {wheelAdvantage.toFixed(1)}×
                  </text>
                  <text x={61} y={58} textAnchor="middle" fill="#475569" fontSize={11}>
                    轮越粗，力放大越多
                  </text>
                  <text x={61} y={76} textAnchor="middle" fill="#64748B" fontSize={10.5}>
                    周长也同步变长 {wheelAdvantage.toFixed(1)} 倍
                  </text>
                </g>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setWheelRadius(2);
                    setAxleRadius(1);
                    setAxleLoad(24);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  细柄螺丝刀 (R=2)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWheelRadius(4);
                    setAxleRadius(1);
                    setAxleLoad(24);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  粗柄螺丝刀 (R=4)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWheelRadius(8);
                    setAxleRadius(1);
                    setAxleLoad(24);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  大卡车方向盘 (R=8)
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowHiddenLever((s) => !s)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  showHiddenLever
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {showHiddenLever ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showHiddenLever ? '隐藏变形杠杆' : '透视变形杠杆'}
              </button>
            </div>
          </div>

          {/* Right Controls */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <div className="text-xs text-slate-500">手在轮上所需力 F</div>
                <div className="font-mono tabular-nums text-2xl font-bold text-[#0284C7] mt-1">
                  {requiredWheelForce.toFixed(1)} N
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  = {axleLoad}N × ({axleRadius} ÷ {wheelRadius})
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <div className="text-xs text-slate-500">轴上阻力（螺丝阻力）</div>
                <div className="font-mono tabular-nums text-2xl font-bold text-red-600 mt-1">
                  {axleLoad} N
                </div>
                <div className="text-xs text-slate-500 mt-0.5">轮轴半径比 {wheelRadius}:{axleRadius}</div>
              </div>
            </div>

            <div className="space-y-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="wheel-radius" className="font-medium text-slate-700">
                    轮的半径 R（比如螺丝刀手柄粗细）
                  </label>
                  <span className="font-mono tabular-nums font-bold text-teal-700">
                    {wheelRadius} cm
                  </span>
                </div>
                <input
                  id="wheel-radius"
                  type="range"
                  min={2}
                  max={8}
                  step={1}
                  value={wheelRadius}
                  onChange={(e) => setWheelRadius(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="axle-radius" className="font-medium text-slate-700">
                    轴的半径 r（金属杆粗细）
                  </label>
                  <span className="font-mono tabular-nums font-bold text-slate-700">
                    {axleRadius} cm
                  </span>
                </div>
                <input
                  id="axle-radius"
                  type="range"
                  min={1}
                  max={2}
                  step={0.5}
                  value={axleRadius}
                  onChange={(e) => setAxleRadius(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="wheel-spin" className="font-medium text-slate-700">
                    手动拧转一圈观察同步转动
                  </label>
                  <span className="font-mono tabular-nums font-bold text-[#0284C7]">
                    {Math.round(spinDeg)}°
                  </span>
                </div>
                <input
                  id="wheel-spin"
                  type="range"
                  min={0}
                  max={100}
                  value={wheelSpin}
                  onChange={(e) => setWheelSpin(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>
            </div>

            <div className="bg-teal-50/80 border border-teal-200 rounded-xl p-4 space-y-1.5 text-teal-950">
              <div className="text-sm font-bold">实验发现：为什么粗柄螺丝刀更省力？</div>
              <p className="text-xs sm:text-sm leading-relaxed">
                试着把“轮的半径 R”从 2cm 拖到 4cm：轴（金属杆）没变，只需的力立刻从{' '}
                <span className="font-mono font-bold">{(axleLoad * axleRadius / 2).toFixed(1)}N</span>{' '}
                降到一半{' '}
                <span className="font-mono font-bold">{(axleLoad * axleRadius / 4).toFixed(1)}N</span>
                ！因为轮轴就是连续转动的省力杠杆，手柄越粗，用力臂越长！
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* ==================== TAB 2: INCLINED PLANE & SCREW THREAD LAB ==================== */
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Canvas: Synchronized Ramp + Screw Thread Preview */}
          <div className="lg:col-span-7 p-5 sm:p-6 bg-slate-50/40 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between gap-4">
            <div className="w-full aspect-[620/340] bg-white border border-slate-200 rounded-xl overflow-hidden">
              <svg viewBox="0 0 620 340" className="w-full h-full blueprint-grid select-none">
                {/* Ground */}
                <line x1={28} y1={baseY} x2={446} y2={baseY} stroke="#94A3B8" strokeWidth={2.5} />

                {/* Height Block on right of ramp */}
                <rect x={baseRightX} y={topY} width={44} height={baseY - topY} fill="#E2E8F0" stroke="#475569" strokeWidth={2} />
                <text x={baseRightX + 22} y={(topY + baseY) / 2 + 4} textAnchor="middle" fill="#334155" fontSize={11} fontWeight={700}>
                  高 {rampHeight}m
                </text>

                {/* Adjustable Inclined Plane Triangle */}
                <polygon
                  points={`${baseLeftX},${baseY} ${baseRightX},${topY} ${baseRightX},${baseY}`}
                  fill="#FFEDD5"
                  stroke="#EA580C"
                  strokeWidth={2.5}
                />
                <line x1={baseLeftX} y1={baseY} x2={baseRightX} y2={topY} stroke="#EA580C" strokeWidth={6} strokeLinecap="round" />

                {/* Moving Crate & Live Spring Dynamometer */}
                <g transform={`translate(${crateX}, ${crateY}) rotate(${rampAngleDeg})`}>
                  <rect x={-24} y={-38} width={48} height={34} rx={5} fill="#F59E0B" stroke="#92400E" strokeWidth={2} />
                  <text x={0} y={-17} textAnchor="middle" fill="#78350F" fontSize={11.5} fontWeight={700}>
                    {crateWeight}N
                  </text>
                  {/* Dynamometer pulling crate */}
                  <line x1={24} y1={-21} x2={48} y2={-21} stroke="#0284C7" strokeWidth={2.5} />
                  <rect x={48} y={-33} width={58} height={24} rx={5} fill="#E0F2FE" stroke="#0284C7" strokeWidth={2} />
                  <text x={77} y={-17} textAnchor="middle" fill="#0284C7" fontSize={11.5} fontWeight={700}>
                    {requiredRampForce.toFixed(1)}N
                  </text>
                </g>

                {/* Ramp Length Label */}
                <text x={(baseLeftX + baseRightX) / 2} y={baseY + 24} textAnchor="middle" fill="#C2410C" fontSize={12} fontWeight={700}>
                  斜面长度 L = {rampLength} m（越长越平缓、越省力！）
                </text>

                {/* RIGHT SYNCHRONIZED SCREW THREAD VISUALIZER */}
                <g transform="translate(534, 42)">
                  <rect x={-64} y={-12} width={132} height={268} rx={10} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={1.6} />
                  <text x={2} y={10} textAnchor="middle" fill="#0F172A" fontSize={12} fontWeight={700}>
                    卷成螺丝钉的样子
                  </text>
                  <text x={2} y={28} textAnchor="middle" fill="#EA580C" fontSize={11} fontWeight={600}>
                    {rampLength >= 6 ? '细密螺纹（省力）' : rampLength <= 3 ? '粗疏螺纹（进得快）' : '中等螺纹'}
                  </text>

                  {/* Screw Body */}
                  <g transform="translate(2, 48)">
                    <rect x={-22} y={0} width={44} height={14} rx={4} fill="#64748B" stroke="#1E293B" strokeWidth={2} />
                    <rect x={-12} y={14} width={24} height={138} fill="#CBD5E1" stroke="#334155" strokeWidth={2} />
                    <polygon points="-12,152 12,152 0,170" fill="#64748B" stroke="#1E293B" strokeWidth={1.8} />
                    {Array.from({ length: threadCount }).map((_, idx) => {
                      const step = 128 / threadCount;
                      const ty = 20 + idx * step;
                      return (
                        <line
                          key={idx}
                          x1={-14}
                          y1={ty}
                          x2={14}
                          y2={ty + Math.min(12, step * 0.45)}
                          stroke="#EA580C"
                          strokeWidth={rampLength >= 6 ? 2 : 3}
                        />
                      );
                    })}
                  </g>
                  <text x={2} y={242} textAnchor="middle" fill="#475569" fontSize={11}>
                    约 {threadCount} 圈螺纹
                  </text>
                </g>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRampLength(3);
                    setRampHeight(2);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  短陡坡 / 粗螺纹
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRampLength(8);
                    setRampHeight(2);
                  }}
                  className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  长缓坡 / 细螺纹
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setRampLength(6);
                  setRampHeight(2);
                  setCrateWeight(40);
                  setRampProgress(45);
                }}
                className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重置参数
              </button>
            </div>
          </div>

          {/* Right Controls */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <div className="text-xs text-slate-500">沿斜面拉起所需力 F</div>
                <div className="font-mono tabular-nums text-2xl font-bold text-[#0284C7] mt-1">
                  {requiredRampForce.toFixed(1)} N
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  比直接提起省 {Math.round((1 - rampHeight / rampLength) * 100)}%
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
                <div className="text-xs text-slate-500">直接竖直提起重力 G</div>
                <div className="font-mono tabular-nums text-2xl font-bold text-red-600 mt-1">
                  {crateWeight} N
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  多走距离 {(rampLength / rampHeight).toFixed(1)} 倍
                </div>
              </div>
            </div>

            <div className="space-y-4 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="ramp-length" className="font-medium text-slate-700">
                    斜面长度 L（同步改变右侧螺丝螺纹密疏）
                  </label>
                  <span className="font-mono tabular-nums font-bold text-orange-600">
                    {rampLength} m
                  </span>
                </div>
                <input
                  id="ramp-length"
                  type="range"
                  min={2.5}
                  max={8}
                  step={0.5}
                  value={rampLength}
                  onChange={(e) => setRampLength(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="crate-weight" className="font-medium text-slate-700">
                    重物重力 G
                  </label>
                  <span className="font-mono tabular-nums font-bold text-amber-700">
                    {crateWeight} N
                  </span>
                </div>
                <input
                  id="crate-weight"
                  type="range"
                  min={20}
                  max={80}
                  step={10}
                  value={crateWeight}
                  onChange={(e) => setCrateWeight(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="ramp-progress" className="font-medium text-slate-700">
                    沿斜坡拉动重物进度
                  </label>
                  <span className="font-mono tabular-nums font-bold text-[#0284C7]">
                    {rampProgress}%
                  </span>
                </div>
                <input
                  id="ramp-progress"
                  type="range"
                  min={0}
                  max={100}
                  value={rampProgress}
                  onChange={(e) => setRampProgress(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>
            </div>

            <div className="bg-orange-50/80 border border-orange-200 rounded-xl p-4 space-y-1.5 text-orange-950">
              <div className="text-sm font-bold">{slopeLabel}</div>
              <p className="text-xs sm:text-sm leading-relaxed">
                把左侧的斜坡卷在圆柱上，就变成了右侧的螺丝钉！斜坡越长越平缓（细密螺纹），拉力越小越省力；斜坡越短越陡（粗疏螺纹），拉力越大但拧的圈数更少！
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
