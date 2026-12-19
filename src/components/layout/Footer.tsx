export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full border-t bg-muted/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:text-right">
        {/* שם האתר */}
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-xs font-bold text-primary-foreground">
            ש
          </span>
          <span className="text-base font-semibold">ספריית השירים</span>
        </div>

        {/* זכויות יוצרים */}
        <p className="text-sm text-muted-foreground">
          © {year} ספריית השירים · כל הזכויות שמורות
        </p>
      </div>
    </footer>
  );
}