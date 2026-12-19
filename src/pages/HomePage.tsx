import { useNavigate } from "react-router-dom";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedItemsGrid from "@/components/home/FeaturedItemsGrid";
import type { Song } from "@/types/song";

type HomePageProps = {
  songs: Song[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
};

/**
 * עמוד הבית – באנר, השירים המומלצים وكרטיסים.
 * הצגת השירים המומלצים מתבצעת מתוך אותו מקור מידע שמגיע כ-Props.
 */
export default function HomePage({
  songs,
  favoriteIds,
  onToggleFavorite,
}: HomePageProps) {
  const navigate = useNavigate();

  // "לכל השירים" מנווט לעמוד הרשימה (ניווט פנימי)
  const handleShowSongs = () => navigate("/songs");

  return (
    <>
      <HeroBanner onShowSongs={handleShowSongs} />

      <FeaturedItemsGrid
        songs={songs.slice(0, 4)}
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </>
  );
}
