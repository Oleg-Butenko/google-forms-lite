import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
	setTitle,
	setDescription,
	addQuestion,
	removeQuestion,
	updateQuestion,
	addOption,
	updateOption,
	removeOption,
	resetBuilder,
} from "../store/formBuilderSlice";
import { useCreateFormMutation } from "../api/formsApi";
import { validateFormBuilder } from "../utils/formUtils";
import type { QuestionInput, QuestionType } from "../api/types";
import { useState } from "react";

export const useFormBuilder = () => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const { title, description, questions } = useAppSelector(
		(s) => s.formBuilder,
	);
	const [validationErrors, setValidationErrors] = useState<
		Record<string, string>
	>({});

	const [createForm, { isLoading, error }] = useCreateFormMutation();

	const handleSave = useCallback(async () => {
		const errors = validateFormBuilder(title, questions);
		if (Object.keys(errors).length > 0) {
			setValidationErrors(errors);
			return;
		}
		setValidationErrors({});

		try {
			const form = await createForm({
				title,
				description,
				questions: questions.map(({ _id: _, ...q }) => q),
			}).unwrap();
			dispatch(resetBuilder());
			navigate(`/forms/${form.id}/fill`);
		} catch {
			// error shown via `error`
		}
	}, [title, description, questions, createForm, dispatch, navigate]);

	return {
		title,
		description,
		questions,
		validationErrors,
		isLoading,
		error,
		handleSave,
		setTitle: (v: string) => dispatch(setTitle(v)),
		setDescription: (v: string) => dispatch(setDescription(v)),
		addQuestion: (type: QuestionType) => dispatch(addQuestion(type)),
		removeQuestion: (id: string) => dispatch(removeQuestion(id)),
		updateQuestion: (id: string, patch: Partial<QuestionInput>) =>
			dispatch(updateQuestion({ _id: id, patch })),
		addOption: (id: string) => dispatch(addOption(id)),
		updateOption: (id: string, index: number, value: string) =>
			dispatch(updateOption({ _id: id, index, value })),
		removeOption: (id: string, index: number) =>
			dispatch(removeOption({ _id: id, index })),
	};
};
