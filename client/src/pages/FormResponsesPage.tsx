import { Link, useParams } from 'react-router-dom';
import { useGetFormQuery, useGetResponsesQuery } from '../api/formsApi';
import { getDisplayAnswer } from '../utils/formUtils';
import styles from './FormResponsesPage.module.css';

export default function FormResponsesPage() {
  const { id } = useParams<{ id: string }>();
  const { data: form, isLoading: formLoading } = useGetFormQuery(id!);
  const { data: responses, isLoading: responsesLoading } = useGetResponsesQuery(id!);

  const isLoading = formLoading || responsesLoading;

  if (isLoading) return <div className="spinner" />;
  if (!form)
    return (
      <div className="page-content">
        <div className="alert-error">Form not found.</div>
      </div>
    );

  return (
    <>
      <header className="page-header">
        <Link to="/">← Home</Link>
        <h1>{form.title} — Responses</h1>
      </header>

      <main className="page-content">
        <div className={`card ${styles.summaryBar}`}>
          <div>
            <span className={styles.count}>{responses?.length ?? 0}</span>
            <span className={styles.countLabel}> response{responses?.length !== 1 ? 's' : ''}</span>
          </div>
          <Link to={`/forms/${id}/fill`}>
            <button className="btn-secondary">Fill Out Again</button>
          </Link>
        </div>

        {!responses?.length && (
          <div className="empty-state card">
            <p style={{ fontSize: 40, marginBottom: 12 }}>📭</p>
            <p>No responses yet.</p>
          </div>
        )}

        {responses?.map((response, ri) => (
          <div key={response.id} className="card">
            <div className={styles.responseHeader}>
              <span className="tag">Response #{ri + 1}</span>
              <span className={styles.responseDate}>
                {new Date(response.submittedAt).toLocaleString()}
              </span>
            </div>

            <div className={styles.answers}>
              {form.questions.map((q) => {
                const answer = response.answers.find((a) => a.questionId === q.id);
                return (
                  <div key={q.id} className={styles.answerRow}>
                    <p className={styles.questionText}>{q.text}</p>
                    <p className={styles.answerText}>
                      {answer ? getDisplayAnswer(q, answer) : <em>—</em>}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </main>
    </>
  );
}
