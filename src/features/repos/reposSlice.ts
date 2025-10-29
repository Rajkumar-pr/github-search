import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface Repo {
  id: number;
  full_name: string;
  description: string;
  stargazers_count: number;
  language: string;
  owner: { avatar_url: string };
}

interface ReposState {
  items: Repo[];
  loading: boolean;
  error: string | null;
  bookmarks: Repo[];
  showBookmarkedOnly: boolean;
}

const initialState: ReposState = {
  items: [],
  loading: false,
  error: null,
  bookmarks: JSON.parse(localStorage.getItem("bookmarks") || "[]"),
  showBookmarkedOnly: false,
};

export const fetchRepos = createAsyncThunk(
  "repos/fetchRepos",
  async (query: string) => {
    const res = await axios.get(
      `https://api.github.com/search/repositories?q=${query}&per_page=30`
    );
    return res.data.items;
  }
);

const reposSlice = createSlice({
  name: "repos",
  initialState,
  reducers: {
    toggleBookmark: (state, action) => {
      const repo = action.payload;
      const exists = state.bookmarks.find((r) => r.id === repo.id);
      if (exists) {
        state.bookmarks = state.bookmarks.filter((r) => r.id !== repo.id);
      } else {
        state.bookmarks.push(repo);
      }
      localStorage.setItem("bookmarks", JSON.stringify(state.bookmarks));
    },
    toggleFilter: (state) => {
      state.showBookmarkedOnly = !state.showBookmarkedOnly;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRepos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRepos.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchRepos.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch repositories";
      });
  },
});

export const { toggleBookmark, toggleFilter } = reposSlice.actions;
export default reposSlice.reducer;
