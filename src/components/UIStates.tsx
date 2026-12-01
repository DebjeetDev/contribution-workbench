import { FiBookmark, FiCompass, FiInfo } from "react-icons/fi";

function IssuesLoading() {
  return (
    <div role="status" className="space-y-2">
      <p className="mb-3 text-xs text-muted">Loading issues…</p>
      <div className="h-16 animate-pulse rounded-lg border border-border bg-surface" />
      <div className="h-16 animate-pulse rounded-lg border border-border bg-surface" />
      <div className="h-16 animate-pulse rounded-lg border border-border bg-surface" />
    </div>
  );
}

function IssuesEmpty() {
  return (
    <div className="rounded-lg border border-dashed border-strongborder bg-surface p-8 text-center">
      <h2 className="text-base font-semibold text-ink">
        No issues on this page
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted">
        Try another filter or page if available.
      </p>
    </div>
  );
}

function IssuesError() {
  return (
    <div
      role="alert"
      className="rounded-lg border border-danger/30 bg-danger/10 p-5"
    >
      <h2 className="flex items-center gap-2 text-sm font-semibold text-ink">
        <FiInfo aria-hidden="true" size={15} className="text-danger" />
        Could not load issues
      </h2>
      <p className="mt-2 text-sm leading-6 text-copy">
        Check the repository and your connection, then try again. If GitHub
        reports a rate limit, wait before retrying.
      </p>
      <button
        type="button"
        className="mt-4 rounded-md border border-strongborder bg-secondary px-3 py-2 text-xs text-ink"
      >
        Try again
      </button>
    </div>
  );
}

function SavedEmpty() {
  return (
    <div className="rounded-lg border border-dashed border-strongborder bg-surface p-10 text-center">
      <span className="mx-auto grid h-10 w-10 place-items-center rounded-lg bg-secondary text-muted">
        <FiBookmark aria-hidden="true" size={18} />
      </span>
      <h2 className="mt-4 text-base font-semibold text-ink">
        Nothing saved yet
      </h2>
      <p className="mt-2 text-sm text-muted">
        Save an issue to create your first investigation.
      </p>
      <button
        type="button"
        className="mt-5 inline-flex items-center gap-2 rounded-md bg-indigo px-4 py-2 text-sm font-medium text-graphite"
      >
        <FiCompass aria-hidden="true" size={15} />
        Explore issues
      </button>
    </div>
  );
}

function StorageError() {
  return (
    <div
      role="alert"
      className="rounded-lg border border-danger/30 bg-danger/10 p-5 text-sm text-ink"
    >
      <p className="font-semibold">Could not save in this browser</p>
      <p className="mt-2 text-copy">
        Your changes may not be saved. Check browser storage and try again.
      </p>
    </div>
  );
}

export { IssuesLoading, IssuesEmpty, IssuesError, SavedEmpty, StorageError };
