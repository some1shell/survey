import { ChangeEvent, useCallback, useId, useState } from "react";
import { Typography } from "../Typography/Typography";
import cls from "./Select.module.css";
import { classnames } from "../../libs/classnames";

type Props = {
  options: string[];
  name: string;
  label: string;
  required?: boolean;
  placeholder: string;
  defaultValue: string;
  isInvalid?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
};

export const Select = ({
  options,
  name,
  label,
  required,
  defaultValue,
  isInvalid,
  placeholder,
  disabled,
  onChange,
}: Props) => {
  const selectId = useId();
  const [selectedValue, setSelectedValue] = useState(defaultValue || "");
  const [wasInvalid, setWasInvalid] = useState(false);
  const invalidState = typeof isInvalid === "boolean" ? isInvalid : wasInvalid;
  const showInvalid = Boolean(required && selectedValue === "" && invalidState);

  const wrapperClasses = classnames(cls.wrapper);
  const selectClasses = classnames(cls.select, showInvalid ? cls.invalid : "");
  const optionClasses = classnames(cls.option);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLSelectElement>) => {
      const value = e.target.value;
      setSelectedValue(value);
      if (e.target.validity.valid) {
        setWasInvalid(false);
      }
      onChange(value);
    },
    [onChange],
  );

  const handleInvalid = useCallback(() => {
    setWasInvalid(true);
  }, []);

  return (
    <div className={wrapperClasses}>
      <label htmlFor={selectId}>
        <Typography variant="label">{label} </Typography>
        {!required && (
          <Typography variant="label" color="optional">
            (optional)
          </Typography>
        )}
      </label>
      <select
        id={selectId}
        name={name}
        required={required}
        onChange={handleChange}
        value={selectedValue}
        className={selectClasses}
        onInvalid={handleInvalid}
        disabled={disabled}
      >
        <button>
          <selectedcontent />
        </button>
        <option value="" key="placeholder" disabled className={optionClasses}>
          <Typography variant="label" color="disabled">
            {placeholder}
          </Typography>
        </option>
        {options.map((option) => {
          return (
            <option key={option} value={option} className={optionClasses}>
              <Typography variant="label">{option}</Typography>
            </option>
          );
        })}
      </select>
    </div>
  );
};
