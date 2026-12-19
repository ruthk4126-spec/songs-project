import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import HomePage from "@/pages/HomePage";
import SongsListPage from "@/pages/SongsListPage";
import SongDetailsPage from "@/pages/SongDetailsPage";
import SongsManagementPage from "@/pages/SongsManagementPage";
import NotFoundPage from "@/pages/NotFoundPage";
import { songsMockData } from "@/Data/songsMockData";
import type { Song } from "@/types/song";

/**
 * קומפוננטת האב של המערכת.
 * מחזיקה את מקור המידע היחיד (Single Source of Truth):
 *  - `songs`      – רשימת השירים, מאותחלת מנתוני הדמה.
 *  - `favoriteIds` – השירים המועדפים.
 * הנתונים והפונקציות מועברים לעמודים כ-Props, כך שמחיקת שיר
 * בעמוד הניהול משפיעה גם על עמוד הפרטים ועל הרשימה – באותה הרצה.
 */
export default function App() {
  const [songs, setSongs] = useState<Song[]>(songsMockData);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);

  const handleDeleteSong = (id: number) => {
    setSongs((prevSongs) => prevSongs.filter((song) => song.id !== id));
    // שיר שנמחק לא יישאר במועדפים
    setFavoriteIds((prev) => prev.filter((favId) => favId !== id));
  };

  const toggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
  };

  return (
    <Routes>
      {/* ה-Layout המשותף עוטף את כל העמודים */}
      <Route element={<Layout favoriteCount={favoriteIds.length} />}>
        <Route
          index
          element={
            <HomePage
              songs={songs}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />

        <Route path="songs">
          <Route
            index
            element={
              <SongsListPage
                songs={songs}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="manage" element={
            <SongsManagementPage songs={songs} onDeleteSong={handleDeleteSong} />
          } />
          {/* נתיב דינמי – קומפוננטה אחת לכל השירים */}
          <Route path=":id" element={<SongDetailsPage songs={songs} />} />
        </Route>

        {/* נתיב לא מוכר */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
