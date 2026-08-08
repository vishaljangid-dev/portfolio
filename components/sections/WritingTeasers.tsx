import { getRecentPosts } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PostTeaser } from "@/components/ui/PostTeaser";
import { Reveal } from "@/components/ui/Reveal";

export function WritingTeasers() {
  const posts = getRecentPosts(2);

  return (
    <section className="mx-auto max-w-[88rem] px-5 md:px-10 lg:px-14 xl:px-20">
      <SectionHeading
        index="04"
        label="Writing — From the Archive"
        headline="Notes from the build."
        link={{ label: "All writing", href: "/writing" }}
      />
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {posts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.05}>
            <PostTeaser post={post} plain />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
