import SongCard from "@/components/items/SongCard";
import type { Song } from "@/types/song";

type FeaturedItemsGridProps = {
  songs: Song[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

export default function FeaturedItemsGrid({
  songs,
  favoriteIds,
  onToggleFavorite,
}: FeaturedItemsGridProps) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12">
      {/* כותרת האזור */}
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">השירים המומלצים</h2>
        <p className="max-w-lg text-sm text-muted-foreground sm:text-base">
          מבחר ניגונים נבחרים מתוך הספרייה — לחצו על כרטיס לצפייה בפרטים המלאים.
        </p>
      </div>

      {/* ארבעה כרטיסים ברשת */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {songs.map((song) => (
          <SongCard
            key={song.id}
            data={song}
            isFavorite={favoriteIds.includes(song.id)}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </section>
  );
}
