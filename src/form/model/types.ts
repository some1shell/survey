export type QuestionType =
  | "select"
  | "multiple-checkbox"
  | "radio"
  | "textarea"
  | "text"
  | "single-checkbox";

export type Question = {
  id: string;
  text: string;
  type: QuestionType;
  required: boolean;
  options?: string[];
};

export type AnswerValue = string | string[] | boolean | null;
export type Answers = Record<string, AnswerValue>;
export type Errors = Record<string, string | null>;

export type FormStatus =
  | "idle"
  | "loading"
  | "ready"
  | "validating"
  | "submitting"
  | "success"
  | "error";

export type ValidationTarget = "next" | "submit" | null;

export type FormState = {
  status: FormStatus;
  validationTarget: ValidationTarget;

  questions: Question[];
  currentPage: number;
  pageSize: number;

  answers: Answers;
  errors: Errors;
  touched: Record<string, boolean>;

  errorMessage: string | null;
};

export type FormAction =
  | { type: "OPEN" }
  | { type: "CLOSE" }
  | { type: "LOAD_OK"; questions: Question[] }
  | { type: "LOAD_FAIL"; message: string }
  | { type: "SET_ANSWER"; id: string; value: AnswerValue }
  | { type: "TOUCH"; id: string }
  | { type: "NEXT" }
  | { type: "PREV" }
  | { type: "VALIDATE_NEXT" }
  | { type: "VALIDATE_SUBMIT" }
  | { type: "VALIDATION_OK" }
  | { type: "VALIDATION_FAIL"; errors: Errors }
  | { type: "SUBMIT_START" }
  | { type: "SUBMIT_OK" }
  | { type: "SUBMIT_FAIL"; message: string }
  | { type: "RETRY" };
