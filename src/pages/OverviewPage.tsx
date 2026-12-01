import { useState } from "react";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookmark,
  FiChevronRight,
  FiCompass,
  FiGithub,
  FiHardDrive,
  FiInbox,
} from "react-icons/fi";
import { useNavigate } from "react-router";
function OverviewPage() {
  const [repository, setRepository] = useState("");
  const [error, setError] = useState("");
  const Navigate = useNavigate();
  const examples = [
    {
      repository: "facebook/react",
      number: 28491,
      status: "Open",
      title: "Improve hydration mismatch diagnostics",
      edited: "Edited yesterday",
      next: "Next step: inspect error boundary",
    },
    {
      repository: "vitejs/vite",
      number: 16782,
      status: "Closed",
      title: "Clarify component lifecycle documentation",
      edited: "Edited 4 days ago",
      next: "Next step: compare current docs",
    },
    {
      repository: "vercel/next.js",
      number: 61204,
      status: "Open",
      title: "Investigate unexpected render behavior",
      edited: "Edited 1 week ago",
      next: "No next step added",
    },
  ];

  const exploreRepo = () => {
    const trimmed = repository.trim();
    if (!trimmed) {
      setError("Please enter a repository name.");
      return;
    }
    const parts = trimmed.split("/");
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      setError(
        "Invalid format. Use `owner/repository` (e.g., `facebook/react`).",
      );
      return;
    }
    setError("");
    Navigate(`/explore/${parts[0]}/${parts[1]}`);
  };

  return (
    <div className="mx-auto w-full max-w-[1012px] px-4 py-8 font-['Inter',sans-serif] text-ink sm:px-8 lg:py-12">
      <p className="flex items-center gap-2 text-xs text-muted">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-success"
        />
        Personal workspace
      </p>
      <h1 className="mt-5 text-[26px] font-medium leading-tight tracking-[-0.04em] sm:text-[30px] sm:font-semibold sm:tracking-tight">
        Your contribution workspace
      </h1>
      <p className="mt-3 text-sm leading-6 text-copy">
        Explore an issue, understand the problem, and plan your next step.
      </p>
      <section
        aria-labelledby="repo-heading"
        className="mt-8 rounded-[10px] border border-border bg-surface p-4 sm:p-6"
      >
        <div className="flex items-start gap-3 sm:justify-between">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-secondary text-muted sm:order-2">
            <FiCompass aria-hidden="true" size={16} />
          </span>
          <div>
            <h2 id="repo-heading" className="text-base font-semibold">
              Explore a repository
            </h2>
            <p className="mt-2 text-sm text-muted">
              Start with any public GitHub repository.
            </p>
          </div>
        </div>
        <div className="mt-6">
          <label
            htmlFor="repository"
            className="mb-2 block text-xs font-medium text-copy"
          >
            Public GitHub repository
          </label>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              exploreRepo();
            }}
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <FiGithub
                  aria-hidden="true"
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  id="repository"
                  name="repository"
                  type="text"
                  autoComplete="off"
                  value={repository}
                  onChange={(e) => {
                    setRepository(e.target.value);
                    setError("");
                  }}
                  placeholder="owner/repository"
                  aria-describedby="repository-help"
                  className="h-11 w-full rounded-md border border-strongborder bg-graphite pl-10 pr-4 text-sm text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-indigo px-5 text-sm font-medium text-graphite hover:bg-indigoHover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover"
              >
                Explore issues <FiArrowUpRight aria-hidden="true" size={15} />
              </button>
            </div>
          </form>
          {error && (
            <p role="alert" className="mt-2 text-xs text-danger">
              {error}
            </p>
          )}
          <p id="repository-help" className="mt-3 text-xs leading-5 text-muted">
            Enter a public repository, such as{" "}
            <span className="font-['JetBrains_Mono',monospace]">
              facebook/react
            </span>
            .
          </p>
        </div>
      </section>
      <section aria-labelledby="recent-heading" className="mt-8">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 id="recent-heading" className="text-base font-semibold">
              Recent saved investigations
            </h2>
            <p className="mt-2 text-sm text-muted">
              Pick up where you left off.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex shrink-0 items-center gap-2 text-xs text-indigoHover hover:underline"
          >
            View all <FiArrowRight aria-hidden="true" size={14} />
          </button>
        </div>
        <div className="mt-4 space-y-3 lg:space-y-0 lg:overflow-hidden lg:rounded-[10px] lg:border lg:border-border lg:bg-surface">
          {examples.map((item, index) => (
            <article
              key={item.number}
              className="rounded-[10px] border border-border bg-surface p-4 lg:flex lg:items-center lg:gap-4 lg:rounded-none lg:border-0 lg:border-b lg:px-5 lg:py-4 lg:last:border-b-0"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div
                  className={
                    index === 0
                      ? "grid h-8 w-8 shrink-0 place-items-center rounded-md bg-indigoBg text-indigo"
                      : "grid h-8 w-8 shrink-0 place-items-center rounded-md bg-secondary text-copy"
                  }
                >
                  <FiBookmark aria-hidden="true" size={15} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-['JetBrains_Mono',monospace] text-xs text-copy">
                      {item.repository}
                    </p>
                    <span className="hidden font-['JetBrains_Mono',monospace] text-xs text-muted lg:inline">
                      · #{item.number}
                    </span>
                    <span
                      className={
                        item.status === "Open"
                          ? "ml-auto text-xs text-success lg:ml-0"
                          : "ml-auto text-xs text-warning lg:ml-0"
                      }
                    >
                      ● {item.status}
                    </span>
                  </div>
                  <h3 className="mt-3 break-words text-sm font-medium lg:mt-2">
                    {item.title}
                  </h3>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs leading-5 text-muted lg:ml-auto lg:mt-0 lg:block lg:text-right">
                <span className="font-['JetBrains_Mono',monospace] lg:hidden">
                  #{item.number}
                </span>
                <div>
                  <p>{item.edited}</p>
                  <p className="hidden lg:block">{item.next}</p>
                </div>
              </div>
              <FiChevronRight
                aria-hidden="true"
                size={16}
                className="hidden shrink-0 text-muted lg:block"
              />
            </article>
          ))}
        </div>
      </section>
      <div className="mt-7 grid gap-4 lg:grid-cols-[1.8fr_1fr]">
        <div className="flex items-start gap-4 rounded-[10px] border border-dashed border-strongborder bg-sidebar p-5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-secondary text-muted">
            <FiInbox aria-hidden="true" size={16} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">No investigations yet?</p>
            <p className="mt-2 text-xs leading-5 text-muted">
              Explore a public repository and save an issue to get started.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 text-xs text-indigoHover"
          >
            Explore <FiArrowRight aria-hidden="true" size={14} />
          </button>
        </div>
        <div className="flex gap-3 rounded-[10px] border border-border bg-secondary p-4">
          <FiHardDrive
            aria-hidden="true"
            size={15}
            className="mt-0.5 shrink-0 text-copy"
          />
          <div>
            <p className="text-xs font-medium text-copy">
              Stored locally in your browser
            </p>
            <p className="mt-2 text-xs leading-5 text-muted">
              Your notes and saved issues are not synced across devices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverviewPage;
