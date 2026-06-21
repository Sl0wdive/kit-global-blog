"use client";

import React from "react";
import { deletePost } from "@/features/posts/postApi";
import { useRouter } from "next/navigation";

export default function DeletePostButton({ id }: { id: string }) {
  const [loading, setLoading] = React.useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    setLoading(true);
    const ok = window.confirm("Are you sure you want to delete this post?");

    if (!ok) {
      setLoading(false);
      return;
    }

    try {
      await deletePost(id);
      router.push("/");
    } catch (error) {
      console.error(error);
      alert("Failed to delete post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="inline-flex 
      items-center gap-1.5 
      text-[13px] text-[#A05050] 
      border 
      border-[#3A2A2A] 
      px-4 py-1.5 
      rounded-md 
      hover:border-[#A05050] 
      transition-colors
    "
    >
      {loading ? "Deleting..." : "Delete post"}
    </button>
  );
}
