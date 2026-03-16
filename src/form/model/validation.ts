import type { Answers, Errors, Question } from "./types";

function validateQuestion(question: Question, value: unknown): string | null {
  if (question.type === "multiple-checkbox") {
    if (!Array.isArray(value)) {
      return question.required ? "Select at least 2 options" : null;
    }
    if (question.required && value.length < 2) {
      return "Select at least 2 options";
    }
    return null;
  }

  if (!question.required) {
    return null;
  }

  if (typeof value === "string") {
    return value.trim() === "" ? "Required" : null;
  }

  if (Array.isArray(value)) {
    return value.length === 0 ? "Required" : null;
  }

  if (typeof value === "boolean") {
    return value ? null : "Required";
  }

  return "Required";
}

export function validateQuestions(
  questions: Question[],
  answers: Answers,
): Errors {
  const errors: Errors = {};

  for (const question of questions) {
    errors[question.id] = validateQuestion(question, answers[question.id]);
  }

  return errors;
}

export function hasErrors(errors: Errors): boolean {
  return Object.values(errors).some(Boolean);
}
