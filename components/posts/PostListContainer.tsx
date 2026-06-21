"use client";

import { useEffect, useMemo, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchPosts } from "@/store/posts/postSlice";

import PostList from "./PostList";
import PostFilters from "./PostFilter";

export default function PostListContainer() {
  const dispatch = useAppDispatch();
  const posts = useAppSelector((state) => state.posts.posts);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const categories = useMemo(
    () => [...new Set(posts.map((p) => p.category))],
    [posts],
  );

  const filteredPosts = useMemo(() => {
    const filtered = posts.filter((post) => {
      const matchesSearch = post.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory = !category || post.category === category;

      return matchesSearch && matchesCategory;
    });

    return filtered.sort((a, b) => {
      const aDate = new Date(a.createdAt).getTime();
      const bDate = new Date(b.createdAt).getTime();

      if (sort === "oldest") {
        return aDate - bDate;
      }

      return bDate - aDate;
    });
  }, [posts, search, category, sort]);

  return (
    <>
      <PostFilters
        search={search}
        category={category}
        categories={categories}
        sort={sort}
        onSearchChange={setSearch}
        onCategoryChange={setCategory}
        onSortChange={setSort}
      />

      <PostList posts={filteredPosts} />
    </>
  );
}
