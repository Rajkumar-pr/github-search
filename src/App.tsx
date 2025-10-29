import React from "react";
import SearchBar from "./components/SearchBar";
import RepoList from "./components/RepoList";
import { useDispatch, useSelector } from "react-redux";
import { toggleFilter } from "./features/repos/reposSlice";
import type { RootState } from "./store";

const App: React.FC = () => {
  const dispatch = useDispatch();
  const showBookmarkedOnly = useSelector(
    (state: RootState) => state.repos.showBookmarkedOnly
  );

  return (
    <div className="p-5 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">GitHub Repo Search</h1>
      <SearchBar />
      <button
        onClick={() => dispatch(toggleFilter())}
        className="mt-3 px-3 py-1 border rounded"
      >
        {showBookmarkedOnly ? "Show All" : "Show Bookmarked Only"}
      </button>
      <RepoList />
    </div>
  );
};

export default App;

