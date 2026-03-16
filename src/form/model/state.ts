import type { FormState } from "./types";

export const initialFormState: FormState = {
  status: "idle",
  validationTarget: null,

  questions: [],
  currentPage: 0,
  pageSize: 3,

  answers: {},
  errors: {},
  touched: {},

  errorMessage: null,
};
