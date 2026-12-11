import { useState } from 'react';
import { LeverLab } from './components/LeverLab';
import { PracticeQuiz } from './components/PracticeQuiz';
import { PulleyLab } from './components/PulleyLab';
import { FilterValue, ToolsExplorer } from './components/ToolsExplorer';
import { WheelSlopeLab } from './components/WheelSlopeLab';
import { QUIZ_QUESTIONS } from './data/quizData';
import { TOOLS_DATA } from './data/toolsData';

type ActiveSection = 'tools' | 'lever-lab' | 'pulley-lab' | 'wheel-slope-lab' | 'quiz';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('tools');
  const [selectedToolId, setSelectedToolId] = useState<string>('screwdriver-thick-thin');
  const [explorerFilter, setExplorerFilter] = useState<FilterValue>('all');

  const handleJumpToTool = (toolId: string, filter: FilterValue = 'all') => {
    setSelectedToolId(toolId);
    setExplorerFilter(filter);
    setActiveSection('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => setActiveSection('tools')}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            小小机械图鉴
          </button>

          {/* Zone 2: 5 clean single-line navigation links */}
          <nav
            className="flex items-center gap-4 sm:gap-6 text-sm font-medium overflow-x-auto"
            aria-label="主导航"
          >
            {[
              { id: 'tools' as const, label: '生活用具大全' },
              { id: 'lever-lab' as const, label: '杠杆实验' },
              { id: 'pulley-lab' as const, label: '滑轮实验' },
              { id: 'wheel-slope-lab' as const, label: '轮轴与斜面' },
              { id: 'quiz' as const, label: '闯关测验' },
            ].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#0284C7] text-[#0284C7] font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveSection(activeSection === 'quiz' ? 'tools' : 'quiz')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeSection === 'quiz' ? '返回图鉴' : '开始闯关测验'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Compact Educational Concept Primer Header on Main Tools Page */}
        {activeSection === 'tools' && (
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2.5">
              <div className="text-xs sm:text-sm text-slate-500">
                小学五年级科学 · 四大简单机械互动图鉴 · 共收录 {TOOLS_DATA.length} 种常见生活用具
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
                杠杆、滑轮、轮轴与斜面：看懂身边的 {TOOLS_DATA.length} 种生活用具
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                每件用具都能拖动演示动作，并用三种清晰符号标出科学原理点：
                <span className="font-semibold text-amber-700 mx-1">▲ 支点 / 轴心 / 斜面</span>、
                <span className="font-semibold text-[#0369A1] mx-1">● 用力点</span>、
                <span className="font-semibold text-red-700 mx-1">■ 阻力点</span>，
                一眼看清“粗柄 vs 细柄螺丝刀”“细螺纹 vs 粗螺纹钉子”以及杠杆、滑轮的工作奥秘。
              </p>
            </div>

            {/* 4-Card Core Simple Machines Cheat Sheet (2x2 Grid, Hairline Borders) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#0284C7] mb-1">
                      简单机械一 · 杠杆三大家族（28种用具）
                    </div>
                    <h2 className="text-base font-bold text-slate-900">
                      比一比“用力臂”和“阻力臂”谁更长
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJumpToTool('wheelbarrow', 'effort-saving-lever')}
                    className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    看独轮车 →
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <div className="font-bold text-[#0284C7]">▲ 省力杠杆 (14)</div>
                    <div className="text-slate-600 mt-0.5">用力臂更长</div>
                    <div className="text-slate-500 mt-0.5">独轮车、撬棍、杆秤、开瓶器</div>
                  </div>
                  <div>
                    <div className="font-bold text-amber-700">◆ 等臂杠杆 (3)</div>
                    <div className="text-slate-600 mt-0.5">两臂一样长</div>
                    <div className="text-slate-500 mt-0.5">天平、跷跷板、扁担</div>
                  </div>
                  <div>
                    <div className="font-bold text-red-700">■ 费力杠杆 (11)</div>
                    <div className="text-slate-600 mt-0.5">省距离更灵活</div>
                    <div className="text-slate-500 mt-0.5">筷子、船桨、人前臂、钓鱼竿</div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-emerald-700 mb-1">
                      简单机械二 · 滑轮三大家族（12种用具）
                    </div>
                    <h2 className="text-base font-bold text-slate-900">
                      看一看滑轮轴是“固定不动”还是“跟着移动”
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJumpToTool('flagpole', 'fixed-pulley')}
                    className="text-xs font-semibold text-emerald-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    看升旗杆 →
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <div className="font-bold text-blue-700">◎ 定滑轮 (5)</div>
                    <div className="text-slate-600 mt-0.5">改方向不省力</div>
                    <div className="text-slate-500 mt-0.5">旗杆、窗帘、百叶窗、下拉器</div>
                  </div>
                  <div>
                    <div className="font-bold text-emerald-700">◉ 动滑轮 (3)</div>
                    <div className="text-slate-600 mt-0.5">省半力费距离</div>
                    <div className="text-slate-500 mt-0.5">吊钩、装修吊沙袋、索道轮</div>
                  </div>
                  <div>
                    <div className="font-bold text-indigo-700">❖ 滑轮组 (4)</div>
                    <div className="text-slate-600 mt-0.5">既省力又改向</div>
                    <div className="text-slate-500 mt-0.5">塔吊、晾衣架、电梯、帆船</div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-violet-700 mb-1">
                      简单机械三 · 轮轴原理（6种用具 · 连续旋转的杠杆）
                    </div>
                    <h2 className="text-base font-bold text-slate-900">
                      轮越大（柄越粗）越省力：粗柄螺丝刀比细柄省力
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJumpToTool('screwdriver-thick-thin', 'wheel-axle')}
                    className="text-xs font-semibold text-violet-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    看螺丝刀对比 →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <div className="font-bold text-violet-700">⊕ 轮带动轴（省力）</div>
                    <div className="text-slate-600 mt-0.5">用力半径大于阻力半径</div>
                    <div className="text-slate-500 mt-0.5">粗/细柄螺丝刀、方向盘、门把手、水龙头</div>
                  </div>
                  <div>
                    <div className="font-bold text-slate-700">⚙ 生活中的旋转妙用</div>
                    <div className="text-slate-600 mt-0.5">轮和轴同步转一圈</div>
                    <div className="text-slate-500 mt-0.5">自行车脚蹬曲柄、手摇卷笔刀</div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-teal-700 mb-1">
                      简单机械四 · 斜面与螺旋原理（6种用具）
                    </div>
                    <h2 className="text-base font-bold text-slate-900">
                      坡越缓（螺纹越密）越省力：细螺纹比粗螺纹省力
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleJumpToTool('screw-fine-coarse', 'inclined-plane')}
                    className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    看螺丝钉对比 →
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <div className="font-bold text-teal-700">⊿ 卷起来的斜面（螺旋）</div>
                    <div className="text-slate-600 mt-0.5">把长斜坡盘在圆柱上</div>
                    <div className="text-slate-500 mt-0.5">细/粗螺纹钉子、盘山公路、引桥楼梯</div>
                  </div>
                  <div>
                    <div className="font-bold text-slate-700">▲ 移动的双斜面（劈）</div>
                    <div className="text-slate-600 mt-0.5">把下压力变成左右推开力</div>
                    <div className="text-slate-500 mt-0.5">菜刀刀刃、劈柴斧头、无障碍斜坡</div>
                  </div>
                </div>
              </div>
            </div>

            <ToolsExplorer
              selectedToolId={selectedToolId}
              onSelectTool={(id) => setSelectedToolId(id)}
              activeFilter={explorerFilter}
              onFilterChange={setExplorerFilter}
            />
          </div>
        )}

        {activeSection === 'lever-lab' && (
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs sm:text-sm text-slate-500">
                动手做实验 · 观察力与力臂的平衡规律
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                杠杆原理平衡实验台
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                拖动下方滑块改变重物重量和离支点的格数，亲手验证五年级科学的核心平衡规律：
                <span className="font-mono font-semibold text-slate-900 mx-1">
                  阻力 × 阻力臂 = 用力 × 用力臂
                </span>
                。
              </p>
            </div>
            <LeverLab />
          </div>
        )}

        {activeSection === 'pulley-lab' && (
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs sm:text-sm text-slate-500">
                动手做实验 · 观察承重绳段数、拉力大小与拉绳距离
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                滑轮与滑轮组原理实验台
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                切换定滑轮、动滑轮与多股滑轮组，拉动绳子观察弹簧测力计读数和拉绳长度，还可以打开“隐藏杠杆透视”，发现滑轮和杠杆的神奇联系！
              </p>
            </div>
            <PulleyLab />
          </div>
        )}

        {activeSection === 'wheel-slope-lab' && (
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs sm:text-sm text-slate-500">
                动手做实验 · 直观对比粗柄/细柄螺丝刀与细纹/粗纹螺丝钉
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                轮轴与斜面（螺纹）对比实验台
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                亲手调节螺丝刀手柄粗细（轮半径）与斜坡长度（螺纹疏密），看一看为什么手柄越粗越省力、螺纹越密（坡度越缓）越省力！
              </p>
            </div>
            <WheelSlopeLab />
          </div>
        )}

        {activeSection === 'quiz' && (
          <div className="space-y-6">
            <div className="max-w-3xl mx-auto text-center space-y-2">
              <div className="text-xs sm:text-sm text-slate-500">
                五年级科学四大简单机械常考题与易错题精选 · 共 {QUIZ_QUESTIONS.length} 题
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                四大简单机械分类闯关测验
              </h1>
            </div>
            <PracticeQuiz onJumpToTool={(toolId) => handleJumpToTool(toolId, 'all')} />
          </div>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>小小机械图鉴 · 小学五年级科学《简单机械》互动学习工具</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveSection('tools')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {TOOLS_DATA.length}种生活用具
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('lever-lab')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              杠杆实验台
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('pulley-lab')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              滑轮实验台
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('wheel-slope-lab')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              轮轴与斜面
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
