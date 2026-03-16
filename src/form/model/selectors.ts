import type { FormState, Question } from "./types";

export function selectVisibleQuestions(
  questions: Question[],
  state: FormState,
): Question[] {
  const start = state.currentPage * state.pageSize;
  return questions.slice(start, start + state.pageSize);
}

export function selectPageCount(
  questions: Question[],
  pageSize: number,
): number {
  return Math.ceil(questions.length / pageSize);
}

export function selectIsLastPage(state: FormState): boolean {
  const pageCount = selectPageCount(state.questions, state.pageSize);
  return state.currentPage >= pageCount - 1;
}