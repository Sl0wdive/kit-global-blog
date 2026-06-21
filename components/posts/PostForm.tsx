"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postSchema, PostFormData } from "@/schemas/postSchema";

interface PostFormProps {
  initialValues?: PostFormData;
  onSubmit: (data: PostFormData) => Promise<void>;
  submitLabel: string;
}

export default function PostForm({
  initialValues,
  onSubmit,
  submitLabel,
}: PostFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: initialValues,
  });

  const fieldClass =
    "w-full bg-surface-raised border border-border text-ink text-[.95rem] px-3.5 py-2.5 rounded-md outline-none placeholder:text-[#3A3A3A] focus:border-[#4A4A4A] transition-colors";

  const errorClass =
    "font-mono text-[11px] text-[#A05050] mt-1.5 tracking-wide";

  const labelClass =
    "block font-mono text-[11px] uppercase tracking-[.08em] text-ink-dim mb-2";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      <div>
        <label htmlFor="title" className={labelClass}>Title</label>
        <input
          id="title"
          placeholder="What's this post about?"
          {...register("title")}
          className={fieldClass}
        />
        {errors.title && (
          <p className={errorClass}>{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="content" className={labelClass}>Content</label>
        <textarea
          id="content"
          placeholder="Write something worth reading…"
          {...register("content")}
          className={`${fieldClass} min-h-40 leading-relaxed resize-y`}
        />
        {errors.content && (
          <p className={errorClass}>{errors.content.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="category" className={labelClass}>Category</label>
        <input
          id="category"
          placeholder="e.g. Technology, Design, Process"
          {...register("category")}
          className={fieldClass}
        />
        {errors.category && (
          <p className={errorClass}>{errors.category.message}</p>
        )}
      </div>

      <div className="border-t border-border pt-6 flex items-center gap-6">
        <button
          type="submit"
          className="font-mono text-[13px] tracking-wide text-accent border border-accent/40 px-6 py-2 rounded-full hover:border-accent transition-colors"
        >
          {submitLabel}
        </button>
      </div>

    </form>
  );
}