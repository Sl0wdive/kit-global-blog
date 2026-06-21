"use client";

import { useRouter } from "next/navigation";

import PostForm from "@/components/posts/PostForm";
import { createPost } from "@/features/posts/postApi";
import { PostFormData } from "@/schemas/postSchema";

export default function NewPostClient() {
  const router = useRouter();

  const handleCreate = async (
    data: PostFormData
  ) => {
    await createPost(data);

    router.push("/");
  };

  return (
    <PostForm
      onSubmit={handleCreate}
      submitLabel="Create Post"
    />
  );
}