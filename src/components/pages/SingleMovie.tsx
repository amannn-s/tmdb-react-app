import { useEffect, useState } from "react"
import {
  ArrowLeft,
  BadgeInfo,
  CalendarDays,
  Clock3,
  ExternalLink,
  Film,
  Languages,
  Landmark,
  MapPin,
  Mic2,
  Star,
  Ticket,
  TrendingUp,
} from "lucide-react"
import { Link, useParams } from "react-router"

import { Button } from "@/components/ui/button"
import {
  fetchMovieDetails,
  formatCompactNumber,
  formatCurrency,
  formatRating,
  formatReleaseDate,
  formatRuntime,
  getImageUrl,
} from "@/lib/tmdb"
import type { MovieDetailsType } from "@/types/movieCardType"

const SingleMovie = () => {
  const { movieId } = useParams()
  const resolvedMovieId = movieId ?? null

  const [movieData, setMovieData] = useState<MovieDetailsType | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!resolvedMovieId) {
      setError("This movie link is incomplete.")
      setLoading(false)
      return undefined
    }

    const movieIdValue = resolvedMovieId

    const controller = new AbortController()

    async function loadMovieDetails() {
      setLoading(true)
      setError(null)

      try {
        const result = await fetchMovieDetails(movieIdValue, controller.signal)
        setMovieData(result)
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Movie details could not be loaded."
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadMovieDetails()

    return () => {
      controller.abort()
    }
  }, [resolvedMovieId])

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl animate-pulse space-y-6">
          <div className="h-10 w-40 rounded-full bg-white/10" />
          <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
            <div className="aspect-[2/3] rounded-[2rem] bg-white/10" />
            <div className="space-y-5">
              <div className="h-6 w-28 rounded-full bg-white/10" />
              <div className="h-14 w-3/4 rounded-2xl bg-white/10" />
              <div className="h-5 w-full rounded-full bg-white/10" />
              <div className="h-5 w-5/6 rounded-full bg-white/10" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-24 rounded-[1.5rem] bg-white/10" />
                <div className="h-24 rounded-[1.5rem] bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      </main>
    )
  }

  if (error || !movieData) {
    return (
      <main className="min-h-screen bg-slate-950 px-4 py-10 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-5 rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <Button asChild variant="outline" className="rounded-full border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white">
            <Link to="/">
              <ArrowLeft />
              Back to home
            </Link>
          </Button>
          <div>
            <p className="text-sm font-medium tracking-[0.24em] uppercase text-sky-300">
              Movie details
            </p>
            <h1 className="mt-3 text-3xl font-semibold">We couldn’t load that title</h1>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              {error ?? "The movie may have been removed or the request failed."}
            </p>
          </div>
        </div>
      </main>
    )
  }

  const posterUrl = getImageUrl(movieData.poster_path, "w500")
  const backdropUrl = getImageUrl(movieData.backdrop_path, "original")
  const spokenLanguages = movieData.spoken_languages
    .map((language) => language.english_name || language.name)
    .filter(Boolean)
  const productionCompanies = movieData.production_companies.map(
    (company) => company.name
  )
  const productionCountries = movieData.production_countries.map(
    (country) => country.name
  )

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          {backdropUrl ? (
            <img
              src={backdropUrl}
              alt=""
              className="h-full w-full object-cover opacity-30"
            />
          ) : null}
          <div className="absolute inset-0 bg-linear-to-b from-slate-950/55 via-slate-950/88 to-slate-950" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <Button
            asChild
            variant="outline"
            className="rounded-full border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          >
            <Link to="/">
              <ArrowLeft />
              Back to home
            </Link>
          </Button>

          <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr] lg:items-start">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl shadow-black/30">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={`${movieData.title} poster`}
                  className="aspect-[2/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center bg-white/8 p-6 text-center text-sm text-slate-300">
                  Poster unavailable
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-sm text-sky-200">
                  <span className="rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1">
                    {movieData.status}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    <Star className="size-4 fill-current" />
                    {formatRating(movieData.vote_average)}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                    {movieData.vote_count.toLocaleString()} votes
                  </span>
                </div>

                <div>
                  <p className="text-sm font-medium tracking-[0.24em] uppercase text-sky-300">
                    Movie details
                  </p>
                  <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
                    {movieData.title}
                  </h1>
                  {movieData.tagline ? (
                    <p className="mt-3 text-lg text-sky-100/80">
                      {movieData.tagline}
                    </p>
                  ) : null}
                </div>

                <p className="max-w-3xl text-base leading-8 text-slate-200/90">
                  {movieData.overview || "No synopsis is available for this title yet."}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="mb-3 inline-flex items-center gap-2 text-sm text-sky-200">
                    <CalendarDays className="size-4" />
                    Released
                  </div>
                  <p className="text-lg font-semibold">
                    {formatReleaseDate(movieData.release_date)}
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="mb-3 inline-flex items-center gap-2 text-sm text-sky-200">
                    <Clock3 className="size-4" />
                    Runtime
                  </div>
                  <p className="text-lg font-semibold">
                    {formatRuntime(movieData.runtime)}
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="mb-3 inline-flex items-center gap-2 text-sm text-sky-200">
                    <Languages className="size-4" />
                    Original language
                  </div>
                  <p className="text-lg font-semibold uppercase">
                    {movieData.original_language}
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="mb-3 inline-flex items-center gap-2 text-sm text-sky-200">
                    <Ticket className="size-4" />
                    Genres
                  </div>
                  <p className="text-lg font-semibold">
                    {movieData.genres.length || 0}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {movieData.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-slate-100"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <div className="mb-4 inline-flex items-center gap-2 text-sm font-medium tracking-[0.18em] uppercase text-sky-200">
                    <BadgeInfo className="size-4" />
                    Extended details
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="mb-1 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Original title
                      </p>
                      <p className="text-base font-medium text-slate-100">
                        {movieData.original_title}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Popularity
                      </p>
                      <p className="inline-flex items-center gap-2 text-base font-medium text-slate-100">
                        <TrendingUp className="size-4 text-sky-300" />
                        {formatCompactNumber(movieData.popularity)}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Budget
                      </p>
                      <p className="inline-flex items-center gap-2 text-base font-medium text-slate-100">
                        <Landmark className="size-4 text-sky-300" />
                        {formatCurrency(movieData.budget)}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Revenue
                      </p>
                      <p className="inline-flex items-center gap-2 text-base font-medium text-slate-100">
                        <Landmark className="size-4 text-sky-300" />
                        {formatCurrency(movieData.revenue)}
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Spoken languages
                      </p>
                      <p className="inline-flex items-start gap-2 text-base font-medium text-slate-100">
                        <Mic2 className="mt-0.5 size-4 shrink-0 text-sky-300" />
                        <span>{spokenLanguages.join(", ") || "Not listed"}</span>
                      </p>
                    </div>
                    <div>
                      <p className="mb-1 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Audience note
                      </p>
                      <p className="text-base font-medium text-slate-100">
                        {movieData.adult ? "Adult audience title" : "General audience title"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                  <div className="mb-4 inline-flex items-center gap-2 text-sm font-medium tracking-[0.18em] uppercase text-sky-200">
                    <Film className="size-4" />
                    Production
                  </div>

                  <div className="space-y-5">
                    <div>
                      <p className="mb-2 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Companies
                      </p>
                      <p className="text-base leading-7 text-slate-100">
                        {productionCompanies.join(", ") || "Not listed"}
                      </p>
                    </div>
                    <div>
                      <p className="mb-2 text-xs tracking-[0.2em] uppercase text-slate-400">
                        Countries
                      </p>
                      <p className="inline-flex items-start gap-2 text-base leading-7 text-slate-100">
                        <MapPin className="mt-1 size-4 shrink-0 text-sky-300" />
                        <span>{productionCountries.join(", ") || "Not listed"}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {movieData.homepage ? (
                <div>
                  <Button asChild className="rounded-full">
                    <a
                      href={movieData.homepage}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit official site
                      <ExternalLink />
                    </a>
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default SingleMovie
