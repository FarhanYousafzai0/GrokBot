import { posts } from "@/data/posts";
import { BlogPostCard } from "./BlogPostCard";
import { RedEnding } from "./RedEnding";

export function Writing() {
  const noteCount = posts.length;

  return (
    <section id="writing" className="relative scroll-mt-28 bg-ink px-5 py-[clamp(4.5rem,9vw,8rem)] text-paper sm:px-6">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-[0.35]" />
      <div className="relative container mx-auto max-w-6xl">
        <div className="reveal mb-12 text-center md:mb-14">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
            Blog · {noteCount} notes
          </p>
          <h2 className="font-display text-[clamp(2.35rem,4.8vw,3.6rem)] font-medium leading-[1.02] tracking-tight">
            <RedEnding text="Before you hand the work over." />
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-paper/65">
            Jev, Grok Bot, and Muse are the names in every build conversation this month. These notes explain what
            each one is, who it is for, and where software you own still has to exist.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 overflow-visible sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:px-1 lg:py-4">
          {posts.map((post, index) => (
            <BlogPostCard
              key={post.slug}
              post={post}
              revealDelay={(index % 3) * 70}
              priority={index < 3}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
