import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  LayoutGrid,
  Pause,
  Play,
  RotateCcw,
  Search,
  Table2,
} from 'lucide-react';
import {
  PrincipleDomain,
  SUB_CATEGORY_META,
  SubCategory,
  TOOLS_DATA,
  ToolItem,
} from '../data/toolsData';
import { HighlightPoint } from './diagrams/DiagramPrimitives';
import { ToolDiagram } from './ToolDiagram';

export type FilterValue = 'all' | PrincipleDomain | SubCategory;

interface ToolsExplorerProps {
  selectedToolId: string;
  onSelectTool: (id: string) => void;
  activeFilter?: FilterValue;
  onFilterChange?: (filter: FilterValue) => void;
}

const countBySub = (sub: SubCategory) => TOOLS_DATA.filter((t) => t.subCategory === sub).length;
const LEVER_COUNT = TOOLS_DATA.filter((t) => t.domain === 'lever').length;
const PULLEY_COUNT = TOOLS_DATA.filter((t) => t.domain === 'pulley').length;
const WHEEL_AXLE_COUNT = TOOLS_DATA.filter((t) => t.domain === 'wheel-axle').length;
const INCLINED_COUNT = TOOLS_DATA.filter((t) => t.domain === 'inclined-plane').length;

const DOMAIN_LABELS: Record<PrincipleDomain, string> = {
  lever: '杠杆原理',
  pulley: '滑轮原理',
  'wheel-axle': '轮轴原理',
  'inclined-plane': '斜面原理',
};

const FULCRUM_TITLES: Record<PrincipleDomain, string> = {
  lever: '支点（支撑转动的点）',
  pulley: '滑轮轴（定/动滑轮核心）',
  'wheel-axle': '轴心（轮与轴共同旋转中心）',
  'inclined-plane': '斜面结构（斜坡 / 螺纹 / 刀刃）',
};

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: `全部用具 (${TOOLS_DATA.length})` },
  { value: 'effort-saving-lever', label: `省力杠杆 (${countBySub('effort-saving-lever')})` },
  { value: 'equal-arm-lever', label: `等臂杠杆 (${countBySub('equal-arm-lever')})` },
  { value: 'effort-costing-lever', label: `费力杠杆 (${countBySub('effort-costing-lever')})` },
  { value: 'fixed-pulley', label: `定滑轮 (${countBySub('fixed-pulley')})` },
  { value: 'movable-pulley', label: `动滑轮 (${countBySub('movable-pulley')})` },
  { value: 'pulley-system', label: `滑轮组 (${countBySub('pulley-system')})` },
  { value: 'wheel-axle', label: `轮轴 (${countBySub('wheel-axle')})` },
  { value: 'inclined-plane', label: `斜面 (${countBySub('inclined-plane')})` },
];

