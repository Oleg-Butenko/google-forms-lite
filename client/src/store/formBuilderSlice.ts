import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { QuestionInput, QuestionType } from '../api/types';
import { createDraftQuestion } from '../utils/formUtils';

interface FormBuilderState {
  title: string;
  description: string;
  questions: (QuestionInput & { _id: string })[];
}

const initialState: FormBuilderState = {
  title: '',
  description: '',
  questions: [],
};

const formBuilderSlice = createSlice({
  name: 'formBuilder',
  initialState,
  reducers: {
    setTitle(state, action: PayloadAction<string>) {
      state.title = action.payload;
    },
    setDescription(state, action: PayloadAction<string>) {
      state.description = action.payload;
    },
    addQuestion(state, action: PayloadAction<QuestionType>) {
      state.questions.push(createDraftQuestion(action.payload));
    },
    removeQuestion(state, action: PayloadAction<string>) {
      state.questions = state.questions.filter((q) => q._id !== action.payload);
    },
    updateQuestion(
      state,
      action: PayloadAction<{ _id: string; patch: Partial<QuestionInput> }>
    ) {
      const q = state.questions.find((q) => q._id === action.payload._id);
      if (q) Object.assign(q, action.payload.patch);
    },
    addOption(state, action: PayloadAction<string>) {
      const q = state.questions.find((q) => q._id === action.payload);
      if (q) q.options = [...(q.options ?? []), ''];
    },
    updateOption(
      state,
      action: PayloadAction<{ _id: string; index: number; value: string }>
    ) {
      const q = state.questions.find((q) => q._id === action.payload._id);
      if (q && q.options) q.options[action.payload.index] = action.payload.value;
    },
    removeOption(state, action: PayloadAction<{ _id: string; index: number }>) {
      const q = state.questions.find((q) => q._id === action.payload._id);
      if (q && q.options) q.options.splice(action.payload.index, 1);
    },
    resetBuilder(_state) {
      return initialState;
    },
  },
});

export const {
  setTitle,
  setDescription,
  addQuestion,
  removeQuestion,
  updateQuestion,
  addOption,
  updateOption,
  removeOption,
  resetBuilder,
} = formBuilderSlice.actions;

export const formBuilderReducer = formBuilderSlice.reducer;
