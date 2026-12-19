import { Link, useParams } from "react-router-dom";
import { ArrowRight, Calendar, Music2, Timer, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Song } from "@/types/song";

type SongDetailsPageProps = {
  songs: Song[];
};

/**
 * עמוד פרטי שיר – קומפוננטה אחת עבור כל הפריטים (נתיב דינמי /songs/:id).
 * קורא את המזהה מה-URL, מאתר את השיר במערך ומציג את כל המידע.
 * אם המזהה אינו קיים – מוצג מצב "שיר לא נמצא" במקום קריסה.
 */
export default function SongDetailsPage({ songs }: SongDetailsPageProps) {
  const { id } = useParams<{ id: string }>();
  const song = songs.find((item) => String(item.id) === id);

  if (!song) {
    return (
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-muted">
          <Music2 className="size-8 text-muted-foreground" aria-hidden="true" />
        </span>
        <h1 className="text-2xl font-bold">השיר לא נמצא</h1>
        <p className="text-muted-foreground">
          ייתכן שהשיר נמחק או שהמזהה בכתובת אינו תקין.
        </p>
        <Button render={<Link to="/songs" />} className="mt-2 gap-2">
          חזרה לרשימת השירים
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10">
      {/* קישור חזרה לרשימה */}
      <Button
        variant="ghost"
        render={<Link to="/songs" />}
        className="w-fit gap-1.5 text-muted-foreground"
      >
        <ArrowRight className="size-4" aria-hidden="true" />
        חזרה לרשימת השירים
      </Button>

      <Card className="overflow-hidden">
        <div className="grid md:grid-cols-[320px_1fr]">
          {/* תמונה */}
          <div className="relative h-64 md:h-full">
            <img
              src={song.image}
              alt={song.title}
              className="h-full w-full object-cover"
            />
          </div>

          {/* פרטים */}
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{song.category}</Badge>
              <Badge variant="outline" className="gap-1">
                <Calendar className="size-3" aria-hidden="true" />
                {song.year}
              </Badge>
              <Badge variant="outline" className="gap-1">
                <Timer className="size-3" aria-hidden="true" />
                {song.duration}
              </Badge>
            </div>

            <h1 className="text-3xl font-bold tracking-tight">{song.title}</h1>

            <p className="flex items-center gap-2 text-base font-medium text-muted-foreground">
              <User className="size-4" aria-hidden="true" />
              {song.performer}
            </p>

            <p className="leading-relaxed text-foreground/80">
              {song.description}
            </p>

            {/* מקורות הלחן */}
            <div>
              <h2 className="mb-1.5 text-sm font-semibold text-muted-foreground">
                פרטי הלחן
              </h2>
              <ul className="flex flex-wrap gap-2">
                {song.composers.map((composer) => (
                  <li key={composer}>
                    <Badge variant="outline">{composer}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </div>
      </Card>

      {/* מילות השיר */}
      <Card>
        <CardContent className="py-6">
          <h2 className="mb-3 text-lg font-semibold">מילות השיר</h2>
          <div className="space-y-1 text-center text-lg leading-loose">
            {song.lyrics.map((line, index) => (
              <p key={`${line}-${index}`}>{line}</p>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
