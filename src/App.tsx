import { BrowserRouter, Routes, Route } from "react-router";

import AppShell from "./components/AppShell";

import OverviewPage from "./pages/OverviewPage";
import IssuesPage from "./pages/IssuesPage";
import IssueDetailPage from "./pages/IssueDetailPage";
import SavedInvestigationsPage from "./pages/SavedInvestigationsPage";
import InvestigationEditorPage from "./pages/InvestigationEditorPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Overview */}
        <Route
          path="/"
          element={
            <AppShell active="overview" header="default">
              <OverviewPage />
            </AppShell>
          }
        />

        {/* Issues */}
        <Route
          path="/explore"
          element={
            <AppShell active="explore" header="issues">
              <IssuesPage />
            </AppShell>
          }
        />

        {/* Issues for a specific repository */}
        <Route
          path="/explore/:owner/:repository"
          element={
            <AppShell active="explore" header="issues">
              <IssuesPage />
            </AppShell>
          }
        />

        {/* Issue detail */}
        <Route
          path="/explore/:owner/:repository/:issueNumber"
          element={
            <AppShell active="explore" header="default">
              <IssueDetailPage />
            </AppShell>
          }
        />

        {/* Saved investigations */}
        <Route
          path="/saved"
          element={
            <AppShell active="saved" header="default">
              <SavedInvestigationsPage />
            </AppShell>
          }
        />

        {/* Investigation editor */}
        <Route
          path="/saved/:owner/:repository/:issueNumber"
          element={
            <AppShell active="saved" header="investigation">
              <InvestigationEditorPage />
            </AppShell>
          }
        />

        {/* Unknown route */}
        <Route
          path="*"
          element={
            <AppShell active="none" header="default">
              <NotFoundPage />
            </AppShell>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
