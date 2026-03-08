import type { QuestionInput, QuestionType } from '../api/types';
import { QUESTION_TYPE_LABELS } from '../utils/formUtils';
import styles from './QuestionBuilder.module.css';

interface Props {
  question: QuestionInput & { _id: string };
  index: number;
  error?: string;
  onUpdate: (patch: Partial<QuestionInput>) => void;
  onRemove: () => void;
  onAddOption: () => void;
  onUpdateOption: (index: number, value: string) => void;
  onRemoveOption: (index: number) => void;
}

const QUESTION_TYPES: QuestionType[] = ['TEXT', 'MULTIPLE_CHOICE', 'CHECKBOX', 'DATE'];

export default function QuestionBuilder({
  question,
  index,
  error,
  onUpdate,
  onRemove,
  onAddOption,
  onUpdateOption,
  onRemoveOption,
}: Props) {
  const hasOptions = question.type === 'MULTIPLE_CHOICE' || question.type === 'CHECKBOX';

  return (
    <div className={`card ${styles.questionCard}`}>
      <div className={styles.questionHeader}>
        <span className={styles.questionIndex}>Q{index + 1}</span>
        <div className={styles.questionControls}>
          <select
            value={question.type}
            onChange={(e) => onUpdate({ type: e.target.value as QuestionType, options: [] })}
            className={styles.typeSelect}
          >
            {QUESTION_TYPES.map((t) => (
              <option key={t} value={t}>{QUESTION_TYPE_LABELS[t]}</option>
            ))}
          </select>
          <button className="btn-icon btn-danger" onClick={onRemove} title="Remove question">✕</button>
        </div>
      </div>

      <input
        type="text"
        placeholder="Question text"
        value={question.text}
        onChange={(e) => onUpdate({ text: e.target.value })}
        className={error ? 'field-error' : ''}
      />
      {error && <p className="error-text">{error}</p>}

      <label className={styles.requiredLabel}>
        <input
          type="checkbox"
          checked={question.required ?? false}
          onChange={(e) => onUpdate({ required: e.target.checked })}
        />
        Required
      </label>

      {hasOptions && (
        <div className={styles.options}>
          <p className={styles.optionsLabel}>Options:</p>
          {(question.options ?? []).map((opt, i) => (
            <div key={i} className={styles.optionRow}>
              <span className={styles.optionBullet}>
                {question.type === 'CHECKBOX' ? '☐' : '○'}
              </span>
              <input
                type="text"
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => onUpdateOption(i, e.target.value)}
              />
              <button className="btn-icon btn-danger" onClick={() => onRemoveOption(i)} title="Remove option">✕</button>
            </div>
          ))}
          <button className="btn-secondary" style={{ marginTop: 8 }} onClick={onAddOption}>
            + Add Option
          </button>
        </div>
      )}
    </div>
  );
}
