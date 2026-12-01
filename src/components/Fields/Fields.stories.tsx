
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fields } from "./Fields";

const meta = {
  title: "Components/Fields",
  component: Fields,
  tags: ["autodocs"],

  parameters: {
    docs: {
      description: {
        component:
          "A reusable input field component with multiple sizes, validation states and helper text.",
      },
    },
  },

  argTypes: {
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "tel"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    fullWidth: {
      control: "boolean",
    },
    disabled: {
      control: "boolean",
    },
  },
} satisfies Meta<typeof Fields>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Full Name",
    placeholder: "Enter your full name",
    type: "text",
    size: "md",
  },
};

export const Email: Story = {
  args: {
    label: "Email Address",
    placeholder: "example@email.com",
    type: "email",
    helperText: "We'll never share your email.",
  },
};

export const Password: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    type: "password",
  },
};

export const Small: Story = {
  args: {
    label: "Small Input",
    placeholder: "Small size",
    size: "sm",
  },
};

export const Medium: Story = {
  args: {
    label: "Medium Input",
    placeholder: "Medium size",
    size: "md",
  },
};

export const Large: Story = {
  args: {
    label: "Large Input",
    placeholder: "Large size",
    size: "lg",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    helperText: "Your username must be unique.",
  },
};

export const WithError: Story = {
  args: {
    label: "Email Address",
    placeholder: "Enter your email",
    type: "email",
    errorMessage: "Please enter a valid email address.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled Input",
    placeholder: "This field is disabled",
    disabled: true,
  },
};

export const FullWidth: Story = {
  args: {
    label: "Full Width Input",
    placeholder: "This input takes the full width",
    fullWidth: true,
  },
};