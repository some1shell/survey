export type QuestionType =
  | "select"
  | "multiple-checkbox"
  | "radio"
  | "textarea"
  | "text"
  | "single-checkbox";

export type QuestionDTO = {
  text: string;
  type: QuestionType;
  required: boolean;
  options?: string[];
};

export type Question = {
  id: string;
  text: string;
  type: QuestionType;
  required: boolean;
  options?: string[];
};

export type AnswerValue =
  | string
  | string[]
  | boolean
  | null;

  export type Answers = Record<string, AnswerValue>;

  export type Errors = Record<string, string | null>;