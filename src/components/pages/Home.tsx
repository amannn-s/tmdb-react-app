import { useEffect, useMemo, useState } from "react"
import {
  Clapperboard,
  Flame,
  Search,
  Sparkles,
  Telescope,
  TrendingUp,
} from "lucide-react"

import LoadingCard from "@/components/loading-card"
import MovieCard from "@/components/movie-card"
import SearchForm from "@/components/search-form"
import { Button } from "@/components/ui/button"
import { useGlobalContext } from "@/context/globalContext"
import { useFetch } from "@/hooks/useFetch"
import { fetchTrendingMovies } from "@/lib/tmdb"
import type { MovieType } from "@/types/movieCardType"

const skeletonItems = Array.from({ length: 6 }, (_, index) => index)

const Home = () => {
  const { searchQuery } = useGlobalContext()
  const trimmedQuery = searchQuery.trim()
  const hasSearchQuery = trimmedQuery.length > 0

  const {
    data: searchResults,
    loading: searchLoading,
    error: searchError,
  } = useFetch(trimmedQuery)

  const [trendingMovies, setTrendingMovies] = useState<MovieType[]>([])
  const [timeFrame, setTimeFrame] = useState<"day" | "week">("week")
  const [trendingLoading, setTrendingLoading] = useState(true)
  const [trendingError, setTrendingError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadTrendingMovies() {
      setTrendingLoading(true)
      setTrendingError(null)

      try {
        const results = await fetchTrendingMovies(timeFrame, controller.signal)
        setTrendingMovies(results)
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setTrendingError(
          error instanceof Error
            ? error.message
            : "Trending movies are unavailable right now."
        )
      } finally {
        if (!controller.signal.aborted) {
          setTrendingLoading(false)
        }
      }
    }

    loadTrendingMovies()

    return () => {
      controller.abort()
    }
  }, [timeFrame])

  const featuredMovies = useMemo(
    () => trendingMovies.slice(0, 5),
    [trendingMovies]
  )

  const searchSummary = useMemo(() => {
    if (!hasSearchQuery) {
      return "Start typing to search across the TMDB movie catalogue."
    }

    if (searchLoading) {
      return `Searching for “${trimmedQuery}”…`
    }

    if (searchError) {
      return searchError
    }

    if (searchResults.length === 0) {
      return `No movies matched “${trimmedQuery}”. Try a broader title or a different spelling.`
    }

    return `${searchResults.length} result${searchResults.length === 1 ? "" : "s"} for “${trimmedQuery}”.`
  }, [hasSearchQuery, searchError, searchLoading, searchResults.length, trimmedQuery])

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.18),_transparent_35%),linear-gradient(180deg,_#020617_0%,_#0f172a_45%,_#f8fafc_45%,_#f8fafc_100%)] text-slate-950 dark:bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.2),_transparent_28%),linear-gradient(180deg,_#020617_0%,_#0f172a_48%,_#020617_100%)] dark:text-slate-50">
      <section className="relative overflow-hidden">
        <div className="mx-auto flex min-h-[560px] max-w-7xl flex-col justify-between gap-10 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-md">
              <Clapperboard className="size-4" />
              MovieScope
            </div>
            <div className="hidden rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-sky-100/90 backdrop-blur-md md:block">
              Curated with TMDB data
            </div>
          </div>

          <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-100 backdrop-blur-md">
                <Sparkles className="size-4" />
                Discover something worth watching tonight
              </div>
              <div className="max-w-3xl space-y-5">
                <h1 className="font-heading text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  Search smarter, browse faster, and turn a vague mood into a
                  movie pick.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-sky-100/85">
                  A cleaner TMDB experience with instant search, better content
                  hierarchy, and a polished detail view that feels ready for
                  real users.
                </p>
              </div>

              <div className="max-w-2xl">
                <SearchForm />
              </div>

              <div className="grid gap-4 text-sm text-sky-50/90 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                  <div className="mb-2 inline-flex items-center gap-2 font-medium">
                    <Search className="size-4" />
                    Quick discovery
                  </div>
                  Debounced search keeps things responsive while you explore.
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                  <div className="mb-2 inline-flex items-center gap-2 font-medium">
                    <TrendingUp className="size-4" />
                    Live trends
                  </div>
                  Switch between daily and weekly momentum in one tap.
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/8 p-4 backdrop-blur-sm">
                  <div className="mb-2 inline-flex items-center gap-2 font-medium">
                    <Telescope className="size-4" />
                    Better detail pages
                  </div>
                  Reviews-ready layouts with metadata users actually care about.
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {featuredMovies.length > 0
                ? featuredMovies.slice(0, 4).map((movie, index) => (
                    <div
                      key={movie.id}
                      className={`rounded-[2rem] border border-white/10 bg-white/10 p-5 text-white shadow-2xl shadow-slate-950/20 backdrop-blur-md ${
                        index === 0 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div className="mb-3 inline-flex items-center gap-2 text-sm text-sky-100/80">
                        <Flame className="size-4" />
                        Trending now
                      </div>
                      <h2 className="font-heading text-2xl font-semibold">
                        {movie.title}
                      </h2>
                      <p className="mt-3 line-clamp-4 text-sm leading-7 text-sky-50/80">
                        {movie.overview || "Freshly trending with strong audience interest."}
                      </p>
                    </div>
                  ))
                : skeletonItems.slice(0, 4).map((item) => (
                    <div
                      key={item}
                      className="h-36 rounded-[2rem] border border-white/10 bg-white/8 backdrop-blur-md"
                    />
                  ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-2xl shadow-slate-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/55">
          <div className="flex flex-col gap-3 border-b border-slate-200/70 pb-5 dark:border-white/10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium tracking-[0.24em] uppercase text-sky-600 dark:text-sky-300">
                Search results
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold">
                {hasSearchQuery ? "Matching titles" : "Search the catalog"}
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              {searchSummary}
            </p>
          </div>

          {!hasSearchQuery ? (
            <div className="flex min-h-56 flex-col items-center justify-center gap-4 px-4 py-12 text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-300">
                <Search className="size-7" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">Search for any movie</h3>
                <p className="max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-300">
                  Try a title like “Dune”, “Spider-Man”, or “Past Lives” to see
                  instant results with posters, ratings, and release dates.
                </p>
              </div>
            </div>
          ) : searchLoading ? (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {skeletonItems.map((item) => (
                <LoadingCard key={item} />
              ))}
            </div>
          ) : searchError ? (
            <div className="mt-8 rounded-[1.75rem] border border-red-500/20 bg-red-500/8 p-6 text-red-700 dark:text-red-300">
              <h3 className="text-xl font-semibold">Search is unavailable</h3>
              <p className="mt-2 text-sm leading-7">
                {searchError} Double-check your TMDB token and try again.
              </p>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="mt-8 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/5">
              <h3 className="text-xl font-semibold">No matches yet</h3>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                Nothing matched “{trimmedQuery}”. Try a shorter phrase, remove
                punctuation, or search with the original title.
              </p>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {searchResults.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium tracking-[0.24em] uppercase text-sky-700 dark:text-sky-300">
              Curated feed
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold text-slate-950 dark:text-white">
              Trending {timeFrame === "day" ? "today" : "this week"}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">
              Browse what audiences are discovering right now and jump into a
              richer detail page for the full story.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-slate-300 bg-white/70 p-1 shadow-sm dark:border-white/10 dark:bg-white/5">
            <Button
              variant={timeFrame === "day" ? "default" : "ghost"}
              className="rounded-full"
              onClick={() => setTimeFrame("day")}
            >
              Daily
            </Button>
            <Button
              variant={timeFrame === "week" ? "default" : "ghost"}
              className="rounded-full"
              onClick={() => setTimeFrame("week")}
            >
              Weekly
            </Button>
          </div>
        </div>

        {trendingLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {skeletonItems.map((item) => (
              <LoadingCard key={item} />
            ))}
          </div>
        ) : trendingError ? (
          <div className="rounded-[1.75rem] border border-red-500/20 bg-red-500/8 p-6 text-red-700 dark:text-red-300">
            <h3 className="text-xl font-semibold">Trending feed unavailable</h3>
            <p className="mt-2 text-sm leading-7">{trendingError}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {trendingMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default Home
