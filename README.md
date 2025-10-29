# ⚡ GitHub Repository Search & Bookmark App

A **production-ready React micro-app** that allows users to **search** for GitHub repositories and **bookmark** their favorites.  
Built with **React + Redux + TypeScript + Tailwind CSS**, the app focuses on clean architecture, performance, and maintainability.

---

## 🚀 Live Demo
🔗 [View Deployed App](https://6901d708f52a1785c1cd500b--github-0search.netlify.app/)

---

## 📦 Features

### 🔍 Search
- Search for repositories using GitHub’s **public REST API**.  
- Debounced input (≥300ms) prevents excessive API calls.  
- Displays top 30 repositories with:
  - Repository name
  - Description
  - Star count
  - Language
  - Owner avatar  
- Handles **loading**, **error**, and **empty states** gracefully.

### ⭐ Bookmarks
- Bookmark/unbookmark repositories easily.
- Persist bookmarks using **localStorage** (they survive reloads).
- "Show Bookmarked Only" filter toggle to view saved repos.

### ⚡ Performance
- Uses `React.memo`, `useCallback`, and `useSelector` to avoid unnecessary re-renders.
- Debouncing implemented for efficient API usage.

### 🧩 Tooling
- Written in **React + TypeScript**
- **Redux Toolkit** for state management  
- **ESLint** and **Prettier** configured — zero lint warnings  
- **Tailwind CSS** for fast and responsive styling  

---

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Rajkumar-pr/github-search.git
cd github-search
2. Install Dependencies
npm install

3. Run the Development Server
npm run dev


Open http://localhost:5173
 in your browser.

4. Build for Production
npm run build

5. Run Linter
npm run lint


