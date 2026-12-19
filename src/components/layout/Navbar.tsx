import { Heart } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

/** קישורי הניווט הראשיים – העולם האמיתי של האתר */
const links = [
  { label: "בית", to: "/" },
  { label: "כל השירים", to: "/songs" },
  { label: "ניהול שירים", to: "/songs/manage" },
];

type NavbarProps = {
  favoriteCount: number;
};

export default function Navbar({ favoriteCount }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        {/* לוגו + קישור לבית (Link – ניווט פנימי ללא טעינת דף) */}
        <Link to="/" className="flex items-center gap-2">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground"
            aria-hidden="true"
          >
            ש
          </span>
          <span className="text-lg font-bold tracking-tight">ספריית השירים</span>
        </Link>

        {/* קישורי ניווט עם הדגשת העמוד הפעיל */}
        <ul className="flex flex-wrap items-center gap-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* מונה מועדפים */}
        <div
          className="flex items-center gap-2 rounded-full bg-muted px-3 py-2"
          aria-label={`${favoriteCount} שירים במועדפים`}
        >
          <Heart
            className={cn(
              "h-5 w-5 transition-colors",
              favoriteCount > 0
                ? "fill-rose-400 text-rose-400"
                : "text-muted-foreground",
            )}
            aria-hidden="true"
          />
          <span className="min-w-4 text-center text-sm font-semibold">
            {favoriteCount}
          </span>
        </div>
      </div>
    </nav>
  );
}
