import { useMemo, useState } from "react";
import { Typography } from "../Typography/Typography";
import { useCallback } from "react";
import cls from "./Checkbox.module.css";
import { ChangeEvent } from "react";
import { useEffect } from "react";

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

  useEffect(() => setIsChecked(checked), [checked]);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const value = event?.target?.checked;
    setIsChecked(value);
    onChange?.(value);
  }, []);

  const classes = [cls.checkbox, isChecked ? cls.checked : ""].filter(Boolean).join(" ");
  const colorText = disabled
    ? "disabled"
    : isInvalid && required && !isChecked
      ? "warning"
      : "primary";

  return (
    <div className={cls["checkbox-wrapper"]}>
      <input
        name={name}
        required={required}
        type="checkbox"
        checked={isChecked}
        className={classes}
        disabled={disabled}
        onChange={handleChange}
        aria-invalid={isInvalid}
      />
      <Typography variant="label" color={colorText}>
        {label}
      </Typography>
    </div>
  );
};
