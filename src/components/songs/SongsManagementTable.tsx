import { Eye, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Song } from "@/types/song";

/**
 * Props של הקומפוננטה.
 * הקומפוננטה מקבלת את הנתונים ואת פונקציית המחיקה – ולא יודעת מאין הם מגיעים.
 */
type SongsManagementTableProps = {
  songs: Song[];
  onDeleteSong: (id: number) => void;
};

export default function SongsManagementTable({
  songs,
  onDeleteSong,
}: SongsManagementTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="px-4 text-right text-xs font-bold uppercase tracking-wide text-muted-foreground">
              שם השיר
            </TableHead>
            <TableHead className="px-4 text-right text-xs font-bold uppercase tracking-wide text-muted-foreground">
              מבצע
            </TableHead>
            <TableHead className="px-4 text-right text-xs font-bold uppercase tracking-wide text-muted-foreground">
              קטגוריה
            </TableHead>
            <TableHead className="px-4 text-right text-xs font-bold uppercase tracking-wide text-muted-foreground">
              תיאור
            </TableHead>
            <TableHead className="px-4 text-center text-xs font-bold uppercase tracking-wide text-muted-foreground">
              פעולות
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {songs.map((song) => (
            <TableRow key={song.id}>
              <TableCell className="px-4 py-3 font-medium text-foreground">
                {song.title}
              </TableCell>
              <TableCell className="px-4 py-3 text-muted-foreground">
                {song.performer}
              </TableCell>
              <TableCell className="px-4 py-3">
                <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                  {song.category}
                </span>
              </TableCell>
              <TableCell className="max-w-xs px-4 py-3 whitespace-normal text-muted-foreground">
                {song.description}
              </TableCell>
              <TableCell className="px-4 py-3">
                <div className="flex items-center justify-center gap-1">
                  {/* צפייה – מנווט לעמוד הפרטים באמצעות המזהה הייחודי */}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`צפייה בפרטי השיר ${song.title}`}
                    title="צפייה בפרטים"
                    render={<Link to={`/songs/${song.id}`} />}
                  >
                    <Eye className="size-4" aria-hidden="true" />
                  </Button>

                  {/* מחיקה */}
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`מחיקת השיר ${song.title}`}
                    title="מחיקה"
                    onClick={() => onDeleteSong(song.id)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
