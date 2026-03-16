import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select";

const meta: Meta<typeof Select> = {
  title: "Shared/Select",
  component: Select,
  args: {},
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Playground: Story = {
  args: {
    options: ["primary", "secondary", "other"],
    placeholder: "Placeholder",
    defaultValue: "",
  },
};

export const Disabled: Story = {
  args: {
    options: ["primary", "secondary", "other"],
    placeholder: "choose option",
    defaultValue: "",
    disabled: true,
  },
};

export const Invalid: Story = {
  args: {
    options: ["primary", "secondary", "other"],
    placeholder: "choose option",
    defaultValue: "",
    required: true,
    isInvalid: true,
  },
};
