import {
  FiArrowLeft,
  FiBookmark,
  FiCompass,
  FiGrid,
  FiLayers,
  FiMenu,
  FiMoreHorizontal,
  FiRefreshCw,
} from "react-icons/fi";
import { Link } from "react-router";
function MobileDefaultHeader() {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-border bg-sidebar px-4 font-['Inter',sans-serif] text-ink lg:hidden">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent-border bg-indigoBg text-indigo">
          <FiLayers size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">
            Contribution Workbench
          </p>
          <p className="mt-1 text-xs text-muted">Personal workspace</p>
        </div>
      </div>
      <button
        type="button"
        aria-label="Menu"
        className="rounded-md p-2 text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover"
      >
        <FiMenu size={20} aria-hidden="true" />
      </button>
    </header>
  );
}

function MobileIssuesHeader() {
  return (
    <header className="flex h-[72px] items-center justify-between border-b border-border bg-sidebar px-4 font-['Inter',sans-serif] text-ink lg:hidden">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-accent-border bg-indigoBg text-indigo">
          <FiLayers size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">facebook/react</p>
          <p className="mt-1 text-xs text-muted">Repository issues</p>
        </div>
      </div>
      <button
        type="button"
        aria-label="Choose another repository"
        className="rounded-md p-2 text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover"
      >
        <FiRefreshCw size={18} aria-hidden="true" />
      </button>
    </header>
  );
}

function MobileInvestigationHeader() {
  return (
    <header className="flex h-[72px] items-center gap-4 border-b border-border bg-sidebar px-4 font-['Inter',sans-serif] text-ink lg:hidden">
      <button
        type="button"
        aria-label="Back to saved investigations"
        className="rounded-md p-2 text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover"
      >
        <FiArrowLeft size={19} aria-hidden="true" />
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-['JetBrains_Mono',monospace] text-xs text-copy">
          facebook/react · #28491
        </p>
        <p className="mt-2 text-xs text-muted">Investigation notebook</p>
      </div>
      <button
        type="button"
        aria-label="More options"
        className="rounded-md p-2 text-copy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover"
      >
        <FiMoreHorizontal size={20} aria-hidden="true" />
      </button>
    </header>
  );
}

type MobileActiveTab = "overview" | "explore" | "saved" | "none";

function MobileBottomNavigation({ active }: { active: MobileActiveTab }) {
  const activeStyle =
    "flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-md bg-indigoBg text-xs text-ink focus-visible:outline-2 focus-visible:outline-indigoHover";

  const inactiveStyle =
    "flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-md text-xs text-muted focus-visible:outline-2 focus-visible:outline-indigoHover";

  return (
    <nav
      aria-label="Mobile workspace navigation"
      className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 gap-1 border-t border-border bg-sidebar px-2 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] font-['Inter',sans-serif] lg:hidden"
    >
      {/* Overview */}
      <Link
        to="/"
        aria-current={active === "overview" ? "page" : undefined}
        className={active === "overview" ? activeStyle : inactiveStyle}
      >
        <FiGrid
          size={18}
          aria-hidden="true"
          className={active === "overview" ? "text-indigo" : "text-muted"}
        />
        Overview
      </Link>

      {/* Explore */}
      <Link
        to="/explore"
        aria-current={active === "explore" ? "page" : undefined}
        className={active === "explore" ? activeStyle : inactiveStyle}
      >
        <FiCompass
          size={18}
          aria-hidden="true"
          className={active === "explore" ? "text-indigo" : "text-muted"}
        />
        Explore Issues
      </Link>

      {/* Saved */}
      <Link
        to="/saved"
        aria-current={active === "saved" ? "page" : undefined}
        className={active === "saved" ? activeStyle : inactiveStyle}
      >
        <FiBookmark
          size={18}
          aria-hidden="true"
          className={active === "saved" ? "text-indigo" : "text-muted"}
        />
        Saved
      </Link>
    </nav>
  );
}

export {
  MobileDefaultHeader,
  MobileIssuesHeader,
  MobileInvestigationHeader,
  MobileBottomNavigation,
};
