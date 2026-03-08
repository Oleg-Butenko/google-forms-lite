import { Link, useParams } from 'react-router-dom';
import { useGetFormQuery } from '../api/formsApi';
import { useFormFiller } from '../hooks/useFormFiller';
import QuestionFiller from '../components/QuestionFiller';
import styles from './FormFillerPage.module.css';

export default function FormFillerPage() {
  const { id } = useParams<{ id: string }>();
  const { data: form, isLoading, error } = useGetFormQuery(id!);

  const {
    answers,
    errors,
    submitted,
    isLoading: isSubmitting,
    submitError,
    handleChange,
    handleSubmit,
  } = useFormFiller(id!, form?.questions ?? []);

  if (isLoading) return <div className="spinner" />;
  if (error || !form)
    return (
      <div className="page-content">
        <div className="alert-error">Form not found.</div>
      </div>
    );

  if (submitted) {
    return (
      <>
        <header className="page-header">
          <Link to="/">← Home</Link>
          <h1>{form.title}</h1>
        </header>
        <main className="page-content">
          <div className={`card ${styles.successCard}`}>
            <p style={{ fontSize: 48 }}>✅</p>
            <h2>Response recorded!</h2>
            <p>Your answer has been submitted successfully.</p>
            <div className={styles.successActions}>
              <Link to="/">
                <button className="btn-secondary">Back to Home</button>
              </Link>
              <Link to={`/forms/${id}/responses`}>
                <button className="btn-primary">View Responses</button>
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <header className="page-header">
        <Link to="/">← Home</Link>
        <h1>{form.title}</h1>
      </header>

      <main className="page-content">
        <div className={`card ${styles.formHeader}`}>
          <div className={styles.accentBar} />
          <h2 className={styles.formTitle}>{form.title}</h2>
          {form.description && <p className={styles.formDesc}>{form.description}</p>}
        </div>

        {form.questions.map((q) => (
          <div key={q.id} className="card">
            <QuestionFiller
              question={q}
              value={answers.get(q.id)}
              error={errors[q.id]}
              onChange={(val) => handleChange(q.id, val)}
            />
          </div>
        ))}

        {form.questions.length === 0 && (
          <div className="empty-state card">This form has no questions yet.</div>
        )}

        {submitError && (
          <div className="alert-error">Failed to submit. Please try again.</div>
        )}

        <div className={styles.submitBar}>
          <button
            className="btn-primary"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting…' : 'Submit'}
          </button>
        </div>
      </main>
    </>
  );
}
