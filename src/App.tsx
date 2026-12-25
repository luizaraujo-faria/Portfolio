import { Header } from "./components/layout/Header"
import { Numbers } from "./components/ui/Numbers"
import { Inicio } from "./sections/Inicio"

function App() {

  return (
    <>
      <Header />
      <main className="w-full h-auto">
        <Inicio />
        <Numbers />
      </main>
    </>
  )
}

export default App