export const ToolsExplorer: React.FC<ToolsExplorerProps> = ({
  selectedToolId,
  onSelectTool,
  activeFilter,
  onFilterChange,
}) => {
  const [internalFilter, setInternalFilter] = useState<FilterValue>('all');
  const filter = activeFilter ?? internalFilter;
  const setFilter = (next: FilterValue) => {
    setInternalFilter(next);
    onFilterChange?.(next);
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'visual' | 'table'>('visual');
  const [progress, setProgress] = useState<number>(0.35);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showOverlay, setShowOverlay] = useState<boolean>(true);
  const [highlightedPoint, setHighlightedPoint] = useState<HighlightPoint>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS_DATA.filter((tool) => {
      const matchesFilter =
        filter === 'all' ||
        tool.domain === filter ||
        tool.subCategory === filter;
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.scene.toLowerCase().includes(q) ||
        tool.subCategoryLabel.toLowerCase().includes(q) ||
        tool.mechanism.toLowerCase().includes(q)
      );
    });
  }, [filter, searchQuery]);

  const activeTool: ToolItem = useMemo(() => {
    const found = TOOLS_DATA.find((t) => t.id === selectedToolId);
    return found ?? TOOLS_DATA[0];
  }, [selectedToolId]);

  const activeIndexInFiltered = filteredTools.findIndex((t) => t.id === activeTool.id);

  // Smooth ping-pong demonstration loop when playing
  useEffect(() => {
    if (!isPlaying) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let startTime: number | null = null;
    const cycleMs = 3400;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = (now - startTime) % cycleMs;
      const phase = (elapsed / cycleMs) * Math.PI * 2;
      // Smooth sine ease between 0.06 and 0.94
      const nextVal = 0.5 - 0.44 * Math.cos(phase);
      setProgress(nextVal);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, activeTool.id]);

  const handleChooseTool = (id: string, switchToVisual = false) => {
    onSelectTool(id);
    setHighlightedPoint(null);
    if (switchToVisual) {
      setViewMode('visual');
    }
    setTimeout(() => {
      stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const handleStep = (dir: -1 | 1) => {
    const list = filteredTools.length > 0 ? filteredTools : TOOLS_DATA;
    const idx = list.findIndex((t) => t.id === activeTool.id);
    const nextIdx = idx === -1 ? 0 : (idx + dir + list.length) % list.length;
    onSelectTool(list[nextIdx].id);
    setHighlightedPoint(null);
  };

  const meta = SUB_CATEGORY_META[activeTool.subCategory];
  const barMax = Math.max(activeTool.barMetrics.leftValue, activeTool.barMetrics.rightValue, 1);

  return (
    <section className="space-y-8">
      {/* Toolbar: Category Filter Buttons + Search + View Switch */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Interactive segmented filter tabs */}
          <div
            className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto"
            role="tablist"
            aria-label="按机械原理分类筛选"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(opt.value);
                    const nextList = TOOLS_DATA.filter(
                      (t) =>
                        opt.value === 'all' ||
                        t.domain === opt.value ||
                        t.subCategory === opt.value
                    );
                    if (nextList.length > 0 && !nextList.some((t) => t.id === activeTool.id)) {
                      onSelectTool(nextList[0].id);
                    }
                  }}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Search & View Mode Switch */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜用具，如粗柄螺丝刀、细螺纹、独轮车..."
                aria-label="搜索生活用具"
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0284C7] focus:outline-none transition-colors"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('visual')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'visual'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                图解视图
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                全景总表
              </button>
            </div>
          </div>
        </div>

        {/* Category scientific one-line rule bar when filtered to a specific type */}
        {filter !== 'all' && filter in SUB_CATEGORY_META && (
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-2 text-slate-700">
              <span
                className="font-semibold"
                style={{ color: SUB_CATEGORY_META[filter as SubCategory].accentColor }}
              >
                {SUB_CATEGORY_META[filter as SubCategory].symbol}{' '}
                {SUB_CATEGORY_META[filter as SubCategory].label}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-medium text-slate-900">
                {SUB_CATEGORY_META[filter as SubCategory].tagline}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                —
              </span>
              <span className="text-slate-600">
                {SUB_CATEGORY_META[filter as SubCategory].rule}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ==================== VISUAL TWO-ZONE SANDBOX VIEW ==================== */}
      {viewMode === 'visual' ? (
        <>
          <div
            ref={stageRef}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
          >
            {/* Header strip of active tool */}
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                  <span>{DOMAIN_LABELS[activeTool.domain]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold" style={{ color: meta.accentColor }}>
                    {meta.symbol} {activeTool.subCategoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTool.scene}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {activeTool.name}
                  <span className="ml-2.5 text-sm font-normal text-slate-400">
                    {activeTool.effectSummary}
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  上一个
                </button>
                <span className="text-xs font-mono tabular-nums text-slate-500 px-1.5">
                  {activeIndexInFiltered >= 0 ? activeIndexInFiltered + 1 : 1} /{' '}
                  {Math.max(filteredTools.length, 1)}
                </span>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  下一个
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Two-Zone Split: 60% Interactive Diagram Stage | 40% Principle Points & Mechanism */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT ZONE: Interactive Animated Diagram */}
              <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/40">
                <div className="relative w-full aspect-[560/340] bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <ToolDiagram
                    toolId={activeTool.id}
                    domain={activeTool.domain}
                    progress={progress}
                    showOverlay={showOverlay}
                    highlightedPoint={highlightedPoint}
                  />
                </div>

                {/* Controls directly beneath canvas */}
                <div className="mt-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        {isPlaying ? '暂停演示' : '自动演示'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setProgress(0);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        重置
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowOverlay((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        showOverlay
                          ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {showOverlay ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      {showOverlay ? '隐藏原理标注（自己找一找）' : '显示原理标注（支点与力臂）'}
                    </button>
                  </div>

                  {/* Manual interactive slider */}
                  <div className="bg-white border border-slate-200 rounded-xl px-4 py-3">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <label htmlFor="tool-action-slider" className="font-medium text-slate-700">
                        动手试一试：{activeTool.actionLabel}
                      </label>
                      <span className="font-mono tabular-nums text-[#0284C7] font-semibold">
                        动作进度 {Math.round(progress * 100)}%
                      </span>
                    </div>
                    <input
                      id="tool-action-slider"
                      type="range"
                      min={0}
                      max={100}
                      value={Math.round(progress * 100)}
                      onChange={(e) => {
                        setIsPlaying(false);
                        setProgress(Number(e.target.value) / 100);
                      }}
                      className="w-full lab-slider"
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT ZONE: Structured Principle Points & Mechanism Deck */}
              <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
                {/* Interactive Principle Points List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-900">
                      01. 找准三个关键原理点
                    </h3>
                    <span className="text-xs text-slate-500">悬停或点击高亮图上位置</span>
                  </div>

                  <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedPoint('fulcrum')}
                      onMouseLeave={() => setHighlightedPoint(null)}
                      onClick={() =>
                        setHighlightedPoint((p) => (p === 'fulcrum' ? null : 'fulcrum'))
                      }
                      className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                        highlightedPoint === 'fulcrum' ? 'bg-amber-50' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-bold text-amber-700 mb-0.5">
                        ▲ {FULCRUM_TITLES[activeTool.domain]}
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {activeTool.points.fulcrumOrAxle}
                      </p>
                    </button>

                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedPoint('effort')}
                      onMouseLeave={() => setHighlightedPoint(null)}
                      onClick={() =>
                        setHighlightedPoint((p) => (p === 'effort' ? null : 'effort'))
                      }
                      className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                        highlightedPoint === 'effort' ? 'bg-sky-50' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-bold text-[#0369A1] mb-0.5">
                        ● 用力点（手或动力施力的地方）
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {activeTool.points.effortPoint}
                      </p>
                    </button>

                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedPoint('load')}
                      onMouseLeave={() => setHighlightedPoint(null)}
                      onClick={() => setHighlightedPoint((p) => (p === 'load' ? null : 'load'))}
                      className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                        highlightedPoint === 'load' ? 'bg-red-50' : 'bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="text-xs font-bold text-red-700 mb-0.5">
                        ■ 阻力点（克服物体重力的地方）
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {activeTool.points.loadPoint}
                      </p>
                    </button>
                  </div>
                </div>

                {/* Comparative Bar Visualization */}
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900">02. 一眼看懂省力还是省距离</h3>
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between text-slate-700 mb-1">
                        <span>{activeTool.barMetrics.leftLabel}</span>
                        <span className="font-mono tabular-nums font-semibold text-[#0284C7]">
                          {activeTool.barMetrics.leftValue} {activeTool.barMetrics.leftUnit}
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0284C7] rounded-full transition-all duration-300"
                          style={{ width: `${(activeTool.barMetrics.leftValue / barMax) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-slate-700 mb-1">
                        <span>{activeTool.barMetrics.rightLabel}</span>
                        <span className="font-mono tabular-nums font-semibold text-red-600">
                          {activeTool.barMetrics.rightValue} {activeTool.barMetrics.rightUnit}
                        </span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-red-500 rounded-full transition-all duration-300"
                          style={{ width: `${(activeTool.barMetrics.rightValue / barMax) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeTool.barMetrics.conclusion}
                  </p>
                </div>

                {/* Mechanism & Why Designed + Memory Tip */}
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-slate-900">03. 工作机理与设计巧思</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">{activeTool.mechanism}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-800">为什么这样设计：</span>
                    {activeTool.whyDesigned}
                  </p>

                  <div className="bg-sky-50/70 border border-sky-200/80 rounded-xl px-4 py-3 text-sm text-slate-800">
                    <span className="font-bold text-[#0369A1]">记忆口诀：</span>
                    {activeTool.memoryTip}
                  </div>

                  {activeTool.examAlert && (
                    <div className="bg-amber-50/80 border border-amber-200/90 rounded-xl px-4 py-3 text-xs sm:text-sm text-amber-950 leading-relaxed">
                      <span className="font-bold text-amber-800">五年级易错提醒：</span>
                      {activeTool.examAlert}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ==================== ALL-TOOLS VISUAL SELECTOR GALLERY ==================== */}
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  点击下方任意生活用具，切换动态图解
                </h3>
                <p className="text-sm text-slate-500 mt-0.5">
                  当前显示 {filteredTools.length} 种常见用具（共收录 {LEVER_COUNT} 种杠杆 +{' '}
                  {PULLEY_COUNT} 种滑轮 + {WHEEL_AXLE_COUNT} 种轮轴 + {INCLINED_COUNT} 种斜面）
                </p>
              </div>
            </div>

            {filteredTools.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
                <p className="text-slate-700 font-medium">没有找到包含“{searchQuery}”的生活用具</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setFilter('all');
                  }}
                  className="text-sm font-medium text-[#0284C7] hover:underline cursor-pointer"
                >
                  查看全部 {TOOLS_DATA.length} 种用具
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredTools.map((tool) => {
                  const isSelected = tool.id === activeTool.id;
                  const tMeta = SUB_CATEGORY_META[tool.subCategory];
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => handleChooseTool(tool.id)}
                      className={`group text-left bg-white rounded-xl p-4 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                        isSelected
                          ? 'border-2 border-[#0284C7] shadow-sm'
                          : 'border border-slate-200 hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      <div className="w-full aspect-[560/340] bg-slate-50 rounded-lg overflow-hidden mb-3 border border-slate-100">
                        <ToolDiagram
                          toolId={tool.id}
                          domain={tool.domain}
                          progress={0.4}
                          compact
                        />
                      </div>
                      <div className="text-xs text-slate-500 flex items-center gap-1.5 mb-1 truncate">
                        <span className="font-semibold" style={{ color: tMeta.accentColor }}>
                          {tMeta.symbol} {tool.subCategoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{tool.effectSummary}</span>
                      </div>
                      <div className="font-bold text-base text-slate-900 group-hover:text-[#0284C7] transition-colors">
                        {tool.name}
                      </div>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {tool.memoryTip}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </>
      ) : (
        /* ==================== PANORAMIC COMPARISON TABLE VIEW ==================== */
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                生活中常见四大简单机械用具全景对照表
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                一眼对比所有 {TOOLS_DATA.length} 种用具的原理点与机理，点击任意一行即可进入动态图解演示
              </p>
            </div>
            <span className="text-xs font-mono tabular-nums text-slate-500">
              共 {filteredTools.length} 项
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[920px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">生活用具</th>
                  <th className="py-3 px-4">所属原理与分类</th>
                  <th className="py-3 px-4">▲ 支点 / 轴心 / 斜面</th>
                  <th className="py-3 px-4">● 用力点</th>
                  <th className="py-3 px-4">■ 阻力点</th>
                  <th className="py-3 px-4">特点与核心机理</th>
                  <th className="py-3 px-4 text-right">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredTools.map((tool) => {
                  const tMeta = SUB_CATEGORY_META[tool.subCategory];
                  return (
                    <tr
                      key={tool.id}
                      onClick={() => handleChooseTool(tool.id, true)}
                      className="hover:bg-sky-50/50 transition-colors cursor-pointer align-top"
                    >
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-bold text-slate-900">{tool.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{tool.scene}</div>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-semibold text-xs" style={{ color: tMeta.accentColor }}>
                          {tMeta.symbol} {tool.subCategoryLabel}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{tool.effectSummary}</div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700 max-w-[180px] leading-relaxed">
                        {tool.points.fulcrumOrAxle}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700 max-w-[170px] leading-relaxed">
                        {tool.points.effortPoint}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700 max-w-[170px] leading-relaxed">
                        {tool.points.loadPoint}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 max-w-[230px] leading-relaxed">
                        {tool.memoryTip}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleChooseTool(tool.id, true);
                          }}
                          className="px-3 py-1.5 text-xs font-medium text-[#0284C7] hover:text-white hover:bg-[#0284C7] border border-[#0284C7]/40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          看动图
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
