import Link from "next/link";
import { Post } from "@/types/post";

interface Props {
  posts: Post[];
}

export default function PostList({ posts }: Props) {
  if (!posts.length) {
    return (
      <p className="font-mono text-[12px] tracking-wide text-ink-dim py-12">
        No posts found.
      </p>
    );
  }

  return (
    <div>
      {posts.map((post) => (
        <Link
          key={post.id}
          href={`/posts/${post.id}`}
          className="grid grid-cols-[1fr_auto] items-start gap-4 py-5 border-b border-border-subtle hover:opacity-70 transition-opacity"
        >
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.1em] text-accent mb-1.5">
              {post.category}
            </p>
            <h2 className="font-serif text-[1.2rem] font-normal text-ink leading-snug">
              {post.title}
            </h2>
          </div>
          <span className="font-mono text-[11px] text-ink-dim pt-1 whitespace-nowrap">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        </Link>
      ))}
    </div>
  );
}