
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Header } from "./Header";
import { Button } from "../Button";
import { themeClass } from "../../styles/theme.css";

const meta = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],

  decorators: [
    (Story) => (
      <div className={themeClass}>
        <Story />
      </div>
    ),
  ],

  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A reusable application header with a logo, title, subtitle and customizable actions.",
      },
    },
  },

  argTypes: {
    title: {
      control: "text",
    },
    subtitle: {
      control: "text",
    },
  },
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "My Application",
    subtitle: "Welcome to your dashboard",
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

export const CompleteHeader: Story = {
  args: {
    logo: <span style={{ fontSize: "28px" }}>🚀</span>,
    title: "TechFlow",
    subtitle: "Your workspace, all in one place",
    actions: (
      <>
        <Button variant="ghost">Help</Button>
        <Button variant="outline">Settings</Button>
        <Button variant="primary">Get Started</Button>
      </>
    ),
  },
};
