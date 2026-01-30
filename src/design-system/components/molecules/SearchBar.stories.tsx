import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { SearchBar } from "./SearchBar";

const meta: Meta<typeof SearchBar> = {
  title: "Components/Molecules/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    onSearch: { action: "search" },
    onChange: { action: "change" },
    onClear: { action: "clear" },
  },
  args: {
    placeholder: "Search projects...",
    size: "md",
    showClear: true,
  },
};

export default meta;

type Story = StoryObj<typeof SearchBar>;

export const Playground: Story = {
  render: (args) => (
    <div style={{ width: 360 }}>
      <SearchBar {...args} />
    </div>
  ),
};

export const WithDefaultValue: Story = {
  args: {
    defaultValue: "Design system",
  },
  render: (args) => (
    <div style={{ width: 360 }}>
      <SearchBar {...args} />
    </div>
  ),
};

export const Compact: Story = {
  args: { size: "sm" },
  render: (args) => (
    <div style={{ width: 320 }}>
      <SearchBar {...args} />
    </div>
  ),
};

