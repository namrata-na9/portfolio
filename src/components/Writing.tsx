import { Link } from "react-router";
import { PostList } from "./PostList";
import { Section } from "./Section";

export function Writing() {
  return (
    <Section id="writing" title="Writing">
      <PostList />
      <Link to="/blog" className="w-fit text-accent underline underline-offset-4">
        All posts
      </Link>
    </Section>
  );
}
