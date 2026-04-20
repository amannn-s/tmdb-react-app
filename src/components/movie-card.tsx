import { CalendarDays, Star } from "lucide-react"
import { Link } from "react-router"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  formatRating,
  formatReleaseDate,
  getImageUrl,
} from "@/lib/tmdb"
import type { MovieType } from "@/types/movieCardType"

const MovieCard = ({ movie }: { movie: MovieType }) => {
  const posterUrl = getImageUrl(movie.poster_path)

  return (
    <Link to={`/movies/${movie.id}`} className="group block h-full">
      <Card className="h-full border border-white/8 bg-white/80 py-0 shadow-xl shadow-slate-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-950/10 dark:border-white/10 dark:bg-slate-900/80">
        <div className="relative aspect-[2/3] overflow-hidden">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${movie.title} poster`}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-sky-800 p-6 text-center text-sm font-medium text-white/80">
              Poster coming soon
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-linear-to-t from-slate-950 via-slate-950/75 to-transparent px-4 py-4 text-white">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur">
              <Star className="size-3.5 fill-current" />
              {formatRating(movie.vote_average)}
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium backdrop-blur">
              {movie.original_language.toUpperCase()}
            </span>
          </div>
        </div>

        <CardHeader className="gap-2">
          <CardTitle className="line-clamp-2 text-lg font-semibold text-slate-950 dark:text-slate-50">
            {movie.title}
          </CardTitle>
          <CardDescription className="line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {movie.overview || "No overview available yet."}
          </CardDescription>
        </CardHeader>

        <CardContent className="mt-auto flex items-center justify-between pb-6 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="size-4" />
            {formatReleaseDate(movie.release_date)}
          </span>
          <span>{movie.vote_count.toLocaleString()} votes</span>
        </CardContent>
      </Card>
    </Link>
  )
}

export default MovieCard
