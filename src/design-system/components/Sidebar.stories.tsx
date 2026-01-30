import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Sidebar, SidebarItem } from "./Sidebar";
import { LayoutGrid, Folder, Users, Settings } from "lucide-react";

const items: SidebarItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <LayoutGrid size={16} aria-hidden />,
  },
  {
    id: "projects",
    label: "Projects",
    icon: <Folder size={16} aria-hidden />,
    badge: "12",
  },
  {
    id: "team",
    label: "Team",
    icon: <Users size={16} aria-hidden />,
  },
  {
    id: "settings",
    label: "Settings",
    icon: <Settings size={16} aria-hidden />,
  },
];

const meta: Meta<typeof Sidebar> = {
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "subtle", "dark"],
    },
    density: {
      control: "select",
      options: ["comfortable", "compact"],
    },
    items: { control: false },
    footer: { control: false },
    activeItemId: { control: "text" },
    onItemSelect: { action: "item selected" },
    ariaLabel: { control: "text" },
    className: { control: false },
  },
  args: {
    title: "Workspace",
    items,
    variant: "default",
    density: "comfortable",
    activeItemId: "overview",
    ariaLabel: "Workspace navigation",
    footer: (
      <div className="rounded-[var(--radius-sm)] bg-[var(--button-secondary-bg)] p-3 text-xs text-[var(--color-text-muted)]">
        Upgrade your plan for more projects.
      </div>
    ),
  },
};

export default meta;

type Story = StoryObj<typeof Sidebar>;

export const Playground: Story = {
  render: (args) => (
    <div style={{ width: 280, height: 420 }}>
      <Sidebar {...args} />
    </div>
  ),
};

export const Subtle: Story = {
  args: { variant: "subtle" },
  render: (args) => (
    <div style={{ width: 280, height: 420 }}>
      <Sidebar {...args} />
    </div>
  ),
};

export const Dark: Story = {
  args: { variant: "dark" },
  render: (args) => (
    <div style={{ width: 280, height: 420 }}>
      <Sidebar {...args} />
    </div>
  ),
};

export const Compact: Story = {
  args: { density: "compact" },
  render: (args) => (
    <div style={{ width: 280, height: 420 }}>
      <Sidebar {...args} />
    </div>
  ),
};

