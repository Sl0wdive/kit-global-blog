"use client";

import { useMemo, useState } from "react";

import { useAppSelector } from "@/store/hooks";

import PostList from "./PostList";
import PostFilters from "./PostFilter";

export default function PostListContainer() {
  const posts = useAppSelector(
    (state) => state.posts.posts
  );

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  const categories = useMemo(() => {
    return [...new Set(posts.map((p) => p.category))];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesSearch =
        post.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        !category ||
        post.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [posts, search, category]);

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