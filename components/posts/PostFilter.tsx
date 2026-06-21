"use client";

interface PostFiltersProps {
  search: string;
  category: string;
  sort: string;
  categories: string[];
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

export default function PostFilters({
  search,
  category,
  sort,
  categories,
  onSearchChange,
  onCategoryChange,
  onSortChange,
}: PostFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 mb-8">

      <div className="relative flex-1 min-w-40">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-dim text-[14px] pointer-events-none">
          ⌕
        </span>
        <input
          type="text"
          placeholder="Search posts…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-surface-raised border border-border text-ink text-[13px] pl-8 pr-3 py-1.5 rounded-md outline-none placeholder:text-[#4A4A4A] focus:border-[#4A4A4A] transition-colors"
        />
      </div>

      <div className="flex gap-1.5 flex-wrap">
        <button
          onClick={() => onCategoryChange("")}
          className={`text-[12px] px-3.5 py-1.5 rounded-full border transition-colors ${
            category === ""
              ? "border-accent text-accent"
              : "border-border text-ink-dim hover:border-[#4A4A4A] hover:text-ink-muted"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`text-[12px] px-3.5 py-1.5 rounded-full border transition-colors ${
              category === cat
                ? "border-accent text-accent"
                : "border-border text-ink-dim hover:border-[#4A4A4A] hover:text-ink-muted"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <span className="font-mono text-[11px] text-ink-dim tracking-wide">
          Sort
        </span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="bg-surface-raised border border-border text-ink-subtle font-mono text-[12px] px-2.5 py-1.5 rounded-md outline-none cursor-pointer"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

    </div>
  );
}