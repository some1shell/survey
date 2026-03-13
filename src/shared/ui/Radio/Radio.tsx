import { useState } from "react";
import { Typography } from "../Typography/Typography";
import { useCallback } from "react";
import cls from "./Radio.module.css";
import { ChangeEvent } from "react";
import { useEffect } from "react";
import { classnames } from "../../libs/classnames";

type Props = {
  label: string;
  name: string;
  checked?: boolean;
  disabled?: boolean;
  isInvalid?: boolean;
  required?: boolean;
  onChange?: (state: boolean) => void;
};

export const Radio = ({
  label,
  name,
  checked = false,
  disabled = false,
  isInvalid,
  required = false,
  onChange,
}: Props) => {
  const defaultState = checked ? checked : false;
  const [isChecked, setIsChecked] = useState(defaultState);
  const [wasInvalid, setWasInvalid] = useState(false);

  useEffect(() => setIsChecked(checked), [checked]);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const value = event?.target?.checked;
    setIsChecked(value);
    if (event.target.validity.valid) {
      setWasInvalid(false);
    }
    onChange?.(value);
  }, []);

  const handleInvalid = useCallback(() => {
    setWasInvalid(true);
  }, []);

  const invalidState = typeof isInvalid === "boolean" ? isInvalid : wasInvalid;
  const showInvalid = required && !isChecked && invalidState;
  const classes = classnames(
    cls.radio,
    isChecked ? cls.checked : "",
    showInvalid ? cls.invalid : "",
  );
  const colorText = disabled ? "disabled" : showInvalid ? "warning" : "primary";

  return (
    <div className={cls["radio-wrapper"]}>
      <input
        name={name}
        required={required}
        type="radio"
        checked={isChecked}
        className={classes}
        disabled={disabled}
        onChange={handleChange}
        onInvalid={handleInvalid}
        aria-invalid={isInvalid}
      />
      <Typography variant="label" color={colorText}>
        {label}
      </Typography>
    </div>
  );
};
