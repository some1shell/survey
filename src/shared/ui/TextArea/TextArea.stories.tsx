import type { Meta, StoryObj } from "@storybook/react";
import { TextArea } from "./TextArea";

const meta: Meta<typeof TextArea> = {
  title: "Shared/TextArea",
  component: TextArea,
  args: {},
  argTypes: {},
};

export default meta;

type Story = StoryObj<typeof TextArea>;

export const Playground: Story = {};

export const Primary: Story = {
  args: {
    label: "Label",
    name: "textarea",
    placeholder: "Type your message",
    disabled: false,
    isInvalid: false,
  },
};

export const Invalid: Story = {
  args: {
    label: "Label",
    name: "textarea-invalid",
    required: true,
    isInvalid: true,
    placeholder: "Type your message",
  },
};

export const Disabled: Story = {
  args: {
    label: "Label",
    name: "textarea-disabled",
    disabled: true,
    placeholder: "Type your message",
  },
};
