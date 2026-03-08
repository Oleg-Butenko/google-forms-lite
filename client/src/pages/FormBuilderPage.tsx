import { Link } from "react-router-dom";
import { useFormBuilder } from "../hooks/useFormBuilder";
import QuestionBuilder from "../components/QuestionBuilder";
import { QUESTION_TYPE_LABELS } from "../utils/formUtils";
import type { QuestionType } from "../api/types";
import styles from "./FormBuilderPage.module.css";

const ADD_TYPES: QuestionType[] = [
	"TEXT",
	"MULTIPLE_CHOICE",
	"CHECKBOX",
	"DATE",
];

export default function FormBuilderPage() {
	const {
		title,
		description,
		questions,
		validationErrors,
		isLoading,
		error,
		handleSave,
		setTitle,
		setDescription,
		addQuestion,
		removeQuestion,
		updateQuestion,
		addOption,
		updateOption,
		removeOption,
	} = useFormBuilder();

	return (
		<>
			<header className="page-header">
				<Link to="/">← Back</Link>
				<h1>New Form</h1>
			</header>

			<main className="page-content">
				<div className={`card ${styles.metaCard}`}>
					<div className={styles.accentBar} />
					<div className={styles.metaFields}>
						<input
							type="text"
							placeholder="Form title *"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							className={`${styles.titleInput} ${validationErrors.title ? "field-error" : ""}`}
						/>
						{validationErrors.title && (
							<p className="error-text">{validationErrors.title}</p>
						)}
						<textarea
							placeholder="Form description (optional)"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							rows={2}
							className={styles.descInput}
						/>
					</div>
				</div>

				{questions.map((q, i) => (
					<QuestionBuilder
						key={q._id}
						question={q}
						index={i}
						error={validationErrors[q._id]}
						onUpdate={(patch) => updateQuestion(q._id, patch)}
						onRemove={() => removeQuestion(q._id)}
						onAddOption={() => addOption(q._id)}
						onUpdateOption={(idx, val) => updateOption(q._id, idx, val)}
						onRemoveOption={(idx) => removeOption(q._id, idx)}
					/>
				))}

				<div className={`card ${styles.addCard}`}>
					<p className={styles.addLabel}>Add question:</p>
					<div className={styles.addButtons}>
						{ADD_TYPES.map((t) => (
							<button
								key={t}
								className="btn-secondary"
								onClick={() => addQuestion(t)}
							>
								+ {QUESTION_TYPE_LABELS[t]}
							</button>
						))}
					</div>
				</div>

				{error && (
					<div className="alert-error">
						Failed to save form. Please try again.
					</div>
				)}

				<div className={styles.saveBar}>
					<button
						className="btn-primary"
						onClick={handleSave}
						disabled={isLoading}
					>
						{isLoading ? "Saving…" : "Save & Preview Form"}
					</button>
				</div>
			</main>
		</>
	);
}
