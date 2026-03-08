import { gql } from "graphql-request";
import { baseApi } from "./baseApi";
import type {
	Form,
	FormResponse,
	CreateFormVariables,
	SubmitResponseVariables,
} from "./types";

const GET_FORMS = gql`
	query GetForms {
		forms {
			id
			title
			description
			createdAt
			questions {
				id
				text
				type
				required
				options
			}
		}
	}
`;

const GET_FORM = gql`
	query GetForm($id: ID!) {
		form(id: $id) {
			id
			title
			description
			createdAt
			questions {
				id
				text
				type
				required
				options
			}
		}
	}
`;

const GET_RESPONSES = gql`
	query GetResponses($formId: ID!) {
		responses(formId: $formId) {
			id
			formId
			submittedAt
			answers {
				questionId
				value
				values
			}
		}
	}
`;

const CREATE_FORM = gql`
	mutation CreateForm(
		$title: String!
		$description: String
		$questions: [QuestionInput!]
	) {
		createForm(
			title: $title
			description: $description
			questions: $questions
		) {
			id
			title
			description
			createdAt
			questions {
				id
				text
				type
				required
				options
			}
		}
	}
`;

const DELETE_FORM = gql`
	mutation DeleteForm($id: ID!) {
		deleteForm(id: $id)
	}
`;

const SUBMIT_RESPONSE = gql`
	mutation SubmitResponse($formId: ID!, $answers: [AnswerInput!]!) {
		submitResponse(formId: $formId, answers: $answers) {
			id
			formId
			submittedAt
			answers {
				questionId
				value
				values
			}
		}
	}
`;

export const formsApi = baseApi.injectEndpoints({
	endpoints: (build) => ({
		getForms: build.query<Form[], void>({
			query: () => ({ document: GET_FORMS }),
			transformResponse: (r: { forms: Form[] }) => r.forms,
			providesTags: ["Form"],
		}),

		getForm: build.query<Form | null, string>({
			query: (id) => ({ document: GET_FORM, variables: { id } }),
			transformResponse: (r: { form: Form | null }) => r.form,
			providesTags: (_result, _err, id) => [{ type: "Form", id }],
		}),

		getResponses: build.query<FormResponse[], string>({
			query: (formId) => ({ document: GET_RESPONSES, variables: { formId } }),
			transformResponse: (r: { responses: FormResponse[] }) => r.responses,
			providesTags: (_result, _err, formId) => [
				{ type: "Response", id: formId },
			],
		}),

		createForm: build.mutation<Form, CreateFormVariables>({
			query: (variables) => ({ document: CREATE_FORM, variables }),
			transformResponse: (r: { createForm: Form }) => r.createForm,
			invalidatesTags: ["Form"],
		}),

		deleteForm: build.mutation<boolean, string>({
			query: (id) => ({ document: DELETE_FORM, variables: { id } }),
			transformResponse: (r: { deleteForm: boolean }) => r.deleteForm,
			invalidatesTags: ["Form"],
		}),

		submitResponse: build.mutation<FormResponse, SubmitResponseVariables>({
			query: (variables) => ({ document: SUBMIT_RESPONSE, variables }),
			transformResponse: (r: { submitResponse: FormResponse }) =>
				r.submitResponse,
			invalidatesTags: (_result, _err, { formId }) => [
				{ type: "Response", id: formId },
			],
		}),
	}),
});

export const {
	useGetFormsQuery,
	useGetFormQuery,
	useGetResponsesQuery,
	useCreateFormMutation,
	useDeleteFormMutation,
	useSubmitResponseMutation,
} = formsApi;
