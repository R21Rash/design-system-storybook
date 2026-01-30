import React from "react";
import { Page } from "@/design-system/components/templates";
import { Header, Sidebar } from "@/design-system/components/organisms";
import { Button } from "@/design-system/components/atoms";
import { CommonCard, SearchBar } from "@/design-system/components/molecules";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { LayoutGrid, Folder, Users, Settings, LogOut } from "lucide-react";

export default function Home() {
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

  return (
    <Page
      title="Workspace overview"
      description="Track key initiatives, review updates, and manage your team in one place."
      header={
        <Header
          title="Design System"
          subtitle="Workspace"
          navigationAriaLabel="Primary navigation"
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
              <Button variant="secondary" size="sm">
                Share
              </Button>
              <Button variant="primary" size="sm">
                New report
              </Button>
              <Button
                variant="ghost"
                size="sm"
                ariaLabel="Log out"
                leftIcon={<LogOut size={16} aria-hidden />}
              >
                {null}
              </Button>
            </>
          }
          logo={
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-primary)] text-sm font-semibold text-white">
              DS
            </div>
          }
        />
      }
      sidebar={
        <Sidebar
          title="Workspace"
          items={sidebarItems}
          activeItemId="overview"
          ariaLabel="Workspace navigation"
          footer={
            <div className="rounded-[var(--radius-sm)] bg-[var(--button-secondary-bg)] p-3 text-xs text-[var(--color-text-muted)]">
              Upgrade your plan for advanced analytics.
            </div>
          }
        />
      }
      actions={null}
    >
      <CommonCard
        title="Search workspace"
        description="Quickly find projects, docs, and people."
        headerActions={
          <Button variant="secondary" size="sm">
            Filters
          </Button>
        }
      >
        <SearchBar placeholder="Search projects..." size="md" />
      </CommonCard>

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

      <div className="grid gap-6 lg:grid-cols-2">
        <CommonCard
          title="Next milestone"
          description="Design handoff due in 3 days."
          headerActions={
            <Button variant="secondary" size="sm">
              View brief
            </Button>
          }
        >
          <div className="space-y-3 text-sm text-muted-foreground">
            <p>Finalize component audit and confirm token usage.</p>
            <p>Collect feedback from product and engineering.</p>
            <p>Prepare the release checklist for QA.</p>
          </div>
        </CommonCard>

        <CommonCard
          title="Team updates"
          description="Latest highlights across the workspace."
          headerActions={
            <Button variant="secondary" size="sm">
              View all
            </Button>
          }
        >
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>Design review scheduled for Thursday 10:00 AM.</li>
            <li>Engineering completed the API integration.</li>
            <li>Marketing assets ready for launch.</li>
          </ul>
        </CommonCard>
      </div>

      <CommonCard
        title="Upcoming tasks"
        description="Priorities for the next sprint."
        footer={
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Last updated 2 hours ago</span>
            <Button variant="primary" size="sm">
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
    </Page>
  );
}
