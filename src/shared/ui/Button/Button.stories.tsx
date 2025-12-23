import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Shared/Button",
  component: Button,
  args: {
    title: "Continue",
    name: "button",
    type: "primary",
    disable: false,
    onClick: () => console.log("click"),
  },
  argTypes: {
    type: {
      control: "inline-radio",
      options: ["primary", "secondary"],
    },
    disable: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const Primary: Story = {
  args: {
    type: "primary",
    disable: false,
  },
};

export const PrimaryDisabled: Story = {
  args: {
    type: "primary",
    disable: true,
    title: "Continue",
  },
};

export const Secondary: Story = {
  args: {
    type: "secondary",
    disable: false,
    title: "Continue",
  },
};

export const SecondaryDisabled: Story = {
  args: {
    type: "secondary",
    disable: true,
    title: "Continue",
  },
};
