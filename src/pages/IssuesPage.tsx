import { useEffect, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiDatabase,
  FiExternalLink,
  FiGithub,
  FiInfo,
  FiRefreshCw,
} from "react-icons/fi";
import { Link, useParams, useSearchParams } from "react-router";
import {
  IssuesEmpty,
  IssuesError,
  IssuesLoading,
} from "../components/UIStates";
import { formatDate } from "../utils/formatDate";

interface Issue {
  number: number;
  title: string;
  state: "open" | "closed";
  created_at: string;
  updated_at: string;
  html_url: string;

  labels: (
    | string
    | {
        id?: number;
        name?: string | null;
      }
  )[];
}

function IssuesPage() {
  const { owner, repository } = useParams();
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const pageValue = Number(searchParams.get("page"));

  const page =
    Number.isSafeInteger(pageValue) && pageValue >= 1 ? pageValue : 1;
  useEffect(() => {
    if (!owner || !repository) return;

    const controller = new AbortController();

    async function fetchIssues() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `https://api.github.com/repos/${owner}/${repository}/issues?state=open&per_page=20`,
          { signal: controller.signal },
        );

        if (!res.ok) {
          throw new Error(`GitHub API error: ${res.status}`);
        }

        const data: Issue[] = await res.json();

        setIssues(data.filter((i) => !("pull_request" in i)));
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchIssues();

    return () => {
      controller.abort();
    };
  }, [owner, repository, retryKey]);
  return (
    <div className="mx-auto w-full max-w-[1012px] px-4 py-8 font-['Inter',sans-serif] text-ink sm:px-8 lg:py-10">
      <div className="flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-xs text-muted">
          Overview <FiChevronRight aria-hidden="true" size={14} />
          <span className="text-copy">Issues</span>
        </p>
        <button
          type="button"
          className="hidden items-center gap-2 rounded-md border border-border bg-surface px-3 py-2 text-xs text-copy sm:inline-flex"
        >
          <FiRefreshCw aria-hidden="true" size={13} />
          Choose repository
        </button>
      </div>
      <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <FiGithub aria-hidden="true" size={18} className="text-copy" />
            <p className="font-['JetBrains_Mono',monospace] text-sm">
              {owner && repository
                ? `${owner}/${repository}`
                : "No repository selected"}
            </p>
            <span className="text-muted">·</span>
            <button
              type="button"
              onClick={() =>
                window.open(`https://github.com/${owner}/${repository}`)
              }
              className="inline-flex items-center gap-1 text-xs text-indigoHover"
            >
              View on GitHub <FiExternalLink aria-hidden="true" size={12} />
            </button>
          </div>
          <h1 className="mt-4 text-[28px] font-semibold tracking-tight">
            Issues
          </h1>
          <p className="mt-2 text-sm leading-6 text-copy">
            Explore issues and choose one to investigate.
          </p>
        </div>
        <div className="hidden items-center gap-2 rounded-md border border-border bg-secondary px-3 py-2 text-xs text-muted sm:inline-flex">
          <FiDatabase aria-hidden="true" size={13} />
          Public repository
        </div>
      </div>
      <div className="mt-9 flex items-end justify-between gap-3 border-b border-border">
        <div className="flex gap-5">
          <button
            type="button"
            className="border-b-2 border-indigo px-2 pb-3 text-sm text-ink"
          >
            <span
              aria-hidden="true"
              className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-success align-middle"
            />
            Open
          </button>
          <button
            type="button"
            className="border-b-2 border-transparent px-2 pb-3 text-sm text-muted"
          >
            <span
              //onClick={}
              aria-hidden="true"
              className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-warning align-middle"
            />
            Closed
          </button>
        </div>
        {owner && repository && !loading && !error && (
          <p className="hidden items-center gap-2 pb-3 text-xs text-muted sm:flex">
            <FiInfo aria-hidden="true" size={13} />
            Showing {issues.length} issues on this page
          </p>
        )}
      </div>
      <div className="mt-4 space-y-3 lg:space-y-0 lg:overflow-hidden lg:rounded-[10px] lg:border lg:border-border lg:bg-surface">
        {!owner || !repository ? (
          /* No repository selected */
          <p className="p-5 text-sm text-muted">
            Choose a repository first to see its issues.
          </p>
        ) : loading ? (
          <IssuesLoading />
        ) : error ? (
          <IssuesError onRetry={() => setRetryKey((prev) => prev + 1)} />
        ) : issues.length === 0 ? (
          <IssuesEmpty />
        ) : (
          /* Real issues */
          issues.map((issue) => (
            <article
              key={issue.number}
              className="rounded-[10px] border border-border bg-surface p-4 lg:rounded-none lg:border-0 lg:border-b lg:px-5 lg:py-4 lg:last:border-b-0"
            >
              <div className="flex items-start gap-3">
                {/* Status icon */}
                <span
                  aria-hidden="true"
                  className={
                    issue.state === "open"
                      ? "mt-1 h-3.5 w-3.5 shrink-0 rounded-full border border-success"
                      : "mt-1 h-3.5 w-3.5 shrink-0 rounded-full border border-warning"
                  }
                />

                <div className="min-w-0 flex-1">
                  {/* Mobile status */}
                  <p
                    className={
                      issue.state === "open"
                        ? "mb-3 text-xs text-success lg:hidden"
                        : "mb-3 text-xs text-warning lg:hidden"
                    }
                  >
                    {issue.state === "open" ? "Open" : "Closed"}
                  </p>

                  {/* Title and issue number */}
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="break-words text-sm font-medium leading-5">
                      {issue.title}
                    </h2>

                    <span className="font-['JetBrains_Mono',monospace] text-xs text-muted">
                      #{issue.number}
                    </span>
                  </div>

                  {/* Labels and updated time */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 lg:mt-2">
                    {Array.isArray(issue.labels) &&
                      issue.labels.map((label, index) => {
                        const labelName =
                          typeof label === "string"
                            ? label
                            : (label?.name ?? "Unnamed label");

                        const labelKey =
                          typeof label === "object" && label?.id != null
                            ? label.id
                            : `${labelName}-${index}`;

                        return (
                          <span
                            key={labelKey}
                            className={
                              labelName === "enhancement"
                                ? "rounded border border-accent-border bg-indigoBg px-2 py-1 text-[11px] text-accent-text"
                                : labelName === "bug"
                                  ? "rounded border border-warning/30 bg-warning/10 px-2 py-1 text-[11px] text-warning"
                                  : "rounded border border-border bg-secondary px-2 py-1 text-[11px] text-copy"
                            }
                          >
                            {labelName}
                          </span>
                        );
                      })}

                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <FiClock
                        aria-hidden="true"
                        size={13}
                        className="lg:hidden"
                      />
                      Updated: {formatDate(issue.updated_at)}
                    </span>
                  </div>

                  {/* Connect this when you build issue detail */}
                  <button
                    type="button"
                    className="mt-3 text-xs text-indigoHover hover:underline"
                  >
                    View issue
                  </button>
                </div>

                <FiChevronRight
                  aria-hidden="true"
                  size={16}
                  className="shrink-0 text-muted"
                />
              </div>
            </article>
          ))
        )}
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs text-muted">Page 1</p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary px-3 py-2 text-xs text-copy"
          >
            <FiChevronLeft aria-hidden="true" size={13} />
            Previous
          </button>
          <span className="rounded-md border border-accent-border bg-indigoBg px-3 py-2 text-xs text-accent-text">
            1
          </span>
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-md border border-border bg-secondary px-3 py-2 text-xs text-copy"
          >
            Next <FiChevronRight aria-hidden="true" size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default IssuesPage;
