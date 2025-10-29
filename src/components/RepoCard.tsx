import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleBookmark } from "../features/repos/reposSlice";
import type { RootState } from '../store' 

interface RepoCardProps {
  repo: any;
}

const RepoCard: React.FC<RepoCardProps> = ({ repo }) => {
  const dispatch = useDispatch();
  const bookmarks = useSelector((state: RootState) => state.repos.bookmarks);
  const isBookmarked = bookmarks.some((r) => r.id === repo.id);

  return (
    <div className="border p-3 rounded shadow-sm flex justify-between items-center">
      <div>
        <h2 className="font-bold">{repo.full_name}</h2>
        <p>{repo.description}</p>
        <p>
          ⭐ {repo.stargazers_count} | {repo.language}
        </p>
      </div>
      <button
        onClick={() => dispatch(toggleBookmark(repo))}
        className="text-yellow-500 font-bold"
      >
        {isBookmarked ? "★ Bookmarked" : "☆ Bookmark"}
      </button>
    </div>
  );
};

export default React.memo(RepoCard);
