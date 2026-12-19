import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import type { Song } from "@/types/song";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type SongCardProps = {
  data: Song;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
};

export default function SongCard({ data, isFavorite, onToggleFavorite }: SongCardProps) {
  return (
    <Card className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* תמונה עם שכבת גרדיאנט ושם השיר מעל */}
      <div className="relative h-56 w-full overflow-hidden">
        <img
          src={data.image}
          alt={data.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-center">
          <h3 className="text-xl font-bold text-white drop-shadow">{data.title}</h3>
        </div>

        {/* כפתור מועדפים — עיגול לבן שקוף עם לב בצבע עדין */}
        <button
          type="button"
          onClick={() => onToggleFavorite(data.id)}
          aria-label={isFavorite ? "הסרה מהמועדפים" : "הוספה למועדפים"}
          aria-pressed={isFavorite}
          className="absolute top-3 left-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/85 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          <Heart
            className={`h-5 w-5 transition-colors duration-200 ${
              isFavorite ? "fill-rose-400 text-rose-400" : "text-gray-400"
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* שם המבצע במרכז + תיאור */}
      <CardContent className="flex flex-1 flex-col items-center gap-3 pt-4 text-center">
        <p className="flex h-10 w-full items-center justify-center text-center text-sm leading-tight font-semibold tracking-wide text-muted-foreground">
          <span className="line-clamp-2">{data.performer}</span>
        </p>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {data.description}
        </p>
        <div className="mt-auto flex h-14 w-full flex-nowrap content-center items-center justify-center gap-2 overflow-hidden pt-1">
          <Badge variant="secondary" className="shrink-0">
            {data.category}
          </Badge>
          <Badge variant="outline" className="min-w-0 shrink">
            <span className="truncate">{data.performer}</span>
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="mt-auto h-16 items-center justify-center pt-2 pb-5">
        <Button
          render={<Link to={`/songs/${data.id}`} />}
          className="w-full max-w-[220px] rounded-full"
        >
          לצפייה בפרטים
        </Button>
      </CardFooter>
    </Card>
  );
}