import { useEffect } from "react";
import { site } from "./data/site";

/** Sets the browser tab title. */
export function useTitle(page?: string) {
  useEffect(() => {
    document.title = page ? `${page} · ${site.name}` : site.name;
  }, [page]);
}
