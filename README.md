# Contribution Workbench — clean UI starter

A **visual starter** for Debjeet's Contribution Workbench. It contains the desktop and mobile UI, the existing dark Tailwind theme, React Icons and local font packages. The app uses sample issue data. It is **not yet a working GitHub investigation app**.

## 1. Start the project

1. Extract the ZIP completely.
2. Open the extracted `Contribution_Workbench_Clean_Starter` folder in VS Code.
3. Install a compatible Node.js version: **20.19+ in the 20.x line, or 22.12+**. Then open a terminal in this project folder and run:

```bash
npm ci
npm run dev
```

Open the URL Vite prints in the terminal. On that same address, open **`/ui-preview.html`** to choose any screen. For example, if Vite prints `http://localhost:5173/`, open `http://localhost:5173/ui-preview.html`. Use the printed address, as the port may differ.

The ZIP intentionally excludes `node_modules` and the generated `dist` folder. `npm ci` installs the pinned packages from `package-lock.json`; the first install needs internet. Inter and JetBrains Mono are provided through local font packages after installation, not an online font CDN.

Other commands:

```bash
npm run typecheck
npm run build
npm run preview
```

## 2. What is included

```text
src/
  main.tsx                  React entry, fonts and CSS
  App.tsx                   TEMPORARY UI-preview selection, not routing
  index.css                 Your Tailwind v4 theme
  components/
    AppShell.tsx             Desktop sidebar and shared shell
    MobileChrome.tsx         Mobile headers and bottom navigation
    UIStates.tsx             Loading, empty and error UI
  pages/
    OverviewPage.tsx
    IssuesPage.tsx
    IssueDetailPage.tsx
    SavedInvestigationsPage.tsx
    InvestigationEditorPage.tsx
    NotFoundPage.tsx
    StatesPreview.tsx        Temporary gallery of UI states
public/
  ui-preview.html            Choose any static design preview
references/                  Original/captured UI references and caveats
```

The temporary preview uses `?preview=...` in the address to show each UI; it is **not** real application routing. Buttons are intentionally not wired. Sample text, issue IDs, dates, saved items and checked boxes are mock content. Never assume a note is saved based on the preview.

## 3. Your work: build the behavior

You own the actual React/TypeScript implementation:

1. Replace the temporary preview selection in `App.tsx` with your own React Router setup; connect the desktop and mobile navigation, including active state.
2. Connect the repository input and issue list/detail to the public GitHub API.
3. Implement URL-based open/closed filtering and API-aware pagination.
4. Exclude pull requests returned by GitHub's issues endpoint from list and detail. A page may appear empty after filtering even if another page exists.
5. Implement saved investigations, personal notes and checklist in browser storage. Validate stored data and handle read/write failures. Never claim a save succeeded when it did not.
6. Show the existing loading, empty and error components in the correct situations, add rate-limit messaging, and treat GitHub content as untrusted text.
7. Test navigation, keyboard, responsive layout, accessibility, storage and refresh.

React Router and TanStack Query are installed as dependencies for your later work; they are **not configured or used** by the visual starter. You decide when and how to add the providers, routes and queries.

## 4. Design and theme

`src/index.css` is based on your provided theme. The missing semicolon after `--color-border-color: rgb(41 46 55);` is fixed. UI colors use your named theme utilities such as `bg-graphite`, `bg-indigoBg`, and `text-copy`. The 12 references are in `references/`: the first nine are theme-restored captures; the last three are matching reconstructions, not original drafts. Some screenshot details are clipped by their original viewports. This implementation is a close interpretation, not a promise of pixel-perfect reproduction.

## 5. What was checked

- `npm run build` (TypeScript check + Vite production build) completed in the build environment.
- The six page previews rendered at 390px and 1440px, with no horizontal overflow in that smoke test. This does not verify every device, visual detail, accessibility requirement, or future business logic.
- Re-run checks after editing. No application functionality, API or persistence is claimed to be complete.
