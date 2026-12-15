import { Link } from "react-router";
import { site } from "../data/site";
import { ThemeSwitcher } from "./ThemeSwitcher";

const LINKS = [
  { to: "/#about", label: "About" },
  // { to: "/#libraries", label: "Libraries" },
  // { to: "/#lab", label: "Lab" },
  { to: "/#work", label: "Work" },
  // { to: "/blog", label: "Writing" },
  { to: "/#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="border-b border-line">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <Link to="/" className="py-2 font-display text-lg font-bold">
          {site.name}
          <span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-5 text-sm text-muted">
          {LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className="py-3 hover:text-fg">
              {label}
            </Link>
          ))}
        </nav>
        <ThemeSwitcher />
      </div>
    </header>
  );
}
