import { Link } from "react-router";
import { useTitle } from "../useTitle";

export function NotFound() {
  useTitle("Page not found");
  return (
    <div className="container-page flex min-h-[60vh] flex-col justify-center gap-6 py-16">
      <p className="font-mono text-sm text-alien">404</p>
      <h1 className="font-display text-4xl font-bold tracking-tight md:text-6xl">
        This page got pulled into the void.
      </h1>
      <Link to="/" className="w-fit text-accent underline underline-offset-4">
        Back to the home page
      </Link>
    </div>
  );
}
