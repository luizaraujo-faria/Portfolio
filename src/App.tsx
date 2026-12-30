import { Header } from "./components/layout/Header"
import { Numbers } from "./components/ui/Numbers"
import { Inicio } from "./sections/Inicio"
import { Sobre } from "./sections/SobreMim/SessaoSobre"

function App() {

  return (
    <>
      <Header />
      <main className="w-full h-auto">
        <Inicio />
        <Numbers />
        <Sobre />
      </main>
    </>
  )
}

export default App
