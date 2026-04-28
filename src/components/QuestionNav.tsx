'use client';

import { Question, AnswerMap, CodeMap } from '@/types/exam';

interface Props {
  questions: Question[];
  current: number;
  answers: AnswerMap;
  writtenCode: CodeMap;
  isSubmitted: boolean;
  onSelect: (id: number) => void;
}

function isAnswered(q: Question, answers: AnswerMap, writtenCode: CodeMap): boolean {
  if (q.type === 'code-write') return (writtenCode[q.id] ?? '').trim().length > 0;
  return (answers[q.id] ?? []).length > 0;
}

const categoryColor: Record<string, string> = {
  'Teoría': 'bg-gh-blue/20 text-gh-blue border-gh-blue/40',
  'Corrección de Código': 'bg-gh-orange/20 text-gh-orange border-gh-orange/40',
  'Escritura de Código': 'bg-gh-purple/20 text-gh-purple border-gh-purple/40',
  'Patrones': 'bg-gh-green/20 text-gh-green border-gh-green/40',
};

export default function QuestionNav({ questions, current, answers, writtenCode, isSubmitted, onSelect }: Props) {
  const groups = [
    { label: 'Teoría', ids: [1,2,3,4,5,6,7,8,9,10] },
    { label: 'Corrección de Código', ids: [11,12,13,14,15] },
    { label: 'Escritura de Código', ids: [16,17,18] },
    { label: 'Patrones', ids: [19,20] },
  ];

  return (
    <nav className="w-56 shrink-0 bg-gh-card border-r border-gh-border p-4 overflow-y-auto">
      <p className="text-xs text-gh-muted uppercase tracking-widest mb-4">Preguntas</p>
      {groups.map(({ label, ids }) => (
        <div key={label} className="mb-4">
          <p className={`text-[10px] font-semibold uppercase tracking-widest mb-2 px-1 ${categoryColor[label].split(' ')[1]}`}>
            {label}
          </p>
          <div className="grid grid-cols-5 gap-1">
            {ids.map((id) => {
              const q = questions.find((q) => q.id === id)!;
              const answered = isAnswered(q, answers, writtenCode);
              const isCurrent = current === id;

              let btn =
                'flex items-center justify-center w-8 h-8 text-xs rounded border transition-colors cursor-pointer ';

              if (isCurrent) {
                btn += 'border-gh-blue bg-gh-blue/20 text-gh-blue font-bold';
              } else if (isSubmitted && q.type !== 'code-write') {
                const userAnswers = answers[id] ?? [];
                const correctIds = (q.options ?? []).filter((o) => o.isCorrect).map((o) => o.id);
                const correct =
                  userAnswers.length === correctIds.length &&
                  userAnswers.every((a) => correctIds.includes(a));
                btn += correct
                  ? 'border-gh-green/40 bg-gh-green/10 text-gh-green'
                  : 'border-gh-red/40 bg-gh-red/10 text-gh-red';
              } else if (answered) {
                btn += 'border-gh-border bg-gh-border/30 text-gh-text';
              } else {
                btn += 'border-gh-border text-gh-muted hover:border-gh-blue/40 hover:text-gh-text';
              }

              return (
                <button key={id} className={btn} onClick={() => onSelect(id)}>
                  {id}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Legend */}
      <div className="mt-6 space-y-1.5 text-[10px] text-gh-muted">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded border border-gh-border bg-gh-border/30" />
          Respondida
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded border border-gh-border" />
          Sin responder
        </div>
        {isSubmitted && (
          <>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded border border-gh-green/40 bg-gh-green/10" />
              Correcta
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded border border-gh-red/40 bg-gh-red/10" />
              Incorrecta
            </div>
          </>
        )}
      </div>
    </nav>
  );
}
