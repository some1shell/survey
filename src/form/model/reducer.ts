import { initialFormState } from "./state";
import type { FormAction, FormState } from "./types";

export function formReducer(state: FormState, action: FormAction): FormState {
  switch (state.status) {
    case "idle": {
      switch (action.type) {
        case "OPEN":
          return {
            ...state,
            status: "loading",
            errorMessage: null,
          };

        default:
          return state;
      }
    }

    case "loading": {
      switch (action.type) {
        case "LOAD_OK":
          return {
            ...state,
            status: "ready",
            questions: action.questions,
            currentPage: 0,
            errorMessage: null,
          };

        case "LOAD_FAIL":
          return {
            ...state,
            status: "error",
            errorMessage: action.message,
          };

        case "CLOSE":
          return initialFormState;

        default:
          return state;
      }
    }

    case "ready": {
      switch (action.type) {
        case "SET_ANSWER":
          return {
            ...state,
            answers: {
              ...state.answers,
              [action.id]: action.value,
            },
            errors: {
              ...state.errors,
              [action.id]: null,
            },
          };

        case "TOUCH":
          return {
            ...state,
            touched: {
              ...state.touched,
              [action.id]: true,
            },
          };

        case "NEXT":
          return {
            ...state,
            currentPage: state.currentPage + 1,
            errors: {},
          };

        case "PREV":
          return {
            ...state,
            currentPage: Math.max(0, state.currentPage - 1),
          };

        case "VALIDATION_FAIL":
          return {
            ...state,
            errors: {
              ...state.errors,
              ...action.errors,
            },
          };

        case "SUBMIT_OK":
          return {
            ...state,
            status: "success",
            errors: {},
          };

        case "VALIDATE_NEXT":
          return {
            ...state,
            status: "validating",
            validationTarget: "next",
          };

        case "VALIDATE_SUBMIT":
          return {
            ...state,
            status: "validating",
            validationTarget: "submit",
          };

        case "CLOSE":
          return initialFormState;

        default:
          return state;
      }
    }

    case "validating": {
      switch (action.type) {
        case "VALIDATION_OK": {
          if (state.validationTarget === "next") {
            return {
              ...state,
              status: "ready",
              validationTarget: null,
              currentPage: state.currentPage + 1,
              errors: {},
            };
          }

          if (state.validationTarget === "submit") {
            return {
              ...state,
              status: "submitting",
              validationTarget: null,
              errors: {},
            };
          }

          return {
            ...state,
            status: "ready",
            validationTarget: null,
          };
        }

        case "VALIDATION_FAIL":
          return {
            ...state,
            status: "ready",
            validationTarget: null,
            errors: action.errors,
          };

        default:
          return state;
      }
    }

    case "submitting": {
      switch (action.type) {
        case "SUBMIT_OK":
          return {
            ...state,
            status: "success",
          };

        case "SUBMIT_FAIL":
          return {
            ...state,
            status: "error",
            errorMessage: action.message,
          };

        default:
          return state;
      }
    }

    case "success": {
      switch (action.type) {
        case "CLOSE":
          return initialFormState;

        default:
          return state;
      }
    }

    case "error": {
      switch (action.type) {
        case "RETRY":
          return {
            ...state,
            status: "loading",
            errorMessage: null,
          };

        case "CLOSE":
          return initialFormState;

        default:
          return state;
      }
    }

    default:
      return state;
  }
}
