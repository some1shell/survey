import { useState } from "react";
import { Typography } from "../Typography/Typography";
import { useCallback } from "react";
import cls from "./Checkbox.module.css";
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

export const Checkbox = ({
  label,
  name,
  checked = false,
  disabled = false,
  isInvalid = false,
  required = false,
  onChange,
}: Props) => {
  const defaultState = checked ? checked : false;
  const [isChecked, setIsChecked] = useState(defaultState);
  const [wasInvalid, setWasInvalid] = useState(false);

  useEffect(() => {
    setIsChecked(checked);
    if (checked) {
      setWasInvalid(false);
    }
  }, [checked]);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event?.target?.checked;
      setIsChecked(value);
      if (event.target.validity.valid) {
        setWasInvalid(false);
      }
      onChange?.(value);
    },
    [onChange],
  );

  const handleInvalid = useCallback(() => {
    setWasInvalid(true);
  }, []);

  const showInvalid = !isChecked && (isInvalid || (required && wasInvalid));
  const classes = classnames(
    cls.checkbox,
    isChecked ? cls.checked : "",
    showInvalid ? cls.invalid : "",
  );
  const colorText = disabled ? "disabled" : showInvalid ? "warning" : "primary";

  return (
    <label className={cls["checkbox-wrapper"]}>
      <input
        name={name}
        required={required}
        type="checkbox"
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
    </label>
  );
};
