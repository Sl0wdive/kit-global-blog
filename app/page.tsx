import PostListContainer from "@/components/posts/PostListContainer";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <header className="flex items-end justify-between gap-4 border-b border-border pb-7 mb-10">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-dim mb-2">
            Journal
          </p>
          <h1 className="font-serif text-[2.4rem] font-normal leading-none tracking-tight text-ink">
            The Blog
          </h1>
        </div>

        <Link
          href="/posts/new"
          className="text-[12px] uppercase tracking-[.06em] text-accent border border-accent/30 px-5 py-2 rounded-full hover:border-accent transition-colors whitespace-nowrap"
        >
          + New post
        </Link>
      </header>

      <PostListContainer />
    </main>
  );
}
