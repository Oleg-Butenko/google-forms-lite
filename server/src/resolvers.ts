import { v4 as uuidv4 } from "uuid";
import { store } from "./store";
import { QuestionInput, AnswerInput } from "./types";

export const resolvers = {
	Query: {
		forms: () => Array.from(store.forms.values()),

		form: (_: unknown, { id }: { id: string }) => {
			return store.forms.get(id) ?? null;
		},

		responses: (_: unknown, { formId }: { formId: string }) => {
			return store.responses.get(formId) ?? [];
		},
	},

	Mutation: {
		createForm: (
			_: unknown,
			{
				title,
				description,
				questions,
			}: { title: string; description?: string; questions?: QuestionInput[] },
		) => {
			const form = {
				id: uuidv4(),
				title,
				description: description ?? "",
				questions: (questions ?? []).map((q) => ({
					id: uuidv4(),
					text: q.text,
					type: q.type,
					required: q.required ?? false,
					options: q.options ?? [],
				})),
				createdAt: new Date().toISOString(),
			};

			store.forms.set(form.id, form);
			store.responses.set(form.id, []);
			return form;
		},

		submitResponse: (
			_: unknown,
			{ formId, answers }: { formId: string; answers: AnswerInput[] },
		) => {
			if (!store.forms.has(formId)) {
				throw new Error(`Form with id "${formId}" not found`);
			}

			const response = {
				id: uuidv4(),
				formId,
				answers: answers.map((a) => ({
					questionId: a.questionId,
					value: a.value ?? null,
					values: a.values ?? [],
				})),
				submittedAt: new Date().toISOString(),
			};

			const existing = store.responses.get(formId) ?? [];
			store.responses.set(formId, [...existing, response]);
			return response;
		},

		deleteForm: (_: unknown, { id }: { id: string }) => {
			if (!store.forms.has(id)) return false;
			store.forms.delete(id);
			store.responses.delete(id);
			return true;
		},
	},
};
