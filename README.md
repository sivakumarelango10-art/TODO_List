# TaskFlow — Modern & Premium Offline-First Todo List

A modern, SaaS-grade Task Management web application built with **React**, **Vite**, and **Tailwind CSS**. 

**TaskFlow** runs 100% locally in the browser with **zero backend, zero database, zero external APIs, and zero configuration**. All data is permanently preserved in the browser's `LocalStorage`.

---

## ✨ Features

- **Task Management**:
  - Add tasks with title, detailed notes/description, priority, due date, and category tags.
  - Quick inline completion toggle with satisfying micro-confetti animations.
  - In-place task editing with auto-populated form.
  - Task duplication for rapid task drafting.
  - Safe task deletion with confirmation modals.
- **Priority & Scheduling**:
  - Three visual priority levels: **High** (Rose/Urgent), **Medium** (Amber), and **Low** (Emerald).
  - Due date picker with quick presets (*Today*, *Tomorrow*, *+1 Week*).
  - Intelligent date badges: *Overdue* (highlighted in red), *Due Today*, *Tomorrow*, and human-readable dates.
- **Comprehensive Filtering & Sorting**:
  - Quick search across task titles and notes (focus with `/`).
  - Status filters: **All**, **Active (Pending)**, and **Completed**.
  - Priority filter: Filter by Low, Medium, or High.
  - Category tags: Work, Personal, Study, Health, Shopping, General.
  - Multi-criterion sorting: By Creation Date, Earliest/Latest Due Date, Priority (High to Low / Low to High), or Alphabetical.
- **Real-Time Statistics Dashboard**:
  - Total tasks counter.
  - Pending tasks counter (with urgent priority count).
  - Completed tasks counter with percentage indicator.
  - Overall progress bar with dynamic color transitions.
  - Attention card notifying overdue items.
- **Safety & Bulk Operations**:
  - **Clear Completed Tasks** with confirmation modal.
  - **Delete All Tasks** with confirmation modal.
  - **Backup & Restore**: Export all tasks as a JSON file or restore from JSON backup / clipboard without leaving your device.
  - **Sample Data Restoration**: Restore starter tasks anytime with a single click.
- **Design & Experience**:
  - SaaS-inspired aesthetic with clean typography (Plus Jakarta Sans).
  - Light and Dark modes with automatic system preference detection and localStorage persistence.
  - Keyboard shortcuts support (`N` for new task, `/` to search, `?` for shortcuts cheat sheet, `Esc` to close modals, `Ctrl+Enter` to submit).
  - Responsive across mobile, tablet, and desktop screens.
  - Powered by **Lucide Icons** and **Canvas Confetti**.

---

## 🔒 Data Persistence (LocalStorage)

- All tasks are saved automatically to `localStorage` key `taskflow_todos_store_v1`.
- Changes persist across page refreshes, tab closures, and browser restarts.
- Corrupted or invalid JSON data is caught gracefully with automatic fallbacks so the app never crashes.
- Cross-tab synchronization via standard window `storage` events.

---

## 🚀 Getting Started

### Prerequisites

Node.js 18+ (tested with Node 20 / 22 / 25)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd Todo-list

# Install dependencies
npm install

# Start development server
npm run dev
```

### Production Build

```bash
npm run build
```

The optimized static files will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

---

## ⚡ Deployment to Vercel

This repository is pre-configured for instant zero-configuration deployment to [Vercel](https://vercel.com):

1. Push your code to GitHub, GitLab, or Bitbucket.
2. In the Vercel dashboard, click **Add New Project** and import this repository.
3. Vercel automatically detects **Vite** as the framework:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. No environment variables or external databases are required!

---

## 🛠️ Tech Stack

- **React 19**
- **Vite 8**
- **Tailwind CSS v4** with `@tailwindcss/vite`
- **Lucide React** (icons)
- **Canvas Confetti** (delightful completion effects)
