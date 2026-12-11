
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "../components/Header";
import { Button } from "../components/Button";
import { themeClass } from "../styles/theme.css";

const meta = {
  title: "Example/Header",
  component: Header,
  decorators: [
    (Story) => (
      <div className={themeClass}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "My Application",
    subtitle: "Welcome to your workspace",
  },
};

export const WithLogo: Story = {
  args: {
    logo: <span style={{ fontSize: "28px" }}>🚀</span>,
    title: "TechFlow",
    subtitle: "Manage your workspace",
  },
};

export const WithActions: Story = {
  args: {
    title: "Dashboard",
    subtitle: "Welcome back!",
    actions: (
      <>
        <Button variant="outline">Settings</Button>
        <Button variant="primary">Sign In</Button>
      </>
    ),
  },
};
