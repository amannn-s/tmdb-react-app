import type { MovieDetailsType, MovieType } from "@/types/movieCardType"

const API_BASE_URL = "https://api.themoviedb.org/3"
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p"
const API_KEY = import.meta.env.VITE_API_KEY

type RequestPath =
  | `/search/movie?${string}`
  | `/trending/movie/${"day" | "week"}`
  | `/movie/${string}`

interface MovieListResponse {
  results: MovieType[]
}

function getAuthHeaders() {
  if (!API_KEY) {
    throw new Error("Missing TMDB API key. Add VITE_API_KEY to your environment.")
  }

  return {
    Authorization: `Bearer ${API_KEY}`,
  }
}

async function tmdbRequest<T>(
  path: RequestPath,
  signal?: AbortSignal
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    headers: getAuthHeaders(),
    signal,
  })

  if (!response.ok) {
    throw new Error(`TMDB request failed with status ${response.status}`)
  }

  return response.json() as Promise<T>
}

export async function fetchMovieSearch(
  query: string,
  signal?: AbortSignal
): Promise<MovieType[]> {
  const params = new URLSearchParams({
    query,
    include_adult: "false",
    language: "en-US",
    page: "1",
  })

  const data = await tmdbRequest<MovieListResponse>(
    `/search/movie?${params.toString()}`,
    signal
  )

  return data.results ?? []
}

export async function fetchTrendingMovies(
  timeFrame: "day" | "week",
  signal?: AbortSignal
): Promise<MovieType[]> {
  const data = await tmdbRequest<MovieListResponse>(
    `/trending/movie/${timeFrame}`,
    signal
  )

  return data.results ?? []
}

export async function fetchMovieDetails(
  movieId: string,
  signal?: AbortSignal
): Promise<MovieDetailsType> {
  return tmdbRequest<MovieDetailsType>(`/movie/${movieId}`, signal)
}

export function getImageUrl(path: string | null, size: "w500" | "w780" | "original" = "w500") {
  if (!path) {
    return null
  }

  return `${IMAGE_BASE_URL}/${size}${path}`
}

export function formatReleaseDate(dateString: string) {
  if (!dateString) {
    return "Release date unavailable"
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString))
}

export function formatRuntime(runtime: number | null) {
  if (!runtime) {
    return "Runtime unavailable"
  }

  const hours = Math.floor(runtime / 60)
  const minutes = runtime % 60

  if (!hours) {
    return `${minutes}m`
  }

  return `${hours}h ${minutes}m`
}

export function formatRating(rating: number) {
  if (!rating) {
    return "New"
  }

  return `${rating.toFixed(1)}/10`
}

export function formatCurrency(amount: number) {
  if (!amount) {
    return "Not disclosed"
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatCompactNumber(value: number) {
  if (!value) {
    return "0"
  }

  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)
}
