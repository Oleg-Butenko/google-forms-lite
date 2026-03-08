import type { Question } from '../api/types';
import styles from './QuestionFiller.module.css';

interface Props {
  question: Question;
  value: string | string[] | undefined;
  error?: string;
  onChange: (value: string | string[]) => void;
}

export default function QuestionFiller({ question, value, error, onChange }: Props) {
  const handleCheckbox = (option: string, checked: boolean) => {
    const current = (value as string[]) ?? [];
    onChange(checked ? [...current, option] : current.filter((v) => v !== option));
  };

  return (
    <div className={styles.questionBlock}>
      <label className={styles.questionLabel}>
        {question.text}
        {question.required && <span className={styles.required}> *</span>}
      </label>

      {question.type === 'TEXT' && (
        <input
          type="text"
          placeholder="Your answer"
          value={(value as string) ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className={error ? 'field-error' : ''}
        />
      )}

      {question.type === 'DATE' && (
        <input
          type="date"
          value={(value as string) ?? ''}
          onChange={(e) => onChange(e.target.value)}
          className={error ? 'field-error' : ''}
        />
      )}

      {question.type === 'MULTIPLE_CHOICE' && (
        <div className={styles.optionsList}>
          {question.options.map((opt) => (
            <label key={opt} className={styles.optionLabel}>
              <input
                type="radio"
                name={question.id}
                value={opt}
                checked={(value as string) === opt}
                onChange={() => onChange(opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      )}

      {question.type === 'CHECKBOX' && (
        <div className={styles.optionsList}>
          {question.options.map((opt) => (
            <label key={opt} className={styles.optionLabel}>
              <input
                type="checkbox"
                value={opt}
                checked={((value as string[]) ?? []).includes(opt)}
                onChange={(e) => handleCheckbox(opt, e.target.checked)}
              />
              {opt}
            </label>
          ))}
        </div>
      )}

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}
