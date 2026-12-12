import { PostList } from "../components/PostList";
import { useTitle } from "../useTitle";

export function BlogList() {
  useTitle("Writing");
  return (
    <div className="container-page flex flex-col gap-8 py-16 md:py-24">
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Writing</h1>
      <PostList />
    </div>
  );
}
