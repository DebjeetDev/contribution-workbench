import type { ReactNode } from "react";
import {
  FiLayers,
  FiGrid,
  FiCompass,
  FiBookmark,
  FiHardDrive,
} from "react-icons/fi";
import {
  MobileDefaultHeader,
  MobileIssuesHeader,
  MobileInvestigationHeader,
  MobileBottomNavigation,
} from "./MobileChrome";
import { Link } from "react-router";
type Section = "overview" | "explore" | "saved" | "none";
type Header = "default" | "issues" | "investigation";

// UI preview wiring only. Replace this when you implement your own routes.
function AppShell({
  children,
  active,
  header,
}: {
  children: ReactNode;
  active: Section;
  header: Header;
}) {
  const activeStyle =
    "flex w-full items-center gap-3 rounded-md border border-active-border bg-indigoBg px-3 py-2 text-left text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover";
  const inactiveStyle =
    "flex w-full items-center gap-3 rounded-md border border-transparent px-3 py-2 text-left text-copy hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover";
  return (
    <div className="min-h-screen bg-graphite font-['Inter',sans-serif] text-ink">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-[250px] flex-col border-r border-border bg-sidebar px-4 py-5 lg:flex">
        <div className="flex items-center gap-3 px-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent-border bg-indigoBg text-indigo">
            <FiLayers aria-hidden="true" size={18} />
          </span>
          <div className="min-w-0">
            <p className="whitespace-nowrap text-[12px] font-semibold tracking-tight">
              Contribution Workbench
            </p>
            <p className="mt-1 text-[11px] text-muted">Personal workspace</p>
          </div>
        </div>
        <p className="mb-3 mt-10 px-2 text-[10px] uppercase tracking-[0.14em] text-muted">
          Workspace
        </p>
        <nav
          aria-label="Desktop workspace navigation"
          className="space-y-1 text-[13px]"
        >
          <Link
            to="/"
            aria-current={active === "overview" ? "page" : undefined}
            className={active === "overview" ? activeStyle : inactiveStyle}
          >
            <FiGrid
              aria-hidden="true"
              size={15}
              className={active === "overview" ? "text-indigo" : ""}
            />
            Overview
          </Link>

          <Link
            to="/explore"
            aria-current={active === "explore" ? "page" : undefined}
            className={active === "explore" ? activeStyle : inactiveStyle}
          >
            <FiCompass
              aria-hidden="true"
              size={15}
              className={active === "explore" ? "text-indigo" : ""}
            />
            Explore Issues
          </Link>

          <Link
            to="/saved"
            aria-current={active === "saved" ? "page" : undefined}
            className={active === "saved" ? activeStyle : inactiveStyle}
          >
            <FiBookmark
              aria-hidden="true"
              size={15}
              className={active === "saved" ? "text-indigo" : ""}
            />
            Saved Investigations
          </Link>
        </nav>
        <div className="mt-auto flex gap-3 border-t border-border px-2 pt-4 text-[11px] leading-4 text-muted">
          <FiHardDrive
            aria-hidden="true"
            size={14}
            className="mt-0.5 shrink-0"
          />
          <p>
            Notes stay in this browser.
            <br />
            No account or sync required.
          </p>
        </div>
      </aside>
      {header === "issues" ? (
        <MobileIssuesHeader />
      ) : header === "investigation" ? (
        <MobileInvestigationHeader />
      ) : (
        <MobileDefaultHeader />
      )}
      <main className="min-w-0 pb-28 lg:ml-[250px] lg:pb-0">{children}</main>
      <MobileBottomNavigation active={active} />
    </div>
  );
}

export default AppShell;
