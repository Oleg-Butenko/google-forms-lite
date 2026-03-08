import { useState, useCallback } from 'react';
import type { Question } from '../api/types';
import { buildAnswerForSubmit, validateFormAnswers } from '../utils/formUtils';
import { useSubmitResponseMutation } from '../api/formsApi';

export const useFormFiller = (formId: string, questions: Question[]) => {
  const [answers, setAnswers] = useState<Map<string, string | string[]>>(new Map());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const [submitResponse, { isLoading, error: submitError }] = useSubmitResponseMutation();

  const handleChange = useCallback((questionId: string, value: string | string[]) => {
    setAnswers((prev) => new Map(prev).set(questionId, value));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  }, []);

  const handleSubmit = useCallback(async () => {
    const validationErrors = validateFormAnswers(questions, answers);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const answerInputs = questions
      .filter((q) => answers.has(q.id))
      .map((q) => buildAnswerForSubmit(q.id, q.type, answers.get(q.id)!));

    try {
      await submitResponse({ formId, answers: answerInputs }).unwrap();
      setSubmitted(true);
    } catch {
      // error handled via submitError
    }
  }, [formId, questions, answers, submitResponse]);

  return { answers, errors, submitted, isLoading, submitError, handleChange, handleSubmit };
};
