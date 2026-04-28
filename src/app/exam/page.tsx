'use client';

import { useReducer, useEffect, useCallback, useState } from 'react';
import { questions } from '@/data/questions';
import { AnswerMap, CodeMap } from '@/types/exam';
import QuestionNav from '@/components/QuestionNav';
import QuestionCard from '@/components/Question';
import ResultsPanel from '@/components/ResultsPanel';
import { ChevronLeft, ChevronRight, Send } from 'lucide-react';

interface State {
  current: number;
  answers: AnswerMap;
  writtenCode: CodeMap;
  isSubmitted: boolean;
  timeElapsed: number;
  showResults: boolean;
}

type Action =
  | { type: 'ANSWER'; questionId: number; optionId: string; isCheckbox: boolean }
  | { type: 'CODE_CHANGE'; questionId: number; code: string }
  | { type: 'NAVIGATE'; to: number }
  | { type: 'SUBMIT' }
  | { type: 'TICK' }
  | { type: 'SHOW_RESULTS' }
  | { type: 'REVIEW'; questionId: number };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ANSWER': {
      const prev = state.answers[action.questionId] ?? [];
      let next: string[];
      if (action.isCheckbox) {
        next = prev.includes(action.optionId)
          ? prev.filter((id) => id !== action.optionId)
          : [...prev, action.optionId];
      } else {
        next = [action.optionId];
      }
      return { ...state, answers: { ...state.answers, [action.questionId]: next } };
    }
    case 'CODE_CHANGE':
      return { ...state, writtenCode: { ...state.writtenCode, [action.questionId]: action.code } };
    case 'NAVIGATE':
      return { ...state, current: action.to };
    case 'SUBMIT':
      return { ...state, isSubmitted: true, showResults: true };
    case 'TICK':
      return { ...state, timeElapsed: state.timeElapsed + 1 };
    case 'SHOW_RESULTS':
      return { ...state, showResults: true };
    case 'REVIEW':
      return { ...state, showResults: false, current: action.questionId };
    default:
      return state;
  }
}

function formatTime(s: number): string {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  return `${m}:${(s % 60).toString().padStart(2, '0')}`;
}

function answeredCount(state: State): number {
  return questions.filter((q) => {
    if (q.type === 'code-write') return (state.writtenCode[q.id] ?? '').trim().length > 0;
    return (state.answers[q.id] ?? []).length > 0;
  }).length;
}

export default function ExamPage() {
  const [state, dispatch] = useReducer(reducer, {
    current: 1,
    answers: {},
    writtenCode: {},
    isSubmitted: false,
    timeElapsed: 0,
    showResults: false,
  });

  const [confirmSubmit, setConfirmSubmit] = useState(false);

  // Timer
  useEffect(() => {
    if (state.isSubmitted) return;
    const interval = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(interval);
  }, [state.isSubmitted]);

  const currentQuestion = questions.find((q) => q.id === state.current)!;
  const currentIndex = questions.findIndex((q) => q.id === state.current);

  const handleAnswer = useCallback((questionId: number, optionId: string) => {
    const q = questions.find((q) => q.id === questionId)!;
    const isCheckbox = q.type === 'theory-checkbox' || q.type === 'pattern-checkbox';
    dispatch({ type: 'ANSWER', questionId, optionId, isCheckbox });
  }, []);

  const handleCodeChange = useCallback((questionId: number, code: string) => {
    dispatch({ type: 'CODE_CHANGE', questionId, code });
  }, []);

  const handleSubmit = () => {
    if (confirmSubmit) {
      dispatch({ type: 'SUBMIT' });
      setConfirmSubmit(false);
    } else {
      setConfirmSubmit(true);
    }
  };

  const done = answeredCount(state);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="flex items-center gap-4 px-4 py-3 bg-gh-card border-b border-gh-border shrink-0 flex-wrap">
        <h1 className="text-sm font-semibold text-gh-text mr-auto">
          Prueba Técnica · Java &amp; Spring Boot
        </h1>
        <span className="text-xs text-gh-muted">
          {done} / {questions.length} respondidas
        </span>
        <div className="text-xs font-mono text-gh-muted bg-gh-bg border border-gh-border px-2.5 py-1 rounded">
          {formatTime(state.timeElapsed)}
        </div>
        {state.isSubmitted ? (
          <button
            onClick={() => dispatch({ type: 'SHOW_RESULTS' })}
            className="flex items-center gap-1.5 text-xs bg-gh-blue/10 border border-gh-blue/30 text-gh-blue px-3 py-1.5 rounded-lg"
          >
            Ver resultados
          </button>
        ) : confirmSubmit ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-gh-orange">¿Confirmar envío?</span>
            <button
              onClick={handleSubmit}
              className="text-xs bg-gh-green/10 border border-gh-green/30 text-gh-green px-3 py-1.5 rounded-lg hover:bg-gh-green/20 transition-colors"
            >
              Sí, enviar
            </button>
            <button
              onClick={() => setConfirmSubmit(false)}
              className="text-xs bg-gh-card border border-gh-border text-gh-muted px-3 py-1.5 rounded-lg hover:text-gh-text transition-colors"
            >
              Cancelar
            </button>
          </div>
        ) : (
          <button
            onClick={handleSubmit}
            className="flex items-center gap-1.5 text-xs bg-gh-blue hover:bg-gh-blue/90 text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            <Send size={12} />
            Enviar examen
          </button>
        )}
      </header>

      {/* Body */}
      {state.showResults ? (
        <div className="flex-1 overflow-y-auto">
          <ResultsPanel
            questions={questions}
            answers={state.answers}
            writtenCode={state.writtenCode}
            timeElapsed={state.timeElapsed}
            onReview={(id) => dispatch({ type: 'REVIEW', questionId: id })}
          />
        </div>
      ) : (
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <QuestionNav
            questions={questions}
            current={state.current}
            answers={state.answers}
            writtenCode={state.writtenCode}
            isSubmitted={state.isSubmitted}
            onSelect={(id) => dispatch({ type: 'NAVIGATE', to: id })}
          />

          {/* Question area */}
          <main className="flex-1 overflow-y-auto">
            <div className="max-w-2xl mx-auto px-6 py-8 flex flex-col gap-6">
              <QuestionCard
                question={currentQuestion}
                answers={state.answers}
                writtenCode={state.writtenCode}
                isSubmitted={state.isSubmitted}
                onAnswer={handleAnswer}
                onCodeChange={handleCodeChange}
              />

              {/* Navigation buttons */}
              <div className="flex justify-between pt-2">
                <button
                  onClick={() => dispatch({ type: 'NAVIGATE', to: questions[currentIndex - 1].id })}
                  disabled={currentIndex === 0}
                  className="flex items-center gap-1.5 text-sm text-gh-muted hover:text-gh-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={16} />
                  Anterior
                </button>
                <button
                  onClick={() => dispatch({ type: 'NAVIGATE', to: questions[currentIndex + 1].id })}
                  disabled={currentIndex === questions.length - 1}
                  className="flex items-center gap-1.5 text-sm text-gh-muted hover:text-gh-text disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  Siguiente
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
