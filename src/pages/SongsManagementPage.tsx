import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import SongsManagementTable from "@/components/songs/SongsManagementTable";
import type { Song } from "@/types/song";

type SongsManagementPageProps = {
  songs: Song[];
  onDeleteSong: (id: number) => void;
};

/**
 * עמוד ניהול השירים.
 * אינו מחזיק State משלו – מקבל את הרשימה ואת פונקציית המחיקה כ-Props
 * מקומפוננטת האב, כדי שעמוד הפרטים ועמוד הניהול ישתמשו באותו מקור מידע.
 */
export default function SongsManagementPage({
  songs,
  onDeleteSong,
}: SongsManagementPageProps) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10">
      {/* כותרת וכפתור הוספה */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">ניהול שירים</h1>
          <p className="text-sm text-muted-foreground">
            כאן ניתן לצפות בכל השירים במערכת, לצפות בפרטים ולמחוק שירים.
          </p>
        </div>

        <Button className="gap-2" disabled title="יימומש בשלב הבא">
          <Plus className="size-4" aria-hidden="true" />
          שיר חדש
        </Button>
      </div>

      {/* מספר הפריטים – מחושב מתוך המערך, לא נשמר ב-State */}
      <p className="text-sm font-medium text-muted-foreground">
        סה״כ שירים ברשימה:{" "}
        <span className="font-bold text-foreground">{songs.length}</span>
      </p>

      {/* טבלה או הודעת רשימה ריקה */}
      {songs.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed bg-card px-6 py-16 text-center">
          <p className="text-lg font-semibold">אין שירים להצגה</p>
          <p className="text-sm text-muted-foreground">
            כל השירים נמחקו מהרשימה. רענון העמוד יחזיר את נתוני הדמה.
          </p>
        </div>
      ) : (
        <SongsManagementTable songs={songs} onDeleteSong={onDeleteSong} />
      )}
    </section>
  );
}
