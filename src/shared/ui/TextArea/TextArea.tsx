import { ChangeEvent, FocusEvent, useCallback, useEffect, useState } from "react";
import { Typography } from "../Typography/Typography";
import cls from "./TextArea.module.css";
import { classnames } from "../../libs/classnames";

type Props = {
  label: string;
  name: string;
  disabled?: boolean;
  isInvalid?: boolean;
  required?: boolean;
  placeholder?: string;
  rows?: number;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
};

export const TextArea = ({
  label,
  name,
  disabled = false,
  isInvalid,
  required = false,
  placeholder,
  rows = 4,
  value: controlledValue = "",
  onChange,
  onBlur,
}: Props) => {
  const [wasInvalid, setWasInvalid] = useState(false);
  const [value, setValue] = useState(controlledValue);

  useEffect(() => {
    setValue(controlledValue);
  }, [controlledValue]);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValue(nextValue);
      if (event.target.validity.valid) {
        setWasInvalid(false);
      }

      onChange?.(nextValue);
    },
    [onChange],
  );

  const handleBlur = useCallback((event: FocusEvent<HTMLTextAreaElement>) => {
    onBlur?.(event.target.value);
  }, [onBlur]);

  const handleInvalid = useCallback(() => {
    setWasInvalid(true);
  }, []);

  const handleClear = useCallback(() => {
    setValue("");
    onChange?.("");
    onBlur?.("");
  }, [onBlur, onChange]);

  const invalidState = typeof isInvalid === "boolean" ? isInvalid : wasInvalid;
  const showInvalid = required && invalidState;
  const showClearButton = Boolean(value && !disabled);
  const iconCount = Number(showInvalid) + Number(showClearButton);

  const classes = classnames(
    cls.textarea,
    showInvalid ? cls.invalid : "",
    iconCount === 1 ? cls["with-one-icon"] : "",
    iconCount === 2 ? cls["with-two-icons"] : "",
  );

  return (
    <div className={cls["textarea-wrapper"]}>
      <Typography variant="label">{label}</Typography>
      <div className={cls.field}>
        <textarea
          name={name}
          required={required}
          className={classes}
          disabled={disabled}
          placeholder={placeholder}
          rows={rows}
          value={value}
          onChange={handleChange}
          onBlur={handleBlur}
          onInvalid={handleInvalid}
          aria-invalid={showInvalid}
        />
        {(showInvalid || showClearButton) && (
          <div className={cls.icons}>
            {showInvalid && <span className={cls.mark} aria-hidden="true" />}
            {showClearButton && (
              <button
                type="button"
                className={cls.clear}
                onClick={handleClear}
                aria-label="Clear text"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
