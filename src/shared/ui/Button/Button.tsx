import { FC } from "react";
import cls from "./Button.module.css";
import { useCallback } from "react";
import { Typography } from "../Typography/Typography";
import { classnames } from "../../libs/classnames";

type Props = {
  title: string;
  name: string;
  onClick: () => void;
  disable?: boolean;
  type?: "primary" | "secondary";
  stretch?: boolean;
};

export const Button: FC<Props> = ({
  title,
  name,
  onClick,
  disable = false,
  type = "primary",
  stretch = false,
}) => {
  const handleClick = useCallback(() => {
    onClick();
  }, [onClick]);

  const classes = classnames(cls.button, cls[type], stretch ? cls.stretch : "");
  const colorText = disable ? "disabled" : type === "primary" ? "secondary" : "primary";

  return (
    <button name={name} className={classes} disabled={disable} onClick={handleClick}>
      <Typography weight="medium" variant="label" color={colorText}>
        {title}
      </Typography>
    </button>
  );
};
