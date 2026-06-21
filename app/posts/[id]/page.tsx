import Link from "next/link";
import { getComments, getPostById } from "@/features/posts/postApi";
import { Post } from "@/types/post";
import { Comment } from "@/types/comment";
import CommentForm from "@/components/comments/CommentForm";
import DeletePostButton from "@/components/posts/DeletePostButton";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;
  const post = (await getPostById(id)) as Post;
  const comments = (await getComments(id)) as Comment[];

  return (
    <main className="max-w-2xl mx-auto px-6 py-10 bg-[#0F0F0F] min-h-screen text-[#F0EBE1]">

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[13px] tracking-wide text-[#6B6B6B] hover:text-[#A3B899] transition-colors mb-10"
      >
        ← All posts
      </Link>

      <div className="mb-4">
        <span className="text-[11px] uppercase tracking-widest text-[#A3B899] border border-[#A3B899]/25 px-3 py-1 rounded-full">
          {post.category}
        </span>
      </div>

      <h1 className="font-serif text-[2rem] font-normal leading-snug tracking-tight text-[#F0EBE1] mb-7">
        {post.title}
      </h1>

      <div className="border-l-2 border-[#2A2A2A] pl-5 text-[#C8C3BB] text-base leading-[1.78] mb-8">
        <p>{post.content}</p>
      </div>

      <p className="font-mono text-[12px] text-[#6B6B6B] tracking-wide mb-8">
        Published — {new Date(post.createdAt).toLocaleString()}
      </p>

      <div className="flex items-center gap-2.5">
        <Link
          href={`/posts/edit/${id}`}
          className="inline-flex items-center gap-1.5 text-[13px] text-[#F0EBE1] border border-[#2A2A2A] px-4 py-1.5 rounded-md hover:border-[#5A5A5A] transition-colors"
        >
          Edit post
        </Link>
        <DeletePostButton id={id} />
      </div>

      <div className="border-t border-[#2A2A2A] my-10" />

      <section>
        <p className="text-[11px] uppercase tracking-[.12em] text-[#6B6B6B] mb-5">
          {comments.length} {comments.length === 1 ? "comment" : "comments"}
        </p>

        {comments.map((comment) => (
          <div
            key={comment.id}
            className="py-4 border-b border-[#1E1E1E] first:border-t first:border-[#1E1E1E]"
          >
            <div className="flex justify-between items-baseline mb-1.5">
              <strong className="text-[13px] font-medium text-[#D0CCC6]">
                {comment.author}
              </strong>
              <span className="font-mono text-[11px] text-[#6B6B6B]">
                {new Date(comment.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-[.925rem] text-[#9A948E] leading-relaxed">
              {comment.text}
            </p>
          </div>
        ))}
      </section>

      <div className="mt-8">
        <CommentForm postId={id} />
      </div>
    </main>
  );
}