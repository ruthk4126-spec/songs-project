import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

type LayoutProps = {
  favoriteCount: number;
};

/**
 * ה-Layout המשותף לכל העמודים.
 * מכיל את הכותרת, התפריט, אזור התוכן (Outlet) ואת ה-Footer.
 * האלמנטים המשותפים מוגדרים פעם אחת בלבד – לא בכל עמוד בנפרד.
 */
export default function Layout({ favoriteCount }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar favoriteCount={favoriteCount} />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
