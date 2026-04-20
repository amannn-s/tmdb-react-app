export interface MovieType {
  id: number
  title: string
  original_title: string
  adult: boolean
  poster_path: string | null
  backdrop_path: string | null
  genre_ids: number[]
  overview: string
  popularity: number
  release_date: string
  vote_average: number
  vote_count: number
  original_language: string
}

export interface MovieDetailsType
  extends Omit<MovieType, "genre_ids" | "original_title"> {
  genres: Array<{ id: number; name: string }>
  homepage: string | null
  runtime: number | null
  status: string
  tagline: string
  original_title: string
  budget: number
  revenue: number
  production_companies: Array<{ id: number; name: string }>
  production_countries: Array<{ iso_3166_1: string; name: string }>
  spoken_languages: Array<{ english_name: string; iso_639_1: string; name: string }>
}
