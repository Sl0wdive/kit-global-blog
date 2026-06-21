import Link from "next/link";
import { getPostById } from "@/features/posts/postApi";
import EditPostClient from "@/components/posts/EditPostClient";
import { Post } from "@/types/post";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPostById(id) as Post;

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">

      <Link
        href={`/posts/${id}`}
        className="inline-flex items-center gap-1.5 font-mono text-[12px] tracking-wide text-ink-dim hover:text-accent transition-colors mb-10"
      >
        ← Back to post
      </Link>

      <div className="border-b border-border pb-6 mb-8">
        <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-dim mb-2">
          Editing
        </p>
        <h1 className="font-serif text-[2rem] font-normal tracking-tight text-ink">
          {post.title}
        </h1>
      </div>

      <EditPostClient post={post} />

    </main>
  );
}