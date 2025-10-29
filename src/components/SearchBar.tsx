import React, { useState, useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import { fetchRepos } from "../features/repos/reposSlice";

const SearchBar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [query, setQuery] = useState("");

  const debouncedSearch = useCallback(
    (value: string) => {
      const timer = setTimeout(() => {
        if (value) dispatch(fetchRepos(value));
      }, 300);
      return () => clearTimeout(timer);
    },
    [dispatch]
  );

  useEffect(() => {
    const clear = debouncedSearch(query);
    return () => clear();
  }, [query, debouncedSearch]);

  return (
    <input
      type="text"
      placeholder="Search GitHub repositories..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="p-2 border rounded w-full"
    />
  );
};

export default React.memo(SearchBar);
