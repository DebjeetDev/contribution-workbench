import {
  IssuesLoading,
  IssuesEmpty,
  IssuesError,
  SavedEmpty,
  StorageError,
} from "../components/UIStates";

// Temporary visual reference: in the real app, show one state when appropriate.
function StatesPreview() {
  return (
    <div className="mx-auto w-full max-w-[1012px] space-y-8 px-4 py-10 text-ink sm:px-8">
      <h1 className="text-2xl font-semibold">UI states preview</h1>
      <section>
        <h2 className="mb-4 text-sm text-copy">Loading</h2>
        <IssuesLoading />
      </section>
      <section>
        <h2 className="mb-4 text-sm text-copy">Empty issues</h2>
        <IssuesEmpty />
      </section>
      <section>
        <h2 className="mb-4 text-sm text-copy">Request error</h2>
        <IssuesError />
      </section>
      <section>
        <h2 className="mb-4 text-sm text-copy">Empty saved investigations</h2>
        <SavedEmpty />
      </section>
      <section>
        <h2 className="mb-4 text-sm text-copy">Storage error</h2>
        <StorageError />
      </section>
    </div>
  );
}
export default StatesPreview;
