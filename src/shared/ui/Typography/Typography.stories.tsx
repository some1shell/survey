import type { Meta, StoryObj } from "@storybook/react";
import { Typography } from "./Typography";

const meta: Meta<typeof Typography> = {
  title: "Shared/Typography",
  component: Typography,
  args: {
    children: "The quick brown fox jumps over the lazy dog",
    variant: "body",
    weight: "regular",
    align: "left",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["body", "label", "title"],
    },
    weight: {
      control: "inline-radio",
      options: ["regular", "medium"],
    },
    align: {
      control: "inline-radio",
      options: ["left", "center", "right"],
    },
    color: {
      control: "inline-radio",
      options: ["primary", "secondary", "warning"],
    },
    children: {
      control: "text",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Typography>;

export const Playground: Story = {};

export const Title: Story = {
  args: {
    variant: "title",
    weight: "medium",
    align: "center",
    color: "primary",
    children: "Typography title example",
  },
};

export const Label: Story = {
  args: {
    variant: "label",
    children: "Typography label example",
  },
};

export const Body: Story = {
  args: {
    variant: "body",
    children: "Typography body example",
  },
};
