import { useEffect, useState } from "react";
import { Typography } from "../Typography/Typography";
import { useCallback } from "react";
import cls from "./Input.module.css";
import { ChangeEvent, FocusEvent } from "react";
import { classnames } from "../../libs/classnames";

type Props = {
  label: string;
  name: string;
  disabled?: boolean;
  isInvalid?: boolean;
  required?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
};

export const Input = ({
  label,
  name,
  disabled = false,
  isInvalid,
  required = false,
  value: controlledValue = "",
  onChange,
  onBlur,
}: Props) => {
  const [wasInvalid, setWasInvalid] = useState(false);
  const [value, setValue] = useState(controlledValue);

  useEffect(() => {
    setValue(controlledValue);
  }, [controlledValue]);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value;
    setValue(nextValue);
    if (event.target.validity.valid) {
      setWasInvalid(false);
    }

    onChange?.(nextValue);
  }, [onChange]);

  const handleBlur = useCallback((event: FocusEvent<HTMLInputElement>) => {
    onBlur?.(event.target.value);
  }, [onBlur]);

  const handleInvalid = useCallback(() => {
    setWasInvalid(true);
  }, []);

  const invalidState = typeof isInvalid === "boolean" ? isInvalid : wasInvalid;
  const showInvalid = required && invalidState;
  const classes = classnames(cls.input, showInvalid ? cls.invalid : "");
  const colorText = disabled ? "disabled" : showInvalid ? "warning" : "primary";

  return (
    <div className={cls["input-wrapper"]}>
      <Typography variant="label" color={colorText}>
        {label}
      </Typography>
      <input
        name={name}
        required={required}
        type="text"
        className={classes}
        disabled={disabled}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        onInvalid={handleInvalid}
        aria-invalid={showInvalid}
      />
    </div>
  );
};
