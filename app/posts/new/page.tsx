import Link from "next/link";
import NewPostClient from "./NewPostClient";

export default function NewPostPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-12">

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 font-mono text-[12px] tracking-wide text-ink-dim hover:text-accent transition-colors mb-10"
      >
        ← All posts
      </Link>

      <div className="border-b border-border pb-6 mb-8">
        <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-dim mb-2">
          New entry
        </p>
        <h1 className="font-serif text-[2rem] font-normal tracking-tight text-ink">
          Create post
        </h1>
      </div>

      <NewPostClient />
    </main>
  );
}