import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../store";
import RepoCard from "./RepoCard";

const RepoList: React.FC = () => {
  const { items, loading, error, bookmarks, showBookmarkedOnly } =
    useSelector((state: RootState) => state.repos);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const data = showBookmarkedOnly ? bookmarks : items;

  if (data.length === 0) return <p>No repositories found.</p>;

  return (
    <div className="grid gap-3 mt-4">
      {data.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  );
};

export default React.memo(RepoList);
