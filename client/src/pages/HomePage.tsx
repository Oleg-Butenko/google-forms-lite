import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";
import { useHomePage } from "@/hooks/useHomePage";

export default function HomePage() {
	const { forms, isLoading, error, handleDelete } = useHomePage();

	return (
		<>
			<header className="page-header">
				<h1>📋 Google Forms Lite</h1>
			</header>

			<main className="page-content">
				<div className={styles.topBar}>
					<h2 className={styles.sectionTitle}>Your Forms</h2>
					<Link to="/forms/new">
						<button className="btn-primary">+ Create New Form</button>
					</Link>
				</div>

				{isLoading && <div className="spinner" />}

				{error && (
					<div className="alert-error">
						Failed to load forms. Make sure the server is running at{" "}
						<code>http://localhost:4000</code>.
					</div>
				)}

				{!isLoading && !error && forms?.length === 0 && (
					<div className="empty-state card">
						<p style={{ fontSize: 48, marginBottom: 16 }}>📝</p>
						<p>No forms yet. Create your first one!</p>
					</div>
				)}

				{forms?.map((form) => (
					<div key={form.id} className={`card ${styles.formCard}`}>
						<div className={styles.formInfo}>
							<h3 className={styles.formTitle}>{form.title}</h3>
							{form.description && (
								<p className={styles.formDesc}>{form.description}</p>
							)}
							<p className={styles.formMeta}>
								<span>
									{form.questions.length} question
									{form.questions.length !== 1 ? "s" : ""}
								</span>
								<span>·</span>
								<span>{new Date(form.createdAt).toLocaleDateString()}</span>
							</p>
						</div>
						<div className={styles.formActions}>
							<Link to={`/forms/${form.id}/fill`}>
								<button className="btn-secondary">Fill Out</button>
							</Link>
							<Link to={`/forms/${form.id}/responses`}>
								<button className="btn-secondary">Responses</button>
							</Link>
							<button
								className="btn-danger"
								onClick={() => handleDelete(form.id, form.title)}
							>
								Delete
							</button>
						</div>
					</div>
				))}
			</main>
		</>
	);
}
