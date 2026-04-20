import { Search, Sparkles, X } from "lucide-react"

import { useGlobalContext } from "@/context/globalContext"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

const SearchForm = () => {
  const { searchQuery, setSearchQuery } = useGlobalContext()
  const hasQuery = searchQuery.trim().length > 0

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <InputGroup className="h-14 rounded-full border border-white/10 bg-white/10 shadow-lg shadow-black/10 backdrop-blur-md">
        <InputGroupAddon className="pl-5 text-sky-100">
          <Search />
        </InputGroupAddon>
        <InputGroupInput
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Search by title, franchise, or vibe..."
          className="h-14 text-base text-white placeholder:text-sky-100/70"
          aria-label="Search movies"
        />
        <InputGroupAddon align="inline-end" className="pr-3">
          {hasQuery ? (
            <InputGroupButton
              aria-label="Clear search"
              className="rounded-full text-white hover:bg-white/10"
              onClick={() => setSearchQuery("")}
            >
              <X />
            </InputGroupButton>
          ) : (
            <span className="hidden items-center gap-2 text-xs tracking-[0.24em] uppercase md:inline-flex">
              <Sparkles className="size-3.5" />
              Live search
            </span>
          )}
        </InputGroupAddon>
      </InputGroup>

      <p className="text-sm text-sky-100/80">
        Search kicks in automatically after a short pause, so the interface
        stays fast while you type.
      </p>
    </form>
  )
}

export default SearchForm
