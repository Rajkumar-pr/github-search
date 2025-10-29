import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleBookmark } from "../features/repos/reposSlice";
import type { RootState } from "../store";

interface Repo {
  id: number;
  full_name: string;
  description: string;
  stargazers_count: number;
  language: string;
  owner: {
    avatar_url: string;
  };
}

interface RepoCardProps {
  repo: Repo;
}

const RepoCard: React.FC<RepoCardProps> = ({ repo }) => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state: RootState) => state.repos.bookmarks);
  const isBookmarked = bookmarks.some((r) => r.id === repo.id);

  return (
    <div className="border p-4 rounded-lg shadow-md flex flex-col sm:flex-row sm:justify-between sm:items-center bg-white hover:shadow-lg transition duration-200">
      <div className="flex items-start gap-3 w-full sm:w-3/4">
        <img
          src={repo.owner.avatar_url}
          alt="avatar"
          className="w-12 h-12 rounded-full border"
        />
        <div>
          <h2 className="font-semibold text-lg text-gray-900">
            {repo.full_name}
          </h2>
          <p className="text-sm text-gray-600">
            {repo.description || "No description available"}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            ⭐ {repo.stargazers_count} | {repo.language || "N/A"}
          </p>
        </div>
      </div>
      <button
        onClick={() => dispatch(toggleBookmark(repo))}
        className={`mt-3 sm:mt-0 text-sm font-bold px-3 py-1 rounded ${
          isBookmarked
            ? "bg-yellow-400 text-white"
            : "border border-yellow-400 text-yellow-500"
        } hover:scale-105 transition-transform`}
      >
        {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
      </button>
    </div>
  );
};

export default React.memo(RepoCard);

