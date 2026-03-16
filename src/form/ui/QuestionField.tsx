import { memo } from "react";
import { Checkbox } from "../../shared/ui/Checkbox/Checkbox";
import { Input } from "../../shared/ui/Input/Input";
import { RadioGroup } from "../../shared/ui/RadioGroup/RadioGroup";
import { Select } from "../../shared/ui/Select/Select";
import { TextArea } from "../../shared/ui/TextArea/TextArea";
import { AnswerValue, Question } from "../model/types";
import { Field } from "./Field/Field";

type Props = {
    question: Question;
    value: AnswerValue;
    error?: string | null;
    onChange: (id: string, value: AnswerValue) => void;
};

export const QuestionField = memo(({ question, value, error, onChange }: Props) => {
    const isInvalid = Boolean(error);

    switch (question.type) {
        case "select":
            return (
                <Select
                    name={question.id}
                    label={question.text}
                    options={question.options ?? []}
                    required={question.required}
                    placeholder="Choose option"
                    defaultValue={typeof value === "string" ? value : ""}
                    isInvalid={isInvalid}
                    onChange={(nextValue) => onChange(question.id, nextValue)}
                />
            );

        case "multiple-checkbox": {
            const selected = Array.isArray(value) ? value : [];
            return (
                <Field label={question.text} required={question.required}>
                    {question.options?.map((option) => {
                        const isChecked = selected.includes(option);
                        return (
                            <Checkbox
                                key={`${question.id}-${option}`}
                                name={`${question.id}-${option}`}
                                label={option}
                                checked={isChecked}
                                required={false}
                                isInvalid={false}
                                onChange={(checked) => {
                                    const nextValues = checked
                                        ? [...selected, option]
                                        : selected.filter((item) => item !== option);
                                    onChange(question.id, nextValues);
                                }}
                            />
                        );
                    })}
                </Field>
            );
        }

        case "radio":
            return (
                <Field label={question.text} required={question.required}>
                    <RadioGroup
                        name={question.id}
                        options={question.options ?? []}
                        value={typeof value === "string" ? value : ""}
                        required={question.required}
                        isInvalid={isInvalid}
                        onChange={(nextValue) => onChange(question.id, nextValue)}
                    />
                </Field>
            );

        case "textarea":
            return (
                <TextArea
                    name={question.id}
                    label={question.text}
                    required={question.required}
                    value={typeof value === "string" ? value : ""}
                    isInvalid={isInvalid}
                    onBlur={(nextValue) => onChange(question.id, nextValue)}
                />
            );

        case "text":
            return (
                <Input
                    name={question.id}
                    label={question.text}
                    required={question.required}
                    value={typeof value === "string" ? value : ""}
                    isInvalid={isInvalid}
                    onBlur={(nextValue) => onChange(question.id, nextValue)}
                />
            );

        case "single-checkbox":
            return (
                <Checkbox
                    name={question.id}
                    label={question.text}
                    checked={Boolean(value)}
                    required={question.required}
                    isInvalid={isInvalid}
                    onChange={(checked) => onChange(question.id, checked)}
                />
            );

        default:
            return null;
    }
});
