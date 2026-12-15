import React, { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/rulesData';

export const QuizSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[currentIdx];

  const handleChoose = (idx: number) => {
    if (selectedIdx !== null) return;
    setSelectedIdx(idx);
    if (idx === q.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setSelectedIdx(null);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="space-y-6">
      {/* Purple Prototype Banner */}
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 text-white rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="inline-block px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-xs font-bold mb-1.5">
              Whimsy Mini-Game
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              ควิซท้าทายความเข้าใจระเบียบจิตรลดา
            </h2>
            <p className="text-purple-100 text-sm mt-1">
              ทดสอบความแม่นยำเรื่องการเข้าแถว ชุดผู้ปกครอง ของห้ามนำเข้า และกฎมือถือ {QUIZ_QUESTIONS.length} ข้อ
            </p>
          </div>
        </div>

        <div className="px-4 py-2 rounded-full bg-white/15 text-sm font-semibold tabular-nums shrink-0 self-start sm:self-center">
          ข้อ {Math.min(currentIdx + 1, QUIZ_QUESTIONS.length)} / {QUIZ_QUESTIONS.length}
        </div>
      </div>

      {finished ? (
        <div className="bg-white border border-purple-200 rounded-3xl p-8 text-center shadow-xs space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            คะแนนของคุณ: {score} / {QUIZ_QUESTIONS.length}
          </h3>
          <p className="text-slate-600 max-w-md mx-auto">
            {score === QUIZ_QUESTIONS.length
              ? 'ยอดเยี่ยมมาก! คุณเข้าใจกฎระเบียบโรงเรียนจิตรลดาครบถ้วนทุกข้อ'
              : 'เก่งมาก! สามารถกดเริ่มทำควิซใหม่หรือทบทวนกฎในหมวดต่างๆ เพิ่มเติมได้'}
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>เล่นใหม่อีกครั้ง</span>
          </button>
        </div>
      ) : (
        <div className="bg-white border border-purple-200 rounded-3xl p-6 sm:p-8 shadow-xs">
          <span className="inline-block px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-semibold mb-3">
            คำถามข้อที่ {currentIdx + 1}
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-5">
            {q.question}
          </h3>

          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              const isSelected = selectedIdx === idx;
              const isCorrect = idx === q.correctIndex;
              const showFeedback = selectedIdx !== null;

              let btnClass =
                'bg-slate-50 border-slate-200 hover:border-purple-300 hover:bg-purple-50/40 text-slate-800';
              if (showFeedback) {
                if (isCorrect) {
                  btnClass = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold';
                } else if (isSelected && !isCorrect) {
                  btnClass = 'bg-rose-50 border-rose-400 text-rose-950';
                } else {
                  btnClass = 'bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChoose(idx)}
                  disabled={selectedIdx !== null}
                  className={`w-full text-left p-4 rounded-2xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${btnClass}`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-7 h-7 rounded-full bg-white border border-slate-200 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base">{opt}</span>
                  </div>

                  {showFeedback && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {selectedIdx !== null && (
            <div className="mt-5 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-purple-700">เฉลย:</strong> {q.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer shrink-0 self-end sm:self-auto"
              >
                {currentIdx + 1 >= QUIZ_QUESTIONS.length ? 'ดูผลคะแนน' : 'ข้อถัดไป'}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
