import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { Page } from "./templates";
import { Header, Sidebar } from "./organisms";
import { Button } from "./atoms";
import { CommonCard, SearchBar } from "./molecules";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { LayoutGrid, Folder, Users, Settings } from "lucide-react";

const sidebarItems = [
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

const meta: Meta<typeof Page> = {
  title: "Components/Page",
  component: Page,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["standard", "centered", "full"],
    },
    header: { control: false },
    sidebar: { control: false },
    footer: { control: false },
    actions: { control: false },
    className: { control: false },
  },
  args: {
    title: "Project overview",
    description: "Track progress, manage milestones, and keep everyone aligned.",
    variant: "standard",
  },
};

export default meta;

type Story = StoryObj<typeof Page>;

const SampleContent = () => (
  <div className="space-y-6">
    <CommonCard
      title="Search workspace"
      description="Quickly find projects, docs, and people."
      headerActions={
        <Button size="sm" variant="secondary">
          Filters
        </Button>
      }
    >
      <SearchBar placeholder="Search projects..." size="md" />
    </CommonCard>

    <div className="grid gap-6 lg:grid-cols-2">
      <CommonCard
        title="Next milestone"
        description="Design handoff is due in 3 days."
      >
        <p className="text-sm text-muted-foreground">
          Prepare review notes and consolidate feedback from stakeholders.
        </p>
      </CommonCard>
      <CommonCard
        title="Team updates"
        description="Latest highlights across the workspace."
      >
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>Marketing assets uploaded by Jamie.</li>
          <li>Engineering completed the API integration.</li>
          <li>QA is preparing the regression plan.</li>
        </ul>
      </CommonCard>
    </div>

    <CommonCard
      title="Upcoming tasks"
      description="Priorities for the next sprint."
      footer={
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Last updated 2 hours ago.</span>
          <Button size="sm" variant="primary">
            View roadmap
          </Button>
        </div>
      }
    >
      <div className="grid gap-3 text-sm text-muted-foreground md:grid-cols-2">
        <div className="rounded-md border border-border p-3">
          Draft release notes and rollout plan.
        </div>
        <div className="rounded-md border border-border p-3">
          Finalize onboarding emails and templates.
        </div>
        <div className="rounded-md border border-border p-3">
          Review analytics dashboard with leadership.
        </div>
        <div className="rounded-md border border-border p-3">
          Organize usability testing sessions.
        </div>
      </div>
    </CommonCard>
  </div>
);

const SampleBreadcrumbs = (
  <Breadcrumb>
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Home</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbLink href="#">Workspaces</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbEllipsis />
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>Design System</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

const SampleHeader = (
  <Header
    title="Workspace"
    subtitle="Design System"
    navigation={
      <>
        <a className="hover:text-[var(--color-text)]" href="#">
          Overview
        </a>
        <a className="hover:text-[var(--color-text)]" href="#">
          Projects
        </a>
        <a className="hover:text-[var(--color-text)]" href="#">
          Team
        </a>
      </>
    }
    actions={
      <>
        <Button size="sm" variant="secondary">
          Invite
        </Button>
        <Button size="sm" variant="primary">
          Upgrade
        </Button>
      </>
    }
    logo={
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-semibold text-white">
        DS
      </div>
    }
  />
);

const SampleSidebar = (
  <Sidebar
    title="Workspace"
    items={sidebarItems}
    activeItemId="overview"
    ariaLabel="Workspace navigation"
    footer={
      <div className="rounded-[var(--radius-sm)] bg-[var(--button-secondary-bg)] p-3 text-xs text-[var(--color-text-muted)]">
        Upgrade your plan for more projects.
      </div>
    }
  />
);

export const Standard: Story = {
  render: (args) => (
    <Page
      {...args}
      header={SampleHeader}
      sidebar={SampleSidebar}
      breadcrumbs={SampleBreadcrumbs}
      actions={
        <>
          <Button size="sm" variant="secondary">
            Export
          </Button>
          <Button size="sm" variant="primary">
            New report
          </Button>
        </>
      }
      footer={
        <div className="text-sm text-[var(--color-text-muted)]">
          Last updated 2 hours ago.
        </div>
      }
    >
      <SampleContent />
    </Page>
  ),
};

export const Centered: Story = {
  args: { variant: "centered" },
  render: (args) => (
    <Page
      {...args}
      header={SampleHeader}
      actions={
        <Button size="sm" variant="primary">
          Share update
        </Button>
      }
    >
      <SampleContent />
    </Page>
  ),
};

export const FullWidth: Story = {
  args: { variant: "full" },
  render: (args) => (
    <Page
      {...args}
      header={SampleHeader}
      sidebar={SampleSidebar}
      actions={
        <Button size="sm" variant="primary">
          Add widget
        </Button>
      }
    >
      <SampleContent />
    </Page>
  ),
};

