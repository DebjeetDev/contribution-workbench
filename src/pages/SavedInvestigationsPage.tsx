import {
  FiBookmark,
  FiChevronRight,
  FiCompass,
  FiHardDrive,
  FiInfo,
  FiShield,
  FiTrash2,
} from "react-icons/fi";

function SavedInvestigationsPage() {
  const examples = [
    {
      repository: "facebook/react",
      number: 28491,
      title: "Improve hydration mismatch diagnostics",
      status: "Open",
      edited: "Yesterday",
      next: "Next step: inspect the error boundary implementation.",
    },
    {
      repository: "vitejs/vite",
      number: 16782,
      title: "Clarify component lifecycle documentation",
      status: "Closed",
      edited: "4 days ago",
      next: "Next step: compare the current guide with lifecycle behavior.",
    },
    {
      repository: "vercel/next.js",
      number: 61204,
      title: "Investigate unexpected render behavior",
      status: "Open",
      edited: "1 week ago",
      next: "No personal next step added yet.",
    },
  ];
  return (
    <div className="mx-auto w-full max-w-[1012px] px-4 py-8 font-['Inter',sans-serif] text-ink sm:px-8 lg:py-12">
      <p className="hidden items-center gap-2 text-xs text-muted lg:flex">
        Overview <FiChevronRight aria-hidden="true" size={14} />
        <span className="text-copy">Saved investigations</span>
      </p>
      <div className="flex flex-wrap items-end justify-between gap-4 lg:mt-10">
        <div>
          <p className="flex items-center gap-2 text-xs text-muted">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-indigo"
            />
            Personal workspace
          </p>
          <h1 className="mt-5 text-[27px] font-semibold tracking-tight sm:text-[30px]">
            Saved investigations
          </h1>
          <p className="mt-2 text-sm leading-6 text-copy">
            Your personal space for issues you're exploring.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-md bg-indigo px-4 py-3 text-xs font-medium text-graphite hover:bg-indigoHover"
        >
          <FiCompass aria-hidden="true" size={14} />
          Explore issues
        </button>
      </div>
      <div className="mt-8 flex justify-between gap-3 text-xs text-copy">
        <p>3 example investigations</p>
        <p className="inline-flex items-center gap-2 text-muted">
          <FiHardDrive aria-hidden="true" size={13} />
          Stored locally
        </p>
      </div>
      <div className="mt-4 space-y-3 lg:space-y-0 lg:overflow-hidden lg:rounded-[10px] lg:border lg:border-border lg:bg-surface">
        <div className="hidden grid-cols-[minmax(0,1fr)_140px_140px_32px] bg-secondary px-5 py-3 text-[10px] uppercase tracking-[0.14em] text-muted lg:grid">
          <span>Investigation</span>
          <span>Status</span>
          <span>Last edited</span>
          <span className="sr-only">Actions</span>
        </div>
        {examples.map((item) => (
          <article
            key={`${item.repository}-${item.number}`}
            className="rounded-[10px] border border-border bg-surface p-4 lg:grid lg:grid-cols-[minmax(0,1fr)_140px_140px_32px] lg:items-center lg:gap-3 lg:rounded-none lg:border-0 lg:border-t lg:px-5 lg:py-5"
          >
            {/* Mobile card */}
            <div className="lg:hidden">
              <div className="flex items-center justify-between gap-3">
                <p className="min-w-0 break-all font-['JetBrains_Mono',monospace] text-xs text-copy">
                  {item.repository} · #{item.number}
                </p>
                <p
                  className={
                    item.status === "Open"
                      ? "shrink-0 text-xs text-success"
                      : "shrink-0 text-xs text-warning"
                  }
                >
                  ● {item.status}
                </p>
              </div>
              <h2 className="mt-4 break-words text-sm font-medium">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-5 text-muted">{item.next}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  className="text-xs text-indigoHover hover:underline"
                >
                  Open investigation →
                </button>
                <button
                  type="button"
                  aria-label={`Remove ${item.title}`}
                  className="text-xs text-copy hover:text-danger"
                >
                  Remove
                </button>
              </div>
            </div>
            {/* Desktop row */}
            <div className="hidden min-w-0 items-start gap-3 lg:flex">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-strongborder bg-secondary text-copy">
                <FiBookmark aria-hidden="true" size={15} />
              </span>
              <div className="min-w-0">
                <p className="font-['JetBrains_Mono',monospace] text-xs text-copy">
                  {item.repository}{" "}
                  <span className="text-muted">#{item.number}</span>
                </p>
                <h2 className="mt-2 break-words text-sm font-medium">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs leading-5 text-muted">{item.next}</p>
                <button
                  type="button"
                  className="mt-2 text-xs text-indigoHover hover:underline"
                >
                  Open investigation
                </button>
              </div>
            </div>
            <p
              className={
                item.status === "Open"
                  ? "hidden text-xs text-success lg:block"
                  : "hidden text-xs text-warning lg:block"
              }
            >
              ● {item.status}
            </p>
            <p className="hidden text-xs text-muted lg:block">{item.edited}</p>
            <button
              type="button"
              aria-label={`Remove ${item.title}`}
              className="hidden text-copy hover:text-danger lg:block"
            >
              <FiTrash2 aria-hidden="true" size={15} />
            </button>
          </article>
        ))}
      </div>
      <div className="mt-7 grid gap-4 lg:grid-cols-[1.8fr_1fr]">
        <div className="flex gap-3 rounded-[10px] border border-dashed border-strongborder bg-sidebar p-5">
          <FiInfo
            aria-hidden="true"
            size={15}
            className="mt-0.5 shrink-0 text-muted"
          />
          <div>
            <p className="text-xs text-copy">
              Saved investigations are stored in this browser.
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">
              Your notes and checklist progress are personal to this device and
              are not synced across devices.
            </p>
          </div>
        </div>
        <div className="flex gap-3 rounded-[10px] border border-border bg-secondary p-4">
          <FiShield
            aria-hidden="true"
            size={15}
            className="mt-0.5 shrink-0 text-copy"
          />
          <div>
            <p className="text-xs text-copy">GitHub data may change</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              Saved details are a snapshot, not a live copy of GitHub.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SavedInvestigationsPage;
