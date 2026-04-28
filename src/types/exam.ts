export type QuestionType =
  | 'theory-radio'
  | 'theory-checkbox'
  | 'code-fix'
  | 'code-write'
  | 'pattern-radio'
  | 'pattern-checkbox';

export type Category = 'Teoría' | 'Corrección de Código' | 'Escritura de Código' | 'Patrones';

export interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface Question {
  id: number;
  type: QuestionType;
  category: Category;
  title: string;
  description?: string;
  code?: string;
  options?: Option[];
  solutionCode?: string;
  solutionExplanation?: string;
}

export type AnswerMap = Record<number, string[]>;
export type CodeMap   = Record<number, string>;
