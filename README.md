# SkillGap Navigator

SkillGap Navigator is a React + TypeScript + Tailwind app that analyzes a resume, detects skills, matches them to predefined tech roles, and generates a simple 3‑month upskilling roadmap.

---

## 1. Prerequisites

- **Node.js** 18+ (LTS recommended)
- **npm** (comes with Node)
- **Git** (for cloning from GitHub)

You do **not** commit `node_modules` – only the project files, especially `package.json` and `package-lock.json`.

---

## 2. Getting the code

### Windows (VS Code)

1. Open **VS Code**.
2. Use **File → Open Folder…** and select your project folder (for example `C:\Users\ADMIN\Desktop\sk-pr`) or clone from GitHub:

   ```bash
   git clone <your-repo-url>
   cd <cloned-folder>
   ```

3. Open a terminal in VS Code (**Terminal → New Terminal**).

### Linux / Ubuntu

```bash
git clone <your-repo-url>
cd <cloned-folder>
```

---

## 3. Installing dependencies

From the project root (same folder as `package.json`), run:

### Windows (Command Prompt or PowerShell)

```bash
npm install
```

If PowerShell blocks `npm.ps1` (execution policy error), either:

- Use **Command Prompt** instead, or
- In an *Administrator* PowerShell, run:

  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```

then open a **new** PowerShell and run `npm install` again.

### Linux / Ubuntu

```bash
npm install
```

This will create a local `node_modules` folder (not committed to Git).

---

## 4. Running the app (development)

### Windows (recommended: Command Prompt)

1. Open **Command Prompt**.
2. Change into the project folder:

   ```bash
   cd C:\path\to\your\project
   ```

3. Start Vite dev server:

   ```bash
   npm run dev
   ```

4. In the terminal you will see something like:

   ```text
   VITE v6.x.x  ready in XXXX ms
   ➜  Local:   http://localhost:5173/
   ```

5. Open the `Local` URL (e.g. `http://localhost:5173/`) in your browser.

> **Tip:** If you see only a white page, press **Ctrl+F5** once to hard‑refresh.

### Linux / Ubuntu

From the project folder:

```bash
npm run dev
```

Then open the printed `Local` URL (for example `http://localhost:5173/`) in your browser.

---

## 5. Building for production

To create an optimized production build:

```bash
npm run build
```

This outputs static files into the `dist` folder, which you can serve with any static file server.

To preview the production build locally:

```bash
npm run preview
```

---

## 6. Project structure (overview)

- `src/data/` – skill dictionary and job role definitions.
- `src/lib/` – matching engine, roadmap generator, simple PDF reader.
- `src/components/` – UI components (resume upload, charts, cards).
- `src/pages/Index.tsx` – main dashboard page.
- `src/index.css` – Tailwind and custom dark/glass design.

