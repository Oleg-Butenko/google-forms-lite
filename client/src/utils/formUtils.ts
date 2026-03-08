import type { QuestionType, QuestionInput, AnswerInput, Question, Answer } from '../api/types';

let _counter = 0;
export const generateId = () => `draft_${++_counter}_${Date.now()}`;

export const createDraftQuestion = (type: QuestionType): QuestionInput & { _id: string } => ({
  _id: generateId(),
  text: '',
  type,
  required: false,
  options: type === 'MULTIPLE_CHOICE' || type === 'CHECKBOX' ? [''] : [],
});

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  TEXT: 'Text',
  MULTIPLE_CHOICE: 'Multiple Choice',
  CHECKBOX: 'Checkboxes',
  DATE: 'Date',
};

export const buildAnswerForSubmit = (
  questionId: string,
  type: QuestionType,
  rawValue: string | string[]
): AnswerInput => {
  if (type === 'CHECKBOX') {
    return { questionId, values: rawValue as string[] };
  }
  return { questionId, value: rawValue as string };
};

export const getDisplayAnswer = (question: Question, answer: Answer): string => {
  if (question.type === 'CHECKBOX') {
    return (answer.values ?? []).join(', ') || '—';
  }
  return answer.value || '—';
};

export const validateFormAnswers = (
  questions: Question[],
  answers: Map<string, string | string[]>
): Record<string, string> => {
  const errors: Record<string, string> = {};
  for (const q of questions) {
    if (!q.required) continue;
    const val = answers.get(q.id);
    if (!val || (Array.isArray(val) && val.length === 0)) {
      errors[q.id] = 'This field is required';
    }
  }
  return errors;
};

export const validateFormBuilder = (
  title: string,
  questions: Array<QuestionInput & { _id: string }>
): Record<string, string> => {
  const errors: Record<string, string> = {};
  if (!title.trim()) errors.title = 'Title is required';
  questions.forEach((q) => {
    if (!q.text.trim()) errors[q._id] = 'Question text is required';
  });
  return errors;
};
