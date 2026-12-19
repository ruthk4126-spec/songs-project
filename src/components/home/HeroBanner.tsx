import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-bg.svg";

type HeroBannerProps = {
  onShowSongs: () => void;
};

export default function HeroBanner({ onShowSongs }: HeroBannerProps) {
  return (
    <section className="relative w-full overflow-hidden">
      <img
        src={heroImage}
        alt="רקע של ספריית ניגונים"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* גרדיאנט עדין שמחשיך בעיקר בצד הטקסט (ימין ב-RTL) */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#0f0c1a]/75 via-[#18122b]/25 to-transparent" />

      <div className="relative mx-auto flex min-h-[460px] max-w-6xl flex-col items-start justify-center gap-6 px-6 py-20 text-right sm:min-h-[520px]">
        {/* תגית זכוכית */}
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white shadow-sm backdrop-blur-md">
          <Sparkles className="h-4 w-4 text-amber-300" aria-hidden="true" />
          ספריית ניגונים
        </span>

        <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl">
          כל הניגונים והשירים
          <span className="block bg-gradient-to-l from-amber-300 via-amber-200 to-purple-300 bg-clip-text text-transparent">
            במקום אחד
          </span>
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
          כאן תמצאו שירים וניגונים עם מילות השיר, שם המבצע והקטגוריה —
          מרוכזים, מסודרים ונגישים לכל מי שאוהב לשיר.
        </p>

        <Button
          size="lg"
          onClick={onShowSongs}
          className="mt-3 rounded-full bg-gradient-to-l from-amber-400 to-amber-500 px-9 text-base font-semibold text-[#1a1429] shadow-lg shadow-amber-500/25 transition-all hover:from-amber-300 hover:to-amber-400 hover:shadow-amber-400/40 hover:-translate-y-0.5"
        >
          לכל השירים
        </Button>
      </div>
    </section>
  );
}
