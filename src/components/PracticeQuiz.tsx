import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';
import { TOOLS_DATA } from '../data/toolsData';

interface PracticeQuizProps {
  onJumpToTool: (toolId: string) => void;
}

const BEST_SCORE_KEY = 'lever_pulley_best_score_v1';

export const PracticeQuiz: React.FC<PracticeQuizProps> = ({ onJumpToTool }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_KEY);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  const question = QUIZ_QUESTIONS[currentIndex];
  const answered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctIndex;

  useEffect(() => {
    if (finished && score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      } catch {
        // Ignore storage errors
      }
    }
  }, [finished, score, bestScore]);

  const handlePick = (optIdx: number) => {
    if (answered) return;
    setSelectedOption(optIdx);
    if (optIdx === question.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const relatedTool = question.relatedToolId
    ? TOOLS_DATA.find((t) => t.id === question.relatedToolId)
    : undefined;

  if (finished) {
    const percent = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    const feedback =
      score === QUIZ_QUESTIONS.length
        ? '太厉害了！全部答对，你已经是五年级四大简单机械小专家啦！'
        : percent >= 80
        ? '非常优秀！你已经掌握了绝大多数杠杆、滑轮、轮轴与斜面的奥秘！'
        : percent >= 60
        ? '不错哦！再回到图解里看看答错的那几个生活用具，很快就能拿满分！'
        : '加油！建议先去“生活用具大全”和三个互动实验台动手试一试，再回来挑战！';

    return (
      <section className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6">
        <div className="space-y-2">
          <div className="text-xs text-slate-500">五年级科学单元闯关成绩</div>
          <h2 className="text-3xl font-bold text-slate-900 font-mono tabular-nums">
            {score} / {QUIZ_QUESTIONS.length} 题正确（{percent} 分）
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">{feedback}</p>
        </div>

        <div className="py-4 border-y border-slate-100 flex items-center justify-center gap-8 text-sm">
          <div>
            <div className="text-xs text-slate-500">本次得分</div>
            <div className="font-mono tabular-nums font-bold text-lg text-[#0284C7]">{score} 题</div>
          </div>
          <div className="h-8 w-px bg-slate-200" />
          <div>
            <div className="text-xs text-slate-500">历史最高纪录</div>
            <div className="font-mono tabular-nums font-bold text-lg text-emerald-600">
              {Math.max(bestScore, score)} / {QUIZ_QUESTIONS.length} 题
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            再测一次
          </button>
          <button
            type="button"
            onClick={() => onJumpToTool('bottle-opener')}
            className="px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            返回图解复习
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Quiz Top Bar */}
      <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="text-xs sm:text-sm text-slate-600">
          <span>五年级四大简单机械闯关测验</span>
          <span aria-hidden="true" className="mx-2 text-slate-300">
            ·
          </span>
          <span className="font-mono tabular-nums font-semibold text-slate-900">
            第 {currentIndex + 1} / {QUIZ_QUESTIONS.length} 题
          </span>
        </div>
        <div className="text-xs sm:text-sm font-mono tabular-nums text-slate-600">
          当前答对 <span className="font-bold text-emerald-600">{score}</span> 题
          {bestScore > 0 && <span className="ml-3 text-slate-400">最高 {bestScore} 题</span>}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-slate-100">
        <div
          className="h-full bg-[#0284C7] transition-all duration-300"
          style={{ width: `${((currentIndex + (answered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
        />
      </div>

      {/* Question Body */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentIndex + 1}. {question.question}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">思考提示：{question.scenarioHint}</p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx];
            const isPicked = selectedOption === idx;
            const isRightOpt = idx === question.correctIndex;

            let optionStyle =
              'bg-white border-slate-200 text-slate-800 hover:border-[#0284C7] hover:bg-sky-50/40';
            if (answered) {
              if (isRightOpt) {
                optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
              } else if (isPicked && !isRightOpt) {
                optionStyle = 'bg-red-50 border-red-400 text-red-950';
              } else {
                optionStyle = 'bg-slate-50 border-slate-200 text-slate-400';
              }
            }

            return (
              <button
                key={letter}
                type="button"
                disabled={answered}
                onClick={() => handlePick(idx)}
                className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-start justify-between gap-3 ${optionStyle} ${
                  answered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono font-bold text-sm mt-0.5 shrink-0">{letter}.</span>
                  <span className="text-sm sm:text-base leading-relaxed">{opt}</span>
                </div>
                {answered && isRightOpt && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                )}
                {answered && isPicked && !isRightOpt && (
                  <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Explanation after answering */}
        {answered && (
          <div
            className={`rounded-xl border p-4 sm:p-5 space-y-3 ${
              isCorrect
                ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                : 'bg-amber-50/80 border-amber-200 text-amber-950'
            }`}
          >
            <div className="font-bold text-sm">
              {isCorrect ? '✓ 回答正确！太棒了！' : '✕ 差一点点，看看科学解析吧：'}
            </div>
            <p className="text-sm leading-relaxed">{question.explanation}</p>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              {relatedTool ? (
                <button
                  type="button"
                  onClick={() => onJumpToTool(relatedTool.id)}
                  className="text-xs sm:text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer"
                >
                  去图解里看一看【{relatedTool.name}】动态演示 →
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {currentIndex + 1 < QUIZ_QUESTIONS.length ? '下一题' : '查看成绩'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
