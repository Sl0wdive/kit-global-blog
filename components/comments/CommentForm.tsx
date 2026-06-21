"use client";

import { useState } from "react";
import { createComment } from "@/features/posts/postApi";

export default function CommentForm({ postId }: { postId: string }) {
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = async () => {
    if (!text || !author) return;
    await createComment(postId, author, text);
    setText("");
    setAuthor("");
    window.location.reload();
  };

  const fieldClass =
    "w-full bg-surface-raised border border-border text-ink text-[.95rem] px-3.5 py-2.5 rounded-md outline-none placeholder:text-[#3A3A3A] focus:border-[#4A4A4A] transition-colors";

  const labelClass =
    "block font-mono text-[11px] uppercase tracking-[.08em] text-ink-dim mb-2";

  return (
    <div className="border-t border-border pt-8 mt-8 space-y-5">

      <p className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-dim">
        Leave a comment
      </p>

      <div>
        <label htmlFor="comment-author" className={labelClass}>Name</label>
        <input
          id="comment-author"
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Anonymous"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="comment-text" className={labelClass}>Comment</label>
        <textarea
          id="comment-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add to the conversation…"
          className={`${fieldClass} min-h-24 leading-relaxed resize-y`}
        />
      </div>

      <button
        onClick={handleSubmit}
        className="font-mono text-[13px] tracking-wide text-accent border border-accent/40 px-6 py-2 rounded-full hover:border-accent transition-colors"
      >
        Post comment
      </button>

    </div>
  );
}