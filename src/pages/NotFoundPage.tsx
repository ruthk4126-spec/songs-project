import { Link, useLocation } from "react-router-dom";
import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * עמוד "לא נמצא" – מוצג עבור נתיב שלא הוגדר באפליקציה (נתיב *).
 */
export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-muted">
        <SearchX className="size-8 text-muted-foreground" aria-hidden="true" />
      </span>
      <p className="text-sm font-semibold tracking-widest text-muted-foreground">
        404
      </p>
      <h1 className="text-3xl font-bold tracking-tight">העמוד לא נמצא</h1>
      <p className="max-w-md text-muted-foreground">
        הכתובת <code dir="ltr" className="rounded bg-muted px-1.5 py-0.5 text-sm">{pathname}</code>{" "}
        אינה קיימת באתר.
      </p>
      <Button render={<Link to="/" />} className="mt-2">
        חזרה לעמוד הבית
      </Button>
    </section>
  );
}
