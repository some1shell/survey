import { Typography } from "../Typography/Typography";
import { useCallback } from "react";
import cls from "./Radio.module.css";
import { ChangeEvent } from "react";
import { useState } from "react";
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
  const [wasInvalid, setWasInvalid] = useState(false);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const value = event?.target?.checked;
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

  const invalidState = typeof isInvalid === "boolean" ? isInvalid : wasInvalid;
  const showInvalid = required && !checked && invalidState;
  const classes = classnames(cls.radio, checked ? cls.checked : "", showInvalid ? cls.invalid : "");
  const colorText = disabled ? "disabled" : showInvalid ? "warning" : "primary";

  return (
    <div className={cls["radio-wrapper"]}>
      <input
        name={name}
        required={required}
        type="radio"
        checked={checked}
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
