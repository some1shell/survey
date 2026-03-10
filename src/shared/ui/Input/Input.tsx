import { useState } from "react";
import { Typography } from "../Typography/Typography";
import { useCallback } from "react";
import cls from "./Input.module.css";
import { ChangeEvent } from "react";
import { classnames } from "../../libs/classnames";

type Props = {
  label: string;
  name: string;
  disabled?: boolean;
  isInvalid?: boolean;
  required?: boolean;
  onChange?: (state: boolean) => void;
};

export const Input = ({
  label,
  name,
  disabled = false,
  isInvalid,
  required = false,
  onChange,
}: Props) => {
  const [wasInvalid, setWasInvalid] = useState(false);

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const value = event?.target?.checked;
    if (event.target.validity.valid) {
      setWasInvalid(false);
    }

    onChange?.(value);
  }, []);

  const handleInvalid = useCallback(() => {
    setWasInvalid(true);
  }, []);

  const invalidState = typeof isInvalid === "boolean" ? isInvalid : wasInvalid;
  const showInvalid = required && invalidState;
  const classes = classnames(cls.input, showInvalid ? cls.invalid : "");
  const colorText = "primary";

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
        onChange={handleChange}
        onInvalid={handleInvalid}
        aria-invalid={isInvalid}
      />
    </div>
  );
};
