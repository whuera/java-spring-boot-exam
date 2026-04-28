'use client';

import { Question, AnswerMap, CodeMap } from '@/types/exam';
import { Trophy, CheckCircle, XCircle, Minus, RefreshCw } from 'lucide-react';
import Link from 'next/link';

interface Props {
  questions: Question[];
  answers: AnswerMap;
  writtenCode: CodeMap;
  timeElapsed: number;
  onReview: (id: number) => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function gradeQuestion(q: Question, answers: AnswerMap): 'correct' | 'incorrect' | 'manual' {
  if (q.type === 'code-write') return 'manual';
  const correctIds = (q.options ?? []).filter((o) => o.isCorrect).map((o) => o.id);
  const userAnswers = answers[q.id] ?? [];
  const correct =
    userAnswers.length === correctIds.length &&
    userAnswers.every((a) => correctIds.includes(a));
  return correct ? 'correct' : 'incorrect';
}

export default function ResultsPanel({ questions, answers, writtenCode, timeElapsed, onReview }: Props) {
  const gradable = questions.filter((q) => q.type !== 'code-write');
  const correct = gradable.filter((q) => gradeQuestion(q, answers) === 'correct').length;
  const total = gradable.length; // 17
  const pct = Math.round((correct / total) * 100);

  function scoreColor() {
    if (pct >= 80) return 'text-gh-green';
    if (pct >= 60) return 'text-gh-yellow';
    return 'text-gh-red';
  }

  function scoreLabel() {
    if (pct >= 90) return 'Excelente';
    if (pct >= 75) return 'Muy bien';
    if (pct >= 60) return 'Aprobado';
    return 'Necesita refuerzo';
  }

  const groups = [
    { label: 'Teoría', color: 'text-gh-blue', ids: [1,2,3,4,5,6,7,8,9,10] },
    { label: 'Corrección de Código', color: 'text-gh-orange', ids: [11,12,13,14,15] },
    { label: 'Escritura de Código', color: 'text-gh-purple', ids: [16,17,18] },
    { label: 'Patrones', color: 'text-gh-green', ids: [19,20] },
  ];

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 flex flex-col gap-8">
      {/* Score card */}
      <div className="bg-gh-card border border-gh-border rounded-xl p-8 text-center flex flex-col items-center gap-4">
        <Trophy size={40} className={scoreColor()} />
        <div>
          <p className={`text-6xl font-bold ${scoreColor()}`}>{correct}<span className="text-gh-muted text-2xl">/{total}</span></p>
          <p className="text-gh-muted text-sm mt-1">{pct}% — {scoreLabel()}</p>
        </div>
        <p className="text-xs text-gh-muted">Tiempo: {formatTime(timeElapsed)} · Preguntas de escritura evaluadas manualmente</p>
      </div>

      {/* Breakdown by category */}
      {groups.map(({ label, color, ids }) => {
        const qs = questions.filter((q) => ids.includes(q.id));
        return (
          <div key={label}>
            <h3 className={`text-sm font-semibold mb-3 ${color}`}>{label}</h3>
            <div className="flex flex-col gap-2">
              {qs.map((q) => {
                const grade = gradeQuestion(q, answers);
                return (
                  <button
                    key={q.id}
                    onClick={() => onReview(q.id)}
                    className="flex items-start gap-3 bg-gh-card border border-gh-border rounded-lg p-3 text-left hover:border-gh-blue/40 transition-colors w-full"
                  >
                    <span className="text-xs text-gh-muted w-5 shrink-0 mt-0.5 text-right">{q.id}.</span>
                    {grade === 'correct' && <CheckCircle size={16} className="text-gh-green shrink-0 mt-0.5" />}
                    {grade === 'incorrect' && <XCircle size={16} className="text-gh-red shrink-0 mt-0.5" />}
                    {grade === 'manual' && <Minus size={16} className="text-gh-muted shrink-0 mt-0.5" />}
                    <span className="text-sm text-gh-text leading-snug line-clamp-2">{q.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Actions */}
      <div className="flex gap-3 justify-center pt-2">
        <Link
          href="/"
          className="flex items-center gap-2 bg-gh-card border border-gh-border hover:border-gh-blue/40 text-gh-muted hover:text-gh-text text-sm px-5 py-2.5 rounded-lg transition-colors"
        >
          <RefreshCw size={14} />
          Reiniciar
        </Link>
      </div>
    </div>
  );
}
