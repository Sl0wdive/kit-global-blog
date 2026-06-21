"use client";

import { useRouter } from "next/navigation";

import PostForm from "./PostForm";

import { updatePost } from "@/features/posts/postApi";
import { PostFormData } from "@/schemas/postSchema";
import { Post } from "@/types/post";

export default function EditPostClient({
  post,
}: {
  post: Post;
}) {
  const router = useRouter();

  const handleUpdate = async (
    data: PostFormData
  ) => {
    await updatePost(post.id, data);

    router.push(`/posts/${post.id}`);
  };

  return (
    <PostForm
      initialValues={{
        title: post.title,
        content: post.content,
        category: post.category,
      }}
      onSubmit={handleUpdate}
      submitLabel="Save Changes"
    />
  );
}