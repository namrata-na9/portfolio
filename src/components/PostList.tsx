import { Link } from "react-router";
import { posts } from "../data/posts";

export function PostList() {
  return (
    <ul className="border-t border-line">
      {posts.map(({ slug, title, summary }) => (
        <li key={slug} className="border-b border-line">
          <Link to={`/blog/${slug}`} className="group flex items-center justify-between gap-6 py-6">
            <span className="flex flex-col gap-1">
              <span className="font-display text-xl font-medium group-hover:text-accent">{title}</span>
              <span className="text-muted">{summary}</span>
            </span>
            <span className="shrink-0 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
              planned
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
