import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Shared/Input",
  component: Input,
  args: {},
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Playground: Story = {};

export const Primary: Story = {
  args: {
    disabled: false,
    isInvalid: false,
    name: "input",
  },
};

export const Invalid: Story = {
  args: {
    name: "input-invalid",
    required: true,
    isInvalid: true,
  },
};

export const Disabled: Story = {
  args: {
    name: "input-disabled",
    disabled: true,
  },
};
