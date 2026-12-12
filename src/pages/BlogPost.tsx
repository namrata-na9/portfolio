import { Link, useParams } from "react-router";
import { posts } from "../data/posts";
import { useTitle } from "../useTitle";
import { NotFound } from "./NotFound";

export function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  useTitle(post?.title ?? "Page not found");

  if (!post) return <NotFound />;

  return (
    <article className="container-page flex flex-col gap-6 py-16 md:py-24">
      <Link to="/blog" className="w-fit font-mono text-sm text-muted hover:text-accent">
        ← All posts
      </Link>
      <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight md:text-5xl">{post.title}</h1>
      <p className="max-w-2xl text-lg text-muted">{post.summary}</p>
      <p className="max-w-2xl">This post isn't written yet.</p>
    </article>
  );
}
