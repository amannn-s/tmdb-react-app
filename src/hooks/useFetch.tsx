import { useEffect, useState } from "react"

import { fetchMovieSearch } from "@/lib/tmdb"
import type { MovieType } from "@/types/movieCardType"

interface UseFetchState {
  data: MovieType[]
  loading: boolean
  error: string | null
}

export const useFetch = (query: string) => {
  const [state, setState] = useState<UseFetchState>({
    data: [],
    loading: false,
    error: null,
  })

  useEffect(() => {
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      return undefined
    }

    const controller = new AbortController()
    const timeoutId = window.setTimeout(async () => {
      setState((currentState) => ({
        ...currentState,
        loading: true,
        error: null,
      }))

      try {
        const results = await fetchMovieSearch(trimmedQuery, controller.signal)
        setState({
          data: results,
          loading: false,
          error: null,
        })
      } catch (error) {
        if (controller.signal.aborted) {
          return
        }

        setState({
          data: [],
          loading: false,
          error:
            error instanceof Error
              ? error.message
              : "Something went wrong while searching for movies.",
        })
      }
    }, 450)

    return () => {
      controller.abort()
      window.clearTimeout(timeoutId)
    }
  }, [query])

  if (!query.trim()) {
    return {
      data: [],
      loading: false,
      error: null,
    }
  }

  return state
}
