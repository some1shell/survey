import { useCallback, useEffect, useReducer } from "react";
import { formReducer } from "../../model/reducer";
import { initialFormState } from "../../model/state";
import { Button } from "../../../shared/ui/Button/Button";
import { Modal } from "../../../shared/ui/Modal/Modal";
import { AnswerValue } from "../../model/types";
import { QuestionField } from "../QuestionField";
import { Question } from "../../model/types";
import cls from './FormModal.module.css';

type Props = {
    onClose: () => void;
    isOpen: boolean;
};

export const FormModal = ({ onClose, isOpen }: Props) => {
    const [state, dispatch] = useReducer(formReducer, initialFormState);

    const handleClose = useCallback(() => {
        onClose();
    }, [onClose]);

    const handleAnswerChange = useCallback((id: string, value: AnswerValue) => {
        dispatch({
            type: "SET_ANSWER",
            id,
            value,
        });
    }, []);

    useEffect(() => {
        dispatch({ type: 'OPEN' });

        fetch('/questions.json').then((res) => {
            return res.json();
        })
            .then((questions: Omit<Question, "id">[]) => {
                const normalizedQuestions: Question[] = questions.map((question, index) => ({
                    ...question,
                    id: `question-${index + 1}`,
                }));
                dispatch({ type: 'LOAD_OK', questions: normalizedQuestions });
            }).catch(() => {
                dispatch({ type: 'LOAD_FAIL', message: 'Failed to load form' });
            });
    }, []);

    if (state.status === "loading") {
        return <div>Loading…</div>;
    }

    if (state.status === 'error') {
        return (
            <div>
                Error loading form
                <button onClick={onClose}>Close</button>
            </div>
        );
    }

    if (state.status !== "ready") {
        return null;
    }

    return (
        <div>
            <Modal
                header={<h2>Survey</h2>}
                content={<div className={cls.content}>{state.questions.map((question) => (
                    <QuestionField
                        key={question.id}
                        question={question}
                        value={state.answers[question.id] ?? null}
                        error={state.errors[question.id]}
                        onChange={handleAnswerChange}
                    />
                ))}</div>}
                button={
                    <Button name='close' title='Close' onClick={handleClose} stretch />
                }
                isOpen={isOpen} onClose={handleClose}
            />
        </div>
    );
};
