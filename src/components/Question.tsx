'use client';

import { Question as QuestionType, AnswerMap, CodeMap } from '@/types/exam';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface Props {
  question: QuestionType;
  answers: AnswerMap;
  writtenCode: CodeMap;
  isSubmitted: boolean;
  onAnswer: (questionId: number, optionId: string) => void;
  onCodeChange: (questionId: number, code: string) => void;
}

const categoryBadge: Record<string, string> = {
  'Teoría': 'bg-gh-blue/10 text-gh-blue border border-gh-blue/30',
  'Corrección de Código': 'bg-gh-orange/10 text-gh-orange border border-gh-orange/30',
  'Escritura de Código': 'bg-gh-purple/10 text-gh-purple border border-gh-purple/30',
  'Patrones': 'bg-gh-green/10 text-gh-green border border-gh-green/30',
};

export default function Question({ question, answers, writtenCode, isSubmitted, onAnswer, onCodeChange }: Props) {
  const selected = answers[question.id] ?? [];
  const code = writtenCode[question.id] ?? '';
  const isCheckbox = question.type === 'theory-checkbox' || question.type === 'pattern-checkbox';
  const isCodeWrite = question.type === 'code-write';
  const isCodeFix = question.type === 'code-fix';

  function getOptionStyle(optionId: string): string {
    const base = 'flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ';
    const isSelected = selected.includes(optionId);

    if (!isSubmitted) {
      return base + (isSelected
        ? 'border-gh-blue/60 bg-gh-blue/10 text-gh-text'
        : 'border-gh-border bg-gh-card hover:border-gh-blue/30 text-gh-muted hover:text-gh-text');
    }

    // post-submit
    const option = question.options!.find((o) => o.id === optionId)!;
    if (option.isCorrect && isSelected) return base + 'border-gh-green/60 bg-gh-green/10 text-gh-text';
    if (option.isCorrect && !isSelected) return base + 'border-gh-green/40 bg-gh-green/5 text-gh-text';
    if (!option.isCorrect && isSelected) return base + 'border-gh-red/60 bg-gh-red/10 text-gh-text';
    return base + 'border-gh-border/40 bg-gh-card/50 text-gh-muted';
  }

  function getOptionIcon(optionId: string) {
    if (!isSubmitted) return null;
    const option = question.options!.find((o) => o.id === optionId)!;
    const isSelected = selected.includes(optionId);
    if (option.isCorrect) return <CheckCircle size={16} className="text-gh-green shrink-0 mt-0.5" />;
    if (!option.isCorrect && isSelected) return <XCircle size={16} className="text-gh-red shrink-0 mt-0.5" />;
    return null;
  }

  function isCorrectOverall(): boolean | null {
    if (!isSubmitted || isCodeWrite) return null;
    const correctIds = (question.options ?? []).filter((o) => o.isCorrect).map((o) => o.id);
    return (
      selected.length === correctIds.length &&
      selected.every((s) => correctIds.includes(s))
    );
  }

  const overallCorrect = isCorrectOverall();

  return (
    <div className="flex flex-col gap-5">
      {/* Category badge + question number */}
      <div className="flex items-center gap-3 flex-wrap">
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryBadge[question.category]}`}>
          {question.category}
        </span>
        <span className="text-xs text-gh-muted">Pregunta {question.id} de 20</span>
        {isSubmitted && overallCorrect !== null && (
          <span className={`text-xs font-medium flex items-center gap-1 ${overallCorrect ? 'text-gh-green' : 'text-gh-red'}`}>
            {overallCorrect ? <CheckCircle size={13} /> : <XCircle size={13} />}
            {overallCorrect ? 'Correcta' : 'Incorrecta'}
          </span>
        )}
      </div>

      {/* Title */}
      <h2 className="text-base font-semibold text-gh-text leading-relaxed">
        {question.title}
      </h2>

      {/* Description */}
      {question.description && (
        <p className="text-sm text-gh-muted leading-relaxed">{question.description}</p>
      )}

      {/* Code block */}
      {question.code && (
        <pre className="bg-gh-bg border border-gh-border rounded-lg p-4 overflow-x-auto text-gh-text text-sm leading-relaxed whitespace-pre">
          {question.code}
        </pre>
      )}

      {/* Options (radio/checkbox) */}
      {!isCodeWrite && question.options && (
        <div className="flex flex-col gap-2">
          {isCheckbox && !isSubmitted && (
            <p className="text-xs text-gh-muted flex items-center gap-1.5">
              <AlertCircle size={12} />
              Selecciona todas las opciones correctas
            </p>
          )}
          {question.options.map((option) => (
            <button
              key={option.id}
              className={getOptionStyle(option.id)}
              onClick={() => !isSubmitted && onAnswer(question.id, option.id)}
              disabled={isSubmitted}
            >
              {/* Input indicator */}
              {!isSubmitted ? (
                <span className={`shrink-0 mt-0.5 w-4 h-4 rounded${isCheckbox ? '' : '-full'} border-2 flex items-center justify-center transition-colors ${
                  selected.includes(option.id) ? 'border-gh-blue bg-gh-blue' : 'border-gh-border'
                }`}>
                  {selected.includes(option.id) && (
                    <span className={`bg-white ${isCheckbox ? 'w-2 h-2 rounded-sm' : 'w-1.5 h-1.5 rounded-full'}`} />
                  )}
                </span>
              ) : (
                getOptionIcon(option.id)
              )}
              <span className="text-sm leading-relaxed text-left whitespace-pre-line">{option.text}</span>
            </button>
          ))}
        </div>
      )}

      {/* Code-write textarea */}
      {isCodeWrite && (
        <div className="flex flex-col gap-2">
          <label className="text-xs text-gh-muted">Tu solución:</label>
          <textarea
            className="bg-gh-bg border border-gh-border rounded-lg p-4 text-gh-text text-sm font-mono leading-relaxed resize-y min-h-48 focus:outline-none focus:border-gh-blue/60 placeholder-gh-muted/50"
            placeholder="// Escribe tu implementación aquí..."
            value={code}
            onChange={(e) => onCodeChange(question.id, e.target.value)}
            disabled={isSubmitted}
            spellCheck={false}
          />
        </div>
      )}

      {/* Solution reveal (post-submit) */}
      {isSubmitted && (question.solutionCode || question.solutionExplanation) && (
        <div className="border border-gh-green/30 bg-gh-green/5 rounded-lg p-4 flex flex-col gap-3">
          <p className="text-xs font-semibold text-gh-green uppercase tracking-wider">
            {isCodeWrite ? 'Solución de referencia' : 'Explicación'}
          </p>
          {question.solutionExplanation && (
            <p className="text-sm text-gh-text leading-relaxed">{question.solutionExplanation}</p>
          )}
          {question.solutionCode && (
            <pre className="bg-gh-bg border border-gh-border rounded p-3 text-sm text-gh-text overflow-x-auto whitespace-pre leading-relaxed">
              {question.solutionCode}
            </pre>
          )}
        </div>
      )}

      {/* Code-fix solution (post-submit) */}
      {isSubmitted && isCodeFix && !question.solutionCode && question.solutionExplanation && null}
    </div>
  );
}
