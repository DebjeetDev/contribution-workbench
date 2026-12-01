import { FiArrowLeft, FiFile } from "react-icons/fi";

function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-9rem)] flex-col items-center justify-center px-4 py-12 text-center font-['Inter',sans-serif] text-ink lg:min-h-screen">
      <span className="grid h-12 w-12 place-items-center rounded-[10px] border border-border bg-surface text-muted"><FiFile aria-hidden="true" size={19} /></span>
      <p className="mt-6 font-['JetBrains_Mono',monospace] text-xs uppercase tracking-[0.14em] text-muted">Error 404</p>
      <h1 className="mt-4 text-[27px] font-semibold tracking-tight sm:text-[30px]">Page not found</h1>
      <p className="mt-3 max-w-sm text-sm leading-6 text-copy">The page may have moved, or the URL may be incorrect.</p>
      <button type="button" className="mt-7 inline-flex items-center gap-2 rounded-md bg-indigo px-4 py-3 text-sm font-medium text-graphite hover:bg-indigoHover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigoHover"><FiArrowLeft aria-hidden="true" size={15} />Return to overview</button>
    </div>
  );
}

export default NotFoundPage;
