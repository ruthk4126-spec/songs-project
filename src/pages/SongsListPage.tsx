import SongCard from "@/components/items/SongCard";
import type { Song } from "@/types/song";

type SongsListPageProps = {
  songs: Song[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

/**
 * עמוד "כל השירים" – מציג את כל השירים הקיימים ככרטיסים.
 * כל כרטיס מקשר לעמוד הפרטים של השיר.
 */
export default function SongsListPage({
  songs,
  favoriteIds,
  onToggleFavorite,
}: SongsListPageProps) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12">
      <header className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          כל השירים
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          סה״כ {songs.length} שירים בספרייה — לחצו על כרטיס לצפייה בפרטים המלאים.
        </p>
      </header>

      {songs.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-card px-6 py-16 text-center">
          <p className="text-lg font-semibold">אין שירים להצגה</p>
          <p className="text-sm text-muted-foreground">
            כל השירים נמחקו מהרשימה. רענון העמוד יחזיר את נתוני הדמה.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {songs.map((song) => (
            <SongCard
              key={song.id}
              data={song}
              isFavorite={favoriteIds.includes(song.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}
