import React, { useState } from 'react';
import { RotateCcw, Scale } from 'lucide-react';

export const LeverLab: React.FC = () => {
  const [loadForce, setLoadForce] = useState<number>(6);
  const [loadArm, setLoadArm] = useState<number>(2);
  const [effortForce, setEffortForce] = useState<number>(3);
  const [effortArm, setEffortArm] = useState<number>(4);

  const loadTorque = loadForce * loadArm;
  const effortTorque = effortForce * effortArm;
  const diff = effortTorque - loadTorque;
  const isBalanced = diff === 0;

  // Smooth tilt angle clamped to [-17, 17] degrees
  const tiltDeg = isBalanced ? 0 : Math.max(-17, Math.min(17, diff * 1.4));

  const leverType =
    effortArm > loadArm
      ? {
          symbol: '▲',
          title: '省力杠杆',
          color: '#0284C7',
          bg: 'bg-sky-50 border-sky-200 text-sky-900',
          desc: `用力臂 (${effortArm}格) > 阻力臂 (${loadArm}格)：只需 ${(
            (loadForce * loadArm) /
            effortArm
          ).toFixed(1)} N 的用力就能翘起 ${loadForce} N 的重物，省力但费距离！`,
        }
      : effortArm === loadArm
      ? {
          symbol: '◆',
          title: '等臂杠杆',
          color: '#D97706',
          bg: 'bg-amber-50 border-amber-200 text-amber-900',
          desc: `用力臂 (${effortArm}格) = 阻力臂 (${loadArm}格)：需要恰好 ${loadForce} N 的用力才能平衡，不省力也不费力。`,
        }
      : {
          symbol: '■',
          title: '费力杠杆',
          color: '#DC2626',
          bg: 'bg-red-50 border-red-200 text-red-900',
          desc: `用力臂 (${effortArm}格) < 阻力臂 (${loadArm}格)：需要 ${(
            (loadForce * loadArm) /
            effortArm
          ).toFixed(1)} N 更大的用力才能平衡，费力但另一头移动距离更大！`,
        };

  const applyPreset = (preset: 'save' | 'equal' | 'cost') => {
    if (preset === 'save') {
      setLoadForce(8);
      setLoadArm(2);
      setEffortForce(4);
      setEffortArm(4);
    } else if (preset === 'equal') {
      setLoadForce(5);
      setLoadArm(4);
      setEffortForce(5);
      setEffortArm(4);
    } else {
      setLoadForce(3);
      setLoadArm(6);
      setEffortForce(9);
      setEffortArm(2);
    }
  };

  const handleAutoBalance = () => {
    const needed = Math.round((loadForce * loadArm) / effortArm);
    if (needed >= 1 && needed <= 10) {
      setEffortForce(needed);
    } else {
      // Find a clean balanced pair
      for (let arm = 1; arm <= 6; arm++) {
        if ((loadForce * loadArm) % arm === 0) {
          const f = (loadForce * loadArm) / arm;
          if (f >= 1 && f <= 10) {
            setEffortArm(arm);
            setEffortForce(f);
            return;
          }
        }
      }
      setLoadForce(6);
      setLoadArm(2);
      setEffortForce(3);
      setEffortArm(4);
    }
  };

  // Beam coordinates in 620 x 340 SVG
  const cx = 310;
  const cy = 148;
  const gridStep = 40; // 6 ticks each side = 240px

  return (
    <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Lab Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 mb-1">
            互动实验台 · 探索杠杆平衡公式：用力 × 用力臂 = 阻力 × 阻力臂
          </div>
          <h2 className="text-xl font-bold text-slate-900">杠杆原理平衡实验台</h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => applyPreset('save')}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            省力杠杆示例
          </button>
          <button
            type="button"
            onClick={() => applyPreset('equal')}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            等臂杠杆示例
          </button>
          <button
            type="button"
            onClick={() => applyPreset('cost')}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            费力杠杆示例
          </button>
          <button
            type="button"
            onClick={handleAutoBalance}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5" />
            一键调平
          </button>
        </div>
      </div>

      {/* Two-Zone Lab Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Interactive Canvas (7 cols) */}
        <div className="lg:col-span-7 p-5 sm:p-6 bg-slate-50/40 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between gap-4">
          <div className="w-full aspect-[620/340] bg-white border border-slate-200 rounded-xl overflow-hidden">
            <svg viewBox="0 0 620 340" className="w-full h-full blueprint-grid select-none">
              {/* Ground & Stand */}
              <rect x={215} y={294} width={190} height={18} rx={5} fill="#334155" />
              <polygon
                points={`${cx - 26},294 ${cx},${cy + 4} ${cx + 26},294`}
                fill="#F59E0B"
                fillOpacity={0.35}
                stroke="#B45309"
                strokeWidth={2.5}
              />

              {/* Balance Status Banner inside top of SVG */}
              <g transform="translate(310, 32)">
                <rect
                  x={-136}
                  y={-18}
                  width={272}
                  height={32}
                  rx={8}
                  fill={isBalanced ? '#ECFDF5' : '#FFFBEB'}
                  stroke={isBalanced ? '#059669' : '#D97706'}
                  strokeWidth={1.6}
                />
                <text
                  x={0}
                  y={3}
                  textAnchor="middle"
                  fill={isBalanced ? '#047857' : '#B45309'}
                  fontSize={13}
                  fontWeight={700}
                >
                  {isBalanced
                    ? '✓ 杠杆水平平衡！左右力矩相等'
                    : diff > 0
                    ? '→ 右侧用力矩更大，向右倾斜'
                    : '← 左侧阻力矩更大，向左倾斜'}
                </text>
              </g>

              {/* Rotating Ruler Beam */}
              <g
                transform={`rotate(${tiltDeg}, ${cx}, ${cy})`}
                style={{ transition: 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              >
                {/* Main wooden/metal ruler bar */}
                <rect
                  x={cx - 256}
                  y={cy - 10}
                  width={512}
                  height={20}
                  rx={6}
                  fill="#F8FAFC"
                  stroke="#334155"
                  strokeWidth={2.2}
                />

                {/* Highlighted Lever Arms on the beam */}
                <rect
                  x={cx - loadArm * gridStep}
                  y={cy - 10}
                  width={loadArm * gridStep}
                  height={20}
                  fill="#DC2626"
                  fillOpacity={0.18}
                />
                <rect
                  x={cx}
                  y={cy - 10}
                  width={effortArm * gridStep}
                  height={20}
                  fill="#0284C7"
                  fillOpacity={0.18}
                />

                {/* Tick marks -6 to +6 */}
                {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((tick) => {
                  const tx = cx + tick * gridStep;
                  return (
                    <g key={tick}>
                      <line x1={tx} y1={cy - 10} x2={tx} y2={cy + 2} stroke="#475569" strokeWidth={1.5} />
                      {tick !== 0 && (
                        <text
                          x={tx}
                          y={cy - 16}
                          textAnchor="middle"
                          fill="#64748B"
                          fontSize={11}
                          fontWeight={600}
                        >
                          {Math.abs(tick)}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* LEFT WEIGHTS (阻力 - Red) */}
                <g transform={`translate(${cx - loadArm * gridStep}, ${cy + 10})`}>
                  <line x1={0} y1={0} x2={0} y2={24} stroke="#DC2626" strokeWidth={2.5} />
                  <circle cx={0} cy={0} r={5} fill="#DC2626" />
                  {/* Stack of visual blocks representing loadForce */}
                  <rect
                    x={-26}
                    y={24}
                    width={52}
                    height={26 + loadForce * 5.5}
                    rx={6}
                    fill="#DC2626"
                    stroke="#991B1B"
                    strokeWidth={2}
                  />
                  <text
                    x={0}
                    y={42 + loadForce * 2.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={13}
                    fontWeight={700}
                  >
                    ■ {loadForce}N
                  </text>
                </g>

                {/* RIGHT WEIGHTS (用力 - Blue) */}
                <g transform={`translate(${cx + effortArm * gridStep}, ${cy + 10})`}>
                  <line x1={0} y1={0} x2={0} y2={24} stroke="#0284C7" strokeWidth={2.5} />
                  <circle cx={0} cy={0} r={5} fill="#0284C7" />
                  <rect
                    x={-26}
                    y={24}
                    width={52}
                    height={26 + effortForce * 5.5}
                    rx={6}
                    fill="#0284C7"
                    stroke="#0369A1"
                    strokeWidth={2}
                  />
                  <text
                    x={0}
                    y={42 + effortForce * 2.5}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize={13}
                    fontWeight={700}
                  >
                    ● {effortForce}N
                  </text>
                </g>
              </g>

              {/* Center Fulcrum Triangle Pin */}
              <polygon
                points={`${cx},${cy - 8} ${cx + 9},${cy + 8} ${cx - 9},${cy + 8}`}
                fill="#D97706"
                stroke="#FFFFFF"
                strokeWidth={2}
              />
              <text x={cx} y={cy + 34} textAnchor="middle" fill="#B45309" fontSize={12} fontWeight={700}>
                ▲ 支点 O
              </text>
            </svg>
          </div>

          {/* Live Formula Breakdown Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white border border-slate-200 rounded-xl p-4 text-center">
            <div>
              <div className="text-xs text-slate-500">左侧：阻力 × 阻力臂</div>
              <div className="font-mono tabular-nums text-lg font-bold text-red-600 mt-0.5">
                {loadForce}N × {loadArm}格 = {loadTorque}
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="text-xs text-slate-500">平衡比较</div>
              <div className="font-mono text-xl font-bold text-slate-900 mt-0.5">
                {loadTorque === effortTorque ? '=' : loadTorque > effortTorque ? '>' : '<'}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500">右侧：用力 × 用力臂</div>
              <div className="font-mono tabular-nums text-lg font-bold text-[#0284C7] mt-0.5">
                {effortForce}N × {effortArm}格 = {effortTorque}
              </div>
            </div>
          </div>
        </div>

        {/* Right Controls & Scientific Discovery Panel (5 cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
          {/* Load (Left) Sliders */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-red-700">■ 左侧：阻力（要撬起的重物）</h3>
              <button
                type="button"
                onClick={() => applyPreset('save')}
                className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                恢复默认
              </button>
            </div>

            <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="load-force" className="font-medium text-slate-700">
                    阻力大小（重物重量）
                  </label>
                  <span className="font-mono tabular-nums font-bold text-red-600">{loadForce} N</span>
                </div>
                <input
                  id="load-force"
                  type="range"
                  min={1}
                  max={10}
                  value={loadForce}
                  onChange={(e) => setLoadForce(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="load-arm" className="font-medium text-slate-700">
                    阻力臂长度（重物离支点几格）
                  </label>
                  <span className="font-mono tabular-nums font-bold text-red-600">{loadArm} 格</span>
                </div>
                <input
                  id="load-arm"
                  type="range"
                  min={1}
                  max={6}
                  value={loadArm}
                  onChange={(e) => setLoadArm(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>
            </div>
          </div>

          {/* Effort (Right) Sliders */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#0369A1]">● 右侧：用力（手施加的力）</h3>
            <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-xl p-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="effort-force" className="font-medium text-slate-700">
                    用力大小（施加的拉力）
                  </label>
                  <span className="font-mono tabular-nums font-bold text-[#0284C7]">
                    {effortForce} N
                  </span>
                </div>
                <input
                  id="effort-force"
                  type="range"
                  min={1}
                  max={10}
                  value={effortForce}
                  onChange={(e) => setEffortForce(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor="effort-arm" className="font-medium text-slate-700">
                    用力臂长度（手离支点几格）
                  </label>
                  <span className="font-mono tabular-nums font-bold text-[#0284C7]">
                    {effortArm} 格
                  </span>
                </div>
                <input
                  id="effort-arm"
                  type="range"
                  min={1}
                  max={6}
                  value={effortArm}
                  onChange={(e) => setEffortArm(Number(e.target.value))}
                  className="w-full lab-slider"
                />
              </div>
            </div>
          </div>

          {/* Live Discovery Conclusion */}
          <div className={`border rounded-xl p-4 space-y-1.5 ${leverType.bg}`}>
            <div className="text-sm font-bold">
              当前实验类型：{leverType.symbol} {leverType.title}
            </div>
            <p className="text-xs sm:text-sm leading-relaxed opacity-90">{leverType.desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
