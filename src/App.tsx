import { Header } from "./components/layout/Header"
import { Inicio } from "./sections/Inicio"

function App() {

  return (
    <>
      <Header />
      <main className="w-full h-auto">
        <Inicio />
      </main>
    </>
  )
}

export default App
