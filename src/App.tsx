import { Route, Routes } from "react-router"
import Home from "./components/pages/Home"
import GlobalContext from "./context/globalContext"
import SingleMovie from "./components/pages/SingleMovie"

const App = () => {
  return (
    <GlobalContext>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:movieId" element={<SingleMovie />} />
      </Routes>
    </GlobalContext>
  )
}

export default App
