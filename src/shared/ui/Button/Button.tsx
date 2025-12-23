import { FC } from "react";
import cls from "./Button.module.css";
import { useCallback } from "react";
import { Typography } from "../Typography/Typography";

type Props = {
  title: string;
  name: string;
  onClick: () => void;
  disable?: boolean;
  type?: "primary" | "secondary";
};

export const Button: FC<Props> = ({ title, name, onClick, disable = false, type = "primary" }) => {
  const handleClick = useCallback(() => {
    onClick();
  }, []);

  const classes = [cls.button, cls[type]].filter(Boolean).join(" ");
  const colorText = disable ? "disabled" : type === "primary" ? "secondary" : "primary";

  return (
    <button name={name} className={classes} disabled={disable} onClick={handleClick}>
      <Typography weight="medium" variant="label" color={colorText}>
        {title}
      </Typography>
    </button>
  );
};
