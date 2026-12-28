import React from 'react';

// Editorial cover: a designed panel per article instead of a stock or
// mismatched project screenshot.
export default function BlogCover({ post, large = false }) {
  const emerald = post.coverAccent === 'emerald';
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-6 sm:p-7 ${
        emerald ? 'bg-emerald-950 text-white' : 'bg-ink-950 text-white'
      }`}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between gap-4">
        <span className={`text-[10px] font-bold uppercase tracking-[0.22em] ${emerald ? 'text-emerald-300' : 'text-brand-300'}`}>
          FIAUS Tech — Notes
        </span>
        <span className={`h-px flex-1 ${emerald ? 'bg-emerald-400/40' : 'bg-brand-400/40'}`} />
      </div>
      <div>
        <p className={`font-extrabold tracking-tight ${large ? 'text-4xl sm:text-5xl' : 'text-[28px] leading-tight'}`}>
          {post.coverLabel || post.category}
        </p>
        {post.coverSub && (
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-300">{post.coverSub}</p>
        )}
      </div>
    </div>
  );
}
