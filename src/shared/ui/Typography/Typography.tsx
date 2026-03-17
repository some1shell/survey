import { ReactNode } from "react";
import cls from "./Typography.module.css";
import { classnames } from "../../libs/classnames";

type Tag = "p" | "span" | "h3" | "h1";
type Variant = "body" | "label" | "title" | "header";
type Weight = "regular" | "medium";
type Align = "left" | "center" | "right";
type Color = "primary" | "secondary" | "warning" | "disabled" | "optional";

type Props = {
  variant?: Variant;
  weight?: Weight;
  align?: Align;
  color?: Color;
  children: ReactNode;
};

const DEFAULT_TAG_BY_VARIANT: Record<Variant, Tag> = {
  body: "p",
  label: "span",
  title: "h3",
  header: "h1",
};

export const Typography = ({
  weight = "regular",
  variant = "body",
  align = "left",
  color = "primary",
  children,
}: Props) => {
  const Tag = DEFAULT_TAG_BY_VARIANT[variant] ?? "span";

  const classes = classnames(cls.typography, cls[weight], cls[align], cls[variant], cls[color]);

  return <Tag className={classes}>{children}</Tag>;
};
