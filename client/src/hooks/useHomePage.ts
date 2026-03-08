import { useDeleteFormMutation, useGetFormsQuery } from "../api/formsApi";

export const useHomePage = () => {
	const { data: forms, isLoading, error } = useGetFormsQuery();
	const [deleteForm] = useDeleteFormMutation();

	const handleDelete = async (id: string, title: string) => {
		if (!confirm(`Видалити форму "${title}"?`)) return;
		await deleteForm(id);
	};

	return { forms, isLoading, error, handleDelete };
};
