import { useCallback, useEffect, useReducer } from "react";
import { formReducer } from "../../model/reducer";
import { selectIsLastPage, selectVisibleQuestions } from "../../model/selectors";
import { initialFormState } from "../../model/state";
import { validateQuestions, hasErrors } from "../../model/validation";
import { Button } from "../../../shared/ui/Button/Button";
import { Modal } from "../../../shared/ui/Modal/Modal";
import { AnswerValue } from "../../model/types";
import { QuestionField } from "../QuestionField";
import { Question } from "../../model/types";
import { Typography } from "../../../shared/ui/Typography/Typography";
import { Header } from "../Header/Header";
import cls from "./FormModal.module.css";

type Props = {
  onClose: () => void;
  isOpen: boolean;
};

export const FormModal = ({ onClose, isOpen }: Props) => {
  const [state, dispatch] = useReducer(formReducer, initialFormState);
  const visibleQuestions = selectVisibleQuestions(state.questions, state);
  const isLastPage = selectIsLastPage(state);

  const hasStartedForm = Object.values(state.answers).some((answer) => {
    if (typeof answer === "string") {
      return answer.trim() !== "";
    }

    if (Array.isArray(answer)) {
      return answer.length > 0;
    }

    return answer === true;
  });

  const handleClose = useCallback(() => {
    if (state.status === "ready" && hasStartedForm) {
      const shouldClose = window.confirm(
        "You have unsaved answers. Are you sure you want to close the form?",
      );

      if (!shouldClose) {
        return;
      }
    }

    onClose();
  }, [hasStartedForm, onClose, state.status]);

  const handleAnswerChange = useCallback((id: string, value: AnswerValue) => {
    dispatch({
      type: "SET_ANSWER",
      id,
      value,
    });
  }, []);

  useEffect(() => {
    dispatch({ type: "OPEN" });

    fetch("/questions.json")
      .then((res) => {
        return res.json();
      })
      .then((questions: Omit<Question, "id">[]) => {
        const normalizedQuestions: Question[] = questions.map((question, index) => ({
          ...question,
          id: `question-${index + 1}`,
        }));
        dispatch({ type: "LOAD_OK", questions: normalizedQuestions });
      })
      .catch(() => {
        dispatch({ type: "LOAD_FAIL", message: "Failed to load form" });
      });
  }, []);

  const handlePrev = useCallback(() => {
    dispatch({ type: "PREV" });
  }, []);

  const handleContinue = useCallback(() => {
    const errors = validateQuestions(visibleQuestions, state.answers);

    if (hasErrors(errors)) {
      dispatch({ type: "VALIDATION_FAIL", errors });
      return;
    }

    dispatch({ type: "NEXT" });
  }, [state.answers, visibleQuestions]);

  const handleSubmit = useCallback(() => {
    const errors = validateQuestions(state.questions, state.answers);

    if (hasErrors(errors)) {
      dispatch({ type: "VALIDATION_FAIL", errors });
      return;
    }

    dispatch({ type: "SUBMIT_OK" });
  }, [state.answers, state.questions]);

  if (state.status === "loading") {
    return <div>Loading…</div>;
  }

  if (state.status === "error") {
    return (
      <div>
        Error loading form
        <button onClick={handleClose}>Close</button>
      </div>
    );
  }

  if (state.status === "success") {
    return (
      <Modal
        header={
          <Header
            title="Successful"
            canGoBack={false}
            size="S"
            backgroundColor="green"
            textWeight="regular"
          />
        }
        content={
          <div className={cls.success}>
            <div className={cls.iconWrapper}>
              <div className={cls.icon}></div>
            </div>
            <Typography weight="medium" variant="header" align="center">
              Thanks for the info!
            </Typography>
            <Typography>This information is very important to us.</Typography>
          </div>
        }
        button={
          <Button
            type="secondary"
            name="success-close"
            title="Close"
            onClick={handleClose}
            stretch
          />
        }
        isOpen={isOpen}
        onClose={handleClose}
      />
    );
  }

  if (state.status !== "ready") {
    return null;
  }

  return (
    <Modal
      header={
        <Header title="Fill in the form" canGoBack={state.currentPage > 0} onBack={handlePrev} />
      }
      content={
        <div key={state.currentPage} className={cls.content}>
          {visibleQuestions.map((question) => (
            <QuestionField
              key={question.id}
              question={question}
              value={state.answers[question.id] ?? null}
              error={state.errors[question.id]}
              onChange={handleAnswerChange}
            />
          ))}
        </div>
      }
      button={
        <Button
          name={isLastPage ? "submit" : "continue"}
          title={isLastPage ? "Finish" : "Continue"}
          onClick={isLastPage ? handleSubmit : handleContinue}
          stretch
        />
      }
      isOpen={isOpen}
      onClose={handleClose}
    />
  );
};
