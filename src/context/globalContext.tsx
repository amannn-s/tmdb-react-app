/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"

interface AppContextValue {
  searchQuery: string
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

const GlobalContext = ({ children }: { children: ReactNode }) => {
  const [searchQuery, setSearchQuery] = useState("")

  const value = useMemo(
    () => ({
      searchQuery,
      setSearchQuery,
    }),
    [searchQuery]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default GlobalContext

export function useGlobalContext() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error("useGlobalContext must be used within GlobalContext")
  }

  return context
}
